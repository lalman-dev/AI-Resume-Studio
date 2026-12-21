import { test } from "node:test";
import assert from "node:assert/strict";
import { pickResumeFields } from "../utils/pickResumeFields.js";
import { extractJson } from "../utils/extractJson.js";

test("pickResumeFields drops server-owned and unknown fields", () => {
  const out = pickResumeFields({
    userId: "attacker",
    _id: "x",
    $where: "1",
    title: "CV",
    skills: ["a"],
    personal_info: { full_name: "A", isAdmin: true },
  });
  assert.deepEqual(out, {
    title: "CV",
    skills: ["a"],
    personal_info: { full_name: "A" },
  });
});

test("pickResumeFields ignores non-object input and wrong array types", () => {
  assert.deepEqual(pickResumeFields(null), {});
  assert.deepEqual(pickResumeFields([1]), {});
  assert.deepEqual(pickResumeFields({ skills: "x" }), {});
});

test("extractJson handles fenced and bare JSON", () => {
  assert.deepEqual(extractJson('```json\n{"a":1}\n```'), { a: 1 });
  assert.deepEqual(extractJson('Here: {"a":{"b":2}} done'), { a: { b: 2 } });
  assert.throws(() => extractJson("no json"));
});
