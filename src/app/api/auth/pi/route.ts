
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_SMAILL_API_URL;

    if (!apiUrl) {
      return NextResponse.json(
        { message: "SMAILL API URL is not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();

    if (!body?.accessToken || typeof body.accessToken !== "string") {
      return NextResponse.json(
        { message: "Pi access token is required." },
        { status: 400 }
      );
    }

    const backendResponse = await fetch(
      `${apiUrl}/api/auth/pi`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          accessToken: body.accessToken,
        }),
        cache: "no-store",
      }
    );

    const data = await backendResponse.json().catch(() => null);

    if (!backendResponse.ok) {
      return NextResponse.json(
        {
          message:
            data?.message ||
            data?.error ||
            "Pi login failed.",
        },
        { status: backendResponse.status }
      );
    }

    if (!data?.token) {
      return NextResponse.json(
        { message: "The server did not return an authentication token." },
        { status: 502 }
      );
    }

    const response = NextResponse.json({
      success: true,
      message: data.message || "Pi login successful.",
      user: data.user,
    });

    response.cookies.set("smaill_token", data.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    return NextResponse.json(
      { message: "Unable to connect to the SMAILL server." },
      { status: 500 }
    );
  }
}
