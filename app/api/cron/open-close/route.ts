
import { NextResponse } from 'next/server';
export async function POST() {
  // TODO: find loops due to open/close issues and enqueue digests
  return NextResponse.json({ ok: true });
}
