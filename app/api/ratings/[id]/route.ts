import { NextRequest, NextResponse } from 'next/server';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        const apiResponse = await fetch(
            `${process.env.BACKEND_URL}/ratings/${id}`,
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
                { message: 'Rating not found' },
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

export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();

        const apiResponse = await fetch(
            `${process.env.BACKEND_URL}/ratings/${id}`,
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
                { message: errorData.message || 'Failed to update rating' },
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

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        const apiResponse = await fetch(
            `${process.env.BACKEND_URL}/ratings/${id}`,
            {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: request.headers.get('Authorization') || '',
                },
            }
        );

        if (!apiResponse.ok) {
            return Response.json(
                { message: 'Failed to delete rating' },
                { status: apiResponse.status }
            );
        }

        return NextResponse.json(
            { message: 'Rating deleted successfully' },
            { status: 200 }
        );
    } catch (error) {
        return Response.json(
            { message: 'Server error', error: String(error) },
            { status: 500 }
        );
    }
}
