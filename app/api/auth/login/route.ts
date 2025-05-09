import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    const apiResponse = await fetch(`${process.env.BACKEND_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!apiResponse.ok) {
      return Response.json(
        { message: 'The email or password you entered is incorrect. Please check your credentials and try again.' },
        { status: apiResponse.status }
      );
    }

    const { accessToken, refreshToken } = await apiResponse.json();

    const response = NextResponse.json(
      { accessToken },
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );

    response.cookies.set({
      name: 'refreshToken',
      path: '/',
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      value: refreshToken,
    });

    return response;
  } catch (error) {
    console.error('Error during login:', error);
    return Response.json({ message: 'Erreur serveur' }, { status: 500 });
  }
}
