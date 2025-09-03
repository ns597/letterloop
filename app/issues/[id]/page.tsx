
export default async function IssuePage({ params }: { params: { id: string } }) {
  // Placeholder: fetch issue server-side in your implementation
  const issue = { id: params.id, seq: 1, loop: { name: 'Roomies' }, dueDate: new Date().toISOString(), prompts: [
    { id: 'p1', prompt: { id: 'p1', title: 'What was a highlight of your week?', kind: 'text' } },
    { id: 'p2', prompt: { id: 'p2', title: 'Drop one photo from this week', kind: 'photo' } },
  ]};
  return (
    <form method="post" action={`/api/issues/${issue.id}/response`} className="max-w-xl space-y-6 p-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold">{issue.loop.name} · Issue #{issue.seq}</h1>
        <p className="text-sm opacity-70">Due {new Date(issue.dueDate).toLocaleString()}</p>
      </header>
      {issue.prompts.map((p:any) => (
        <div key={p.id} className="space-y-2">
          <label className="font-medium">{p.prompt.title}</label>
          {p.prompt.kind === 'text' && (
            <textarea name={`prompt_${p.prompt.id}`} required className="w-full rounded-xl border p-3" />
          )}
          {p.prompt.kind === 'photo' && (
            <input type="file" name={`photo_${p.prompt.id}`} accept="image/*" />
          )}
        </div>
      ))}
      <button className="rounded-2xl px-4 py-2 bg-black text-white">Submit</button>
    </form>
  );
}
