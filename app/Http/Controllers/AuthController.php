<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    function register(Request $request) {
        $request->validate([
            'name'=>'required|string|max:255',
            'email'=>'required|email|unique:users,email',
            'password'=>'string|required|min:6',
            'role'=>'nullable|in:siswa,admin',
            'nisn'=>'nullable|unique:users,nisn',
            'kelas'=>'nullable|string|max:50'
        ]);

        $data = User::create([
            'name'=>$request->name,
            'email'=>$request->email,
            'password'=>Hash::make($request->password),
            'role'=>'siswa',
            'nisn'=>$request->nisn,
            'kelas'=>$request->kelas
        ]);

        return response()->json([
            'status'=>'success',
            'message'=>'register success',
            'data'=>[
                'user'=>$data
            ]
        ], 201);
    }

    function login(Request $request){
        $request->validate([
            'email'=>'required|email',
            'password'=>'required'
        ]);

        $user = User::where('email', $request->email)->first();

        if(!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'status'=>'failed',
                'message'=>'email or password incorrect'
            ]);
        }

        $token = $user->createToken('api-token')->plainTextToken;

        return response()->json([
            'status'=>'success', 
            'message'=>'login success',
            'data'=>[
                'user'=>[
                    'id'=>$user->id,
                    'name'=>$user->name,
                    'email'=>$user->email,
                    'role'=>$user->role,
                    'nisn'=>$user->nisn,
                    'kelas'=>$user->kelas
                ],
                'token'=>$token
            ]
        ]);
    }

    function logout(Request $request){
        $request->user()->currentAccessToken()->delete;

        return response()->json([
            'status'=>'success',
            'message'=>'successfully logout'
        ]);
    }

    function profile(Request $request) {
        $user = User::where('email', $request->email)->first();

        return response()->json([
            'status'=>'success',
            'data'=>[
                'user'=>$user
            ]
        ]);
    }
}
