<?php

namespace App\Http\Controllers;

use App\Models\Aspiration;
use Illuminate\Http\Request;

class AspirationController extends Controller
{
    function index(Request $request)
    {
        $query = Aspiration::with(['user', 'category']);

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        if ($request->has('categories_id')) {
            $query->where('categories_id', $request->categories_id);
        }

        if ($request->has('date')) {
            $query->whereDate('created_at', $request->date);
        }

        $aspiration = $query->latest()->get();

        return response()->json([
            'status' => 'success',
            'data' => $aspiration
        ]);
    }

    function store(Request $request)
    {
        $request->validate([
            'categories_id' => 'required|exists:categories,id',
            'lokasi' => 'required|string|max:255',
            'keterangan' => 'required|string',
        ]);

        $aspiration = Aspiration::create([
            'user_id' => $request->user()->id,
            'categories_id' => $request->categories_id,
            'lokasi' => $request->lokasi,
            'keterangan' => $request->keterangan,
            'status' => 'menunggu'
        ]);

        $aspiration->load(['user', 'category']);

        return response()->json([
            'status' => 'success',
            'data' => $aspiration
        ], 201);
    }

    function show(Request $request, Aspiration $aspiration)
    {
        if ($request->user()->role === 'siswa' && $aspiration->user_id !== $request->user()->id) {
            return response()->json([
                'status' => 'failed',
                'message' => 'Access denied'
            ], 403);
        }

        $aspiration->load(['user', 'category']);

        return response()->json([
            'status' => 'success',
            'data' => $aspiration
        ]);
    }

    function update(Request $request, Aspiration $aspiration)
    {
        if ($request->user()->role === 'siswa' && $aspiration->user_id !== $request->user()->id) {
            return response()->json([
                'status' => 'failed',
                'message' => 'Access denied'
            ], 403);
        }

        if ($aspiration->status !== 'menunggu') {
            return response()->json([
                'status' => 'failed',
                'message' => 'can`t editing this data'
            ], 400);
        }

        $request->validate([
            'categories_id' => 'required|exists:categories,id',
            'lokasi' => 'required|string|max:255',
            'keterangan' => 'required|string'
        ]);

        $aspiration->update($request->only(['categories_id', 'lokasi', 'keterangan']));

        return response()->json([
            'status' => 'success',
            'message' => 'successfully updating data',
            'data' => $aspiration
        ]);
    }

    function destroy(Request $request, Aspiration $aspiration)
    {
        if ($request->user()->role === 'siswa' && $aspiration->user_id !== $request->user()->id) {
            return response()->json([
                'status' => 'failed',
                'message' => 'Access denied'
            ], 403);
        }

        $aspiration->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'successfully deleting data'
        ]);
    }

    function isAdminUpdate(Request $request, Aspiration $aspiration)
    {
        $request->validate([
            'status' => 'required|in:menunggu,proses,selesai',
            'feedback' => 'nullable|string'
        ]);

        $aspiration->update($request->only(['status', 'feedback']));

        return response()->json([
            'status' => 'success',
            'message' => 'successfully updating status',
            'data' => $aspiration
        ]);
    }

    public function my(Request $request)
    {
        $aspirations = Aspiration::with('user','category')
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json([
            'status' => 'success',
            'data' => $aspirations
        ]);
    }
}
