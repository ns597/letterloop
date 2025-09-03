
import { NextResponse } from 'next/server';
export async function POST(req: Request) {
  const form = await req.formData();
  const name = String(form.get('name') || 'My Loop');
  // TODO: persist to DB, set owner from session
  return NextResponse.redirect(`/`);
}
