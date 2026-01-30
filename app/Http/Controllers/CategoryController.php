<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $categories = Category::all();

        return response()->json([
            'status'=>'success',
            'data'=>$categories
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'ket_kategori'=>'required|string|unique:categories,ket_kategori'
        ]);

        $category = Category::create([
            'ket_kategori'=>$request->ket_kategori
        ]);

        return response()->json([
            'status'=>'success',
            'data'=>$category
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Category $category)
    {
        $category->load('aspiration');

        return response()->json([
            'status'=>'success',
            'data'=>$category
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Category $category)
    {
        $request->validate([
            'ket_kategori'=>'required|string|unique:categories,ket_kategori,' .$category->id
        ]);

        $category->update([
            'ket_kategori'=>$request->ket_kategori
        ]);

        return response()->json([
            'status'=>'success',
            'data'=>$category
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Category $category)
    {
        if($category->aspiration()->count() > 0) {
            return response()->json([
                'status'=>'failed',
                'message'=>'Category are used'
            ], 403);
        }

        $category->delete();

        return response()->json([
            'status'=>'success',
            'message'=>'successfully deleting the category'
        ]);
    }
}
