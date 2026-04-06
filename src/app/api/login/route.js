import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json();
  const { email, password } = body;

  if (email === "test@test.com" && password === "123456") {
    return NextResponse.json({
      accessToken: "fake-jwt-token",
    });
  }

  return NextResponse.json({ message: "Geçersiz bilgiler" }, { status: 401 });
}
