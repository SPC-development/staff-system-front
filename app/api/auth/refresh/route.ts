import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const refreshToken = request.cookies.get('refreshToken')?.value;

    if (!refreshToken) {
      return NextResponse.json({ message: 'No refresh token found' }, { status: 401 });
    }

    const apiResponse = await fetch(`${process.env.BACKEND_URL}/refresh-token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    });

    if (!apiResponse.ok) {
      return NextResponse.json({ message: 'Invalid refresh token' }, { status: 401 });
    }

    const data = await apiResponse.json();

    return NextResponse.json({ accessToken: data.accessToken });
  } catch {
    return NextResponse.json({ message: 'Server error' }, { status: 500 });
  }
}
