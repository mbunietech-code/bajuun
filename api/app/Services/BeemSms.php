<?php

namespace App\Services;

use App\Models\Page;
use GuzzleHttp\Client;

class BeemSms
{
    protected Client $client;

    public function __construct()
    {
        $this->client = new Client([
            'base_uri' => 'https://apisms.beem.africa/',
            'timeout' => 15,
        ]);
    }

    public function settings(): array
    {
        $page = Page::where('slug', 'sms')->first();
        $data = $page && is_array($page->data) ? $page->data : [];

        return [
            'enabled' => (bool) ($data['enabled'] ?? false),
            'api_key' => $data['api_key'] ?? '',
            'secret_key' => $data['secret_key'] ?? '',
            'sender_id' => $data['sender_id'] ?? 'BAJUUN',
            'recipient' => $data['recipient'] ?? '',
        ];
    }

    public function saveSettings(array $input): array
    {
        $current = $this->settings();

        $pick = function (string $key, $fallback) use ($input, $current) {
            return array_key_exists($key, $input) ? $input[$key] : $fallback;
        };

        $settings = [
            'enabled' => (bool) $pick('enabled', $current['enabled']),
            'api_key' => trim((string) $pick('api_key', $current['api_key'])),
            'secret_key' => trim((string) $pick('secret_key', $current['secret_key'])),
            'sender_id' => trim((string) $pick('sender_id', $current['sender_id'])),
            'recipient' => $this->normalizePhone((string) $pick('recipient', $current['recipient'])),
        ];

        Page::updateOrCreate(['slug' => 'sms'], ['data' => $settings]);

        return $settings;
    }

    public function send(string $to, string $message, ?array $settings = null): array
    {
        $config = $settings ?: $this->settings();

        if ($config['enabled'] === false && $settings === null) {
            return ['success' => false, 'error' => 'SMS is disabled.'];
        }

        if (empty($config['api_key']) || empty($config['secret_key'])) {
            return ['success' => false, 'error' => 'Beem API credentials are not set.'];
        }

        $phone = $this->normalizePhone($to);

        if (! preg_match('/^\d{10,15}$/', $phone)) {
            return ['success' => false, 'error' => 'Invalid recipient phone number.'];
        }

        try {
            $response = $this->client->post('/v1/send', [
                'headers' => $this->headers($config),
                'json' => [
                    'source_addr' => $config['sender_id'] ?: 'INFO',
                    'schedule_time' => '',
                    'encoding' => 0,
                    'message' => $message,
                    'recipients' => [
                        [
                            'recipient_id' => '1',
                            'dest_addr' => $phone,
                        ],
                    ],
                ],
            ]);

            $body = json_decode((string) $response->getBody(), true) ?: [];
            $isSuccess = $response->getStatusCode() >= 200
                && $response->getStatusCode() < 300
                && (($body['code'] ?? '') === '100' || empty($body['code']));

            return [
                'success' => $isSuccess,
                'raw' => $body,
                'error' => $isSuccess ? null : ($body['message'] ?? 'Beem returned an error.'),
            ];
        } catch (\Throwable $e) {
            return ['success' => false, 'error' => $e->getMessage()];
        }
    }

    public function balance(?array $settings = null): array
    {
        $config = $settings ?: $this->settings();

        if (empty($config['api_key']) || empty($config['secret_key'])) {
            return ['success' => false, 'error' => 'Beem API credentials are not set.'];
        }

        try {
            $response = $this->client->get('/public/v1/vendors/balance', [
                'headers' => $this->headers($config),
            ]);

            $body = json_decode((string) $response->getBody(), true) ?: [];

            $credit = $body['credit_balance']
                ?? $body['data']['credit_balance']
                ?? $body['balance']
                ?? null;

            return [
                'success' => $response->getStatusCode() >= 200 && $response->getStatusCode() < 300,
                'credit_balance' => $credit,
                'currency' => $body['currency'] ?? 'TZS',
                'raw' => $body,
                'error' => $credit === null ? 'Could not read balance from Beem response.' : null,
            ];
        } catch (\Throwable $e) {
            return ['success' => false, 'error' => $e->getMessage()];
        }
    }

    public static function normalizePhone(string $phone): string
    {
        $phone = preg_replace('/[\s\-()\.]/', '', trim($phone));

        if (str_starts_with($phone, '+')) {
            $phone = substr($phone, 1);
        }

        if (str_starts_with($phone, '0')) {
            $phone = '255' . substr($phone, 1);
        }

        return $phone;
    }

    protected function headers(array $config): array
    {
        $auth = base64_encode($config['api_key'] . ':' . $config['secret_key']);

        return [
            'Authorization' => "Basic {$auth}",
            'Content-Type' => 'application/json',
        ];
    }
}