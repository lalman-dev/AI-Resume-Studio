const SCALAR_FIELDS = [
  "title",
  "public",
  "template",
  "accent_color",
  "professional_summary",
];
const ARRAY_FIELDS = ["skills", "experience", "project", "education"];
const PERSONAL_INFO_FIELDS = [
  "image",
  "full_name",
  "profession",
  "email",
  "phone",
  "location",
  "linkedin",
  "website",
];

const isPlainObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

/**
 * Whitelist the editable resume fields so callers (and LLM output) can never
 * set userId, _id, timestamps or any other server-owned property.
 */
export const pickResumeFields = (input) => {
  if (!isPlainObject(input)) return {};

  const out = {};
  for (const key of SCALAR_FIELDS) {
    if (key in input) out[key] = input[key];
  }
  for (const key of ARRAY_FIELDS) {
    if (Array.isArray(input[key])) out[key] = input[key];
  }
  if (isPlainObject(input.personal_info)) {
    out.personal_info = {};
    for (const key of PERSONAL_INFO_FIELDS) {
      if (key in input.personal_info) {
        out.personal_info[key] = input.personal_info[key];
      }
    }
  }
  return out;
};
