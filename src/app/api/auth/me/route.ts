import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_SMAILL_API_URL;

    if (!apiUrl) {
      return NextResponse.json(
        { message: "SMAILL API URL is not configured." },
        { status: 500 }
      );
    }

    const cookieStore = await cookies();
    const token = cookieStore.get("smaill_token")?.value;

    if (!token) {
      return NextResponse.json(
        { message: "You are not authenticated." },
        { status: 401 }
      );
    }

    const backendResponse = await fetch(
      `${apiUrl}/api/auth/me`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      }
    );

    const data = await backendResponse.json().catch(() => null);

    if (!backendResponse.ok) {
      return NextResponse.json(
        {
          message:
            data?.message || "Unable to retrieve your profile.",
        },
        { status: backendResponse.status }
      );
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { message: "Unable to connect to the SMAILL server." },
      { status: 500 }
    );
  }
}