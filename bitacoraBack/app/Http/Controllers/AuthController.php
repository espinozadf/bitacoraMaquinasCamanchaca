<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Http\Controllers\Controller;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string|min:4',
        ]);

        $user = \App\Models\Usuario::where('email', $credentials['email'])->first();

        if ($user && $user->password === $credentials['password']) { 
            Auth::login($user);
            $request->session()->regenerate();

            return response()->json([
                'message' => 'Login successful',
                'email' => $user->email,
                'rol' => $user->rol,
            ], 200);
        }

        return response()->json(['message' => 'Invalid credentials'], 401);
    }


    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json(['message' => 'Logged out'], 200);
    }
}