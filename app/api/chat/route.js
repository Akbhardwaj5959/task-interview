import { NextResponse } from 'next/server';

export async function POST(request) {
  const { message } = await request.json();
  const reply = `Server response: you said "${message}"`;

  return NextResponse.json({ reply });
}
