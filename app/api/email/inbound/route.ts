
export async function POST(req: Request) {
  const payload = await req.json();
  // TODO: map provider fields -> issue/member, extract text & attachments
  return new Response('ok');
}
