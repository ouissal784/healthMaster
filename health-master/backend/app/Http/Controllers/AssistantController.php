<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\CheckIn;
use App\Models\AssistantMessage;

class AssistantController extends Controller
{
    public function storeCheckIn(Request $request)
    {
        $validated = $request->validate([
            'answers' => 'required|array',
            'suggestions' => 'nullable|array',
        ]);

        $checkIn = CheckIn::create([
            'user_id' => Auth::id(),
            'answers' => $validated['answers'],
            'suggestions' => $validated['suggestions'] ?? [],
        ]);

        return response()->json($checkIn, 201);
    }

    public function listCheckIns()
    {
        $items = CheckIn::where('user_id', Auth::id())->latest()->limit(50)->get();
        return response()->json($items);
    }

    public function storeMessage(Request $request)
    {
        $validated = $request->validate([
            'messages' => 'required|array',
            'messages.*.role' => 'required|in:user,bot',
            'messages.*.text' => 'required|string|max:1000',
        ]);

        $saved = [];
        foreach ($validated['messages'] as $m) {
            $saved[] = AssistantMessage::create([
                'user_id' => Auth::id(),
                'role' => $m['role'],
                'text' => $m['text'],
            ]);
        }

        return response()->json($saved, 201);
    }

    public function listMessages()
    {
        $items = AssistantMessage::where('user_id', Auth::id())->orderBy('created_at', 'asc')->limit(200)->get();
        return response()->json($items);
    }
}
