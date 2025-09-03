
import { NextResponse } from 'next/server';
export async function POST(_: Request, { params }: { params: { id: string } }) {
  // TODO: parse formData, store response rows
  return NextResponse.redirect(`/`);
}
