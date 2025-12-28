import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const page = searchParams.get('page') || '1';
        const limit = searchParams.get('limit') || '20';
        const read = searchParams.get('read') || '';
        const type = searchParams.get('type') || '';

        const queryParams = new URLSearchParams({
            page,
            limit,
            ...(read && { read }),
            ...(type && { type }),
        });

        const apiResponse = await fetch(
            `${process.env.BACKEND_URL}/notifications?${queryParams}`,
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: request.headers.get('Authorization') || '',
                },
            }
        );

        if (!apiResponse.ok) {
            return Response.json(
                { message: 'Failed to fetch notifications' },
                { status: apiResponse.status }
            );
        }

        const data = await apiResponse.json();
        return NextResponse.json(data, { status: 200 });
    } catch (error) {
        return Response.json(
            { message: 'Server error', error: String(error) },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const apiResponse = await fetch(`${process.env.BACKEND_URL}/notifications`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: request.headers.get('Authorization') || '',
            },
            body: JSON.stringify(body),
        });

        if (!apiResponse.ok) {
            const errorData = await apiResponse.json();
            return Response.json(
                { message: errorData.message || 'Failed to create notification' },
                { status: apiResponse.status }
            );
        }

        const data = await apiResponse.json();
        return NextResponse.json(data, { status: 201 });
    } catch (error) {
        return Response.json(
            { message: 'Server error', error: String(error) },
            { status: 500 }
        );
    }
}

export async function PUT(request: NextRequest) {
    try {
        const body = await request.json();

        const apiResponse = await fetch(
            `${process.env.BACKEND_URL}/notifications/mark-read`,
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: request.headers.get('Authorization') || '',
                },
                body: JSON.stringify(body),
            }
        );

        if (!apiResponse.ok) {
            const errorData = await apiResponse.json();
            return Response.json(
                { message: errorData.message || 'Failed to mark notifications as read' },
                { status: apiResponse.status }
            );
        }

        const data = await apiResponse.json();
        return NextResponse.json(data, { status: 200 });
    } catch (error) {
        return Response.json(
            { message: 'Server error', error: String(error) },
            { status: 500 }
        );
    }
}
