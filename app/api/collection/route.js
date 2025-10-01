import { NextResponse } from 'next/server';

let collections = ['Item 1', 'Item 2', 'Item 3'];

export async function GET() {
  return NextResponse.json(collections);
}


export async function DELETE(request) {
  const url = new URL(request.url);
  const name = decodeURIComponent(url.pathname.split('/').pop());

  collections = collections.filter(item => item !== name);

  return NextResponse.json({ message: `Deleted ${name}` });
}
