
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/login`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email, password }),
        cache: "no-store",
      }
    );

    const result = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { message: result.message || "Login failed." },
        { status: response.status }
      );
    }

    // Adjust this after confirming Laravel's exact response structure.
    const token = result.token || result.access_token;

    if (!token) {
      return NextResponse.json(
        { message: "Login succeeded, but no authentication token was found in the response." },
        { status: 502 }
      );
    }

    const res = NextResponse.json({
      message: result.message || "Login successful.",
    });

    res.cookies.set("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return res;
  } catch (error) {
    console.error("Login API error:", error);

    return NextResponse.json(
      { message: "Unable to connect to the authentication server." },
      { status: 500 }
    );
  }
}
