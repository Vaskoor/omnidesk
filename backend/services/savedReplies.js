// Shared reply templates with variable substitution.

const templates = [
  {
    id: "tpl_refund_eta",
    title: "Refund ETA",
    body: "Hi {{name}}, your refund of {{amount}} was initiated on {{date}} and lands back on your original method within 5-7 business days.",
    vars: ["name", "amount", "date"],
  },
  {
    id: "tpl_outage_ack",
    title: "Outage acknowledgement",
    body: "We are aware of the {{service}} outage affecting {{region}} and are on it. Next update within {{minutes}} minutes.",
    vars: ["service", "region", "minutes"],
  },
  {
    id: "tpl_onboard_dm",
    title: "Onboarding direct message",
    body: "Welcome aboard {{name}}! Here is the quick-start guide: {{link}}",
    vars: ["name", "link"],
  },
];

function render(id, vars) {
  const tpl = templates.find((t) => t.id === id);
  if (!tpl) return null;
  let out = tpl.body;
  for (const key of tpl.vars) {
    out = out.split(`{{${key}}}`).join(vars[key] !== undefined ? String(vars[key]) : `[${key}]`);
  }
  return out;
}

function missingVars(id, vars) {
  const tpl = templates.find((t) => t.id === id);
  if (!tpl) return [];
  return tpl.vars.filter((k) => vars[k] === undefined || vars[k] === "");
}

module.exports = { templates, render, missingVars };
