import { NextResponse } from 'next/server';

export async function POST(request) {
  const data = await request.formData();
  const file = data.get('file');

 

  return NextResponse.json({ message: 'File uploaded successfully' });
}
