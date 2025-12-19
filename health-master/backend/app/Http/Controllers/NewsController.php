<?php

namespace App\Http\Controllers;

use App\Models\News;
use Illuminate\Http\Request;

class NewsController extends Controller
{
    // Public: Get all published news
    public function index()
    {
        return response()->json(News::where('is_published', true)->latest()->get());
    }

    // Admin: Get all news (published and unpublished)
    public function indexAdmin()
    {
        return response()->json(News::latest()->get());
    }

    // Admin: Store news
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'is_published' => 'boolean'
        ]);

        $news = News::create($request->all());
        return response()->json($news, 201);
    }

    // Admin: Update news
    public function update(Request $request, $id)
    {
        $news = News::findOrFail($id);
        
        $request->validate([
            'title' => 'string|max:255',
            'content' => 'string',
            'is_published' => 'boolean'
        ]);

        $news->update($request->all());
        return response()->json($news);
    }

    // Admin: Delete news
    public function destroy($id)
    {
        $news = News::findOrFail($id);
        $news->delete();
        return response()->json(['message' => 'News deleted']);
    }
}
