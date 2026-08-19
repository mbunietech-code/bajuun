<?php

namespace App\Http\Controllers;

use App\Models\Page;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ContentController extends Controller
{
    public function index(Request $request)
    {
        $pages = Page::all()->pluck('data', 'slug');

        if (! Auth::guard('sanctum')->check()) {
            $pages = $pages->except('messages');
        }

        return response()->json([
            'success' => true,
            'content' => $pages,
        ]);
    }

    public function show(Request $request, string $slug)
    {
        $page = Page::where('slug', $slug)->first();

        if (! $page) {
            return response()->json([
                'success' => false,
                'message' => 'Section not found.',
            ], 404);
        }

        if ($slug === 'messages' && ! Auth::guard('sanctum')->check()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized.',
            ], 401);
        }

        return response()->json([
            'success' => true,
            'slug' => $page->slug,
            'data' => $page->data,
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'content' => ['required', 'array'],
            'content.*' => ['nullable'],
        ]);

        $content = $data['content'];

        foreach ($content as $slug => $value) {
            if (is_null($value)) {
                continue;
            }

            Page::updateOrCreate(
                ['slug' => $slug],
                ['data' => $value]
            );
        }

        return response()->json([
            'success' => true,
            'message' => 'Content saved successfully.',
        ]);
    }

    public function addMessage(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'subject' => ['nullable', 'string', 'max:255'],
            'message' => ['required', 'string'],
        ]);

        $page = Page::firstOrCreate(['slug' => 'messages'], ['data' => []]);
        $messages = is_array($page->data) ? $page->data : [];

        array_unshift($messages, [
            'name' => $data['name'],
            'email' => $data['email'],
            'phone' => $data['phone'] ?? '',
            'subject' => $data['subject'] ?? '',
            'message' => $data['message'],
            'date' => now()->format('d M Y H:i'),
        ]);

        $page->update(['data' => $messages]);

        return response()->json([
            'success' => true,
            'message' => 'Message sent successfully.',
        ], 201);
    }

    public function updateMessages(Request $request)
    {
        $data = $request->validate([
            'messages' => ['array'],
        ]);

        $page = Page::updateOrCreate(
            ['slug' => 'messages'],
            ['data' => $data['messages']]
        );

        return response()->json([
            'success' => true,
            'message' => 'Messages updated.',
            'messages' => $page->data,
        ]);
    }

    public function destroy(Request $request, string $slug)
    {
        Page::where('slug', $slug)->delete();

        return response()->json([
            'success' => true,
            'message' => 'Section deleted.',
        ]);
    }
}