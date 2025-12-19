<?php

namespace App\Http\Controllers;

use App\Models\Journal;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class JournalController extends Controller
{
    // 📌 Liste des entrées
    public function index()
    {
        $journals = Journal::where('user_id', Auth::id())
            ->latest()
            ->get();

        return response()->json($journals);
    }

    // 📌 Enregistrer entrée
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'nullable|string|max:255',
            'content' => 'required|string|min:3',
            'mood_score' => 'nullable|integer|between:1,5',
        ]);

        $journal = Journal::create([
            'user_id' => Auth::id(),
            'title' => $validated['title'] ?? null,
            'content' => $validated['content'],
            'mood_score' => $validated['mood_score'] ?? null,
        ]);

        return response()->json($journal, 201);
    }

    // 📌 Afficher entrée
    public function show(Journal $journal)
    {
        if ($journal->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        return response()->json($journal);
    }

    // 📌 Mettre à jour entrée
    public function update(Request $request, Journal $journal)
    {
        if ($journal->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'title' => 'nullable|string|max:255',
            'content' => 'required|string|min:3',
            'mood_score' => 'nullable|integer|between:1,5',
        ]);

        $journal->update($validated);

        return response()->json($journal);
    }

    // 📌 Supprimer entrée
    public function destroy(Journal $journal)
    {
        if ($journal->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $journal->delete();

        return response()->json(['message' => 'Entrée supprimée']);
    }
}
