// How a project reads to the person logging time. The project number alone
// (P-6025) means nothing to most of the team, so the name leads and the number
// follows for anyone who needs it.

type ProjectLike = { code?: string | null; name?: string | null };

export function projectLabel(p: ProjectLike): string {
  const name = p.name?.trim();
  const code = p.code?.trim();
  if (name && code) return `${name} (${code})`;
  return name || code || "Project";
}

/** A project plus its phase, e.g. "MicroLumix - Retainer (P-6025) · DESIGN". */
export function chargeLabel(p: ProjectLike, phaseName?: string | null): string {
  const phase = phaseName?.trim();
  return phase ? `${projectLabel(p)} · ${phase}` : projectLabel(p);
}
