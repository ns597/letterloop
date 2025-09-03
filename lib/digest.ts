
import mjml2html from 'mjml';
export function renderDigest(issue: any) {
  const body = `
  <mjml><mj-body>
    <mj-section><mj-column>
      <mj-text font-size="20px" font-weight="700">${issue.loop.name} · Issue #${issue.seq}</mj-text>
      <mj-divider />
      ${issue.prompts.map((ip: any) => `
        <mj-text font-size="16px" font-weight="600">${ip.prompt.title}</mj-text>
        ${issue.responses.map((r: any) =>
          `<mj-text><strong>${r.user.name ?? r.user.email}</strong>: ${r.answers[ip.prompt.id] ?? ''}</mj-text>`).join('')}
      `).join('')}
    </mj-column></mj-section>
  </mj-body></mjml>`;
  return mjml2html(body).html;
}
