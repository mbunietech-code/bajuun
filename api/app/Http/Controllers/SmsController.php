<?php

namespace App\Http\Controllers;

use App\Services\BeemSms;
use Illuminate\Http\Request;

class SmsController extends Controller
{
    protected BeemSms $beem;

    public function __construct(BeemSms $beem)
    {
        $this->beem = $beem;
    }

    public function getSettings()
    {
        return response()->json([
            'success' => true,
            'settings' => $this->beem->settings(),
        ]);
    }

    public function saveSettings(Request $request)
    {
        $data = $request->validate([
            'enabled' => ['nullable', 'boolean'],
            'api_key' => ['nullable', 'string', 'max:255'],
            'secret_key' => ['nullable', 'string', 'max:255'],
            'sender_id' => ['nullable', 'string', 'max:11'],
            'recipient' => ['nullable', 'string', 'max:20'],
        ]);

        $settings = $this->beem->saveSettings($data);

        return response()->json([
            'success' => true,
            'message' => 'SMS settings saved successfully.',
            'settings' => $settings,
        ]);
    }

    public function balance(Request $request)
    {
        $creds = $this->credsFromRequest($request);

        $result = $this->beem->balance($creds);

        return response()->json(array_merge([
            'success' => true,
        ], $result));
    }

    public function sendTest(Request $request)
    {
        $creds = $this->credsFromRequest($request);

        $to = $request->input('recipient') ?: '';

        if ($to === '') {
            $to = $this->beem->settings()['recipient'] ?: '';
        }

        $message = 'This is a test SMS from your website.';
        $override = $creds;

        $result = $this->beem->send($to, $message, $override);

        return response()->json([
            'success' => $result['success'],
            'sending' => $result['success'],
            'error' => $result['error'] ?? null,
            'raw' => $result['raw'] ?? null,
        ]);
    }

    protected function credsFromRequest(Request $request): ?array
    {
        $apiKey = trim((string) $request->input('api_key', ''));
        $secretKey = trim((string) $request->input('secret_key', ''));
        $senderId = trim((string) $request->input('sender_id', ''));
        $recipient = trim((string) $request->input('recipient', ''));

        if ($apiKey !== '' || $secretKey !== '') {
            return [
                'enabled' => true,
                'api_key' => $apiKey,
                'secret_key' => $secretKey,
                'sender_id' => $senderId,
                'recipient' => $recipient,
            ];
        }

        return null;
    }
}