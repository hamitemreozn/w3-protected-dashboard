import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json();
  const { name, email, password, confirmPassword } = body;

  if (!name || !email || !password || !confirmPassword) {
    return NextResponse.json(
      { message: "Tüm alanlar zorunludur" },
      { status: 400 },
    );
  }

  if (password !== confirmPassword) {
    return NextResponse.json(
      { message: "Şifreler eşleşmiyor" },
      { status: 400 },
    );
  }

  if (email === "test@test.com") {
    return NextResponse.json(
      { message: "Bu email zaten kayıtlı" },
      { status: 409 },
    );
  }

  return NextResponse.json(
    {
      message: "Kayıt başarılı",
      user: {
        name,
        email,
      },
    },
    { status: 201 },
  );
}
