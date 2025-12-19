<?php

namespace App\Http\Controllers;

use App\Models\Habit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class HabitController extends Controller
{
    public function index()
    {
        return response()->json(
            Habit::where('user_id', Auth::id())->get()
        );
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'nullable|string'
        ]);

        $habit = Habit::create([
            'user_id' => Auth::id(),
            'name' => $request->name,
            'category' => $request->category ?? 'other',
            'is_active' => true,
        ]);

        return response()->json($habit, 201);
    }

    public function update(Request $request, $id)
    {
        $habit = Habit::where('user_id', Auth::id())->findOrFail($id);

        $habit->update($request->only('name', 'category', 'is_active'));

        return response()->json($habit);
    }

    public function destroy($id)
    {
        $habit = Habit::where('user_id', Auth::id())->findOrFail($id);
        $habit->delete();

        return response()->json(['message' => 'Habit deleted']);
    }
}
