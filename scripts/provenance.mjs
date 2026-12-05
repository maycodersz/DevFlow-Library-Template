// Legacy Git releases remain valid. Archive releases cannot impersonate a Git commit.
const digest = value => typeof value === "string" && /^[a-f0-9]{64}$/.test(value);
const nonempty = value => typeof value === "string" && value.trim().length > 0;
export function validateProvenance(v) {
  if (!nonempty(v.license)) throw Error("Missing release license");
  if (v.provenance === undefined) {
    if (typeof v.sourceCommit !== "string" || !/^[a-f0-9]{40}$/.test(v.sourceCommit)) throw Error("Invalid Git source commit");
    return;
  }
  const p = v.provenance;
  if (!p || p.kind !== "archive" || Object.hasOwn(v,"sourceCommit") || !digest(p.archiveSha256) ||
      !nonempty(p.approvalRef) || !nonempty(p.approvedVersion) || !nonempty(p.validationEvidence) ||
      !nonempty(p.rightsEvidence)) throw Error("Invalid archive provenance");
  const skill = v.archives?.filter(a => a.kind === "skill" && a.sha256 === p.archiveSha256) || [];
  if (skill.length !== 1) throw Error("Archive provenance must match exactly one Skill ZIP");
}
