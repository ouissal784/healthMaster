<?php

namespace App\Http\Controllers;

use App\Models\Humeur;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class HumeurController extends Controller
{
    // 📌 Liste des humeurs
    public function index()
    {
        $humeurs = Humeur::where('user_id', Auth::id())
            ->latest()
            ->get();

        return response()->json($humeurs);
    }

    // 📌 Enregistrer humeur
    public function store(Request $request)
    {
        $validated = $request->validate([
            'humeur_score' => 'required|integer|between:1,5',
            'emotion' => 'required|in:très_mal,mal,moyen,bien,très_bien',
            'note' => 'nullable|string|max:200',
        ]);

        $humeur = Humeur::create([
            'user_id' => Auth::id(),
            'humeur_score' => $validated['humeur_score'],
            'emotion' => $validated['emotion'],
            'note' => $validated['note'] ?? null,
        ]);

        return response()->json($humeur, 201);
    }

    // 📌 Afficher une humeur
    public function show(Humeur $humeur)
    {
        if ($humeur->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        return response()->json($humeur);
    }

    // 📌 Mettre à jour humeur
    public function update(Request $request, Humeur $humeur)
    {
        if ($humeur->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'humeur_score' => 'required|integer|between:1,5',
            'emotion' => 'required|in:très_mal,mal,moyen,bien,très_bien',
            'note' => 'nullable|string|max:200',
        ]);

        $humeur->update($validated);

        return response()->json($humeur);
    }

    // 📌 Supprimer humeur
    public function destroy(Humeur $humeur)
    {
        if ($humeur->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $humeur->delete();

        return response()->json(['message' => 'Humeur supprimée']);
    }
}
