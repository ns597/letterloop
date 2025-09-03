
'use client';
import { useState } from 'react';
export default function NewLoopPage() {
  const [name, setName] = useState('');
  return (
    <form method="post" action="/api/loops" className="max-w-md p-6 space-y-3">
      <h1 className="text-xl font-semibold">Create a Loop</h1>
      <input name="name" value={name} onChange={(e)=>setName(e.target.value)}
        placeholder="Roomies ✨" className="w-full border rounded-xl p-3" />
      <button className="rounded-xl px-4 py-2 bg-black text-white">Create</button>
    </form>
  );
}
