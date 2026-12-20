// A small synthetic evidence object and validation context for the unit-level acceptance tests.
import { loadCatalogue, layerDirs } from "../lib/patterns.mjs";

export const { byId } = loadCatalogue({ dirs: layerDirs().slice(0, 1) });

export function evidence() {
  return {
    s0: { id: "s0", kind: "product", qualifiers: ["motion-census", "motion-any"], facts: { motion_tokens: false, reduced_motion: true, motion_count: 3 }, frequency: "constant", trigger: "pointer" },
    instances: [
      { id: "s1", kind: "button", qualifiers: ["destructive"], facts: { confirm: "window.confirm", restore_path: false, press_feedback: false, count_in_container: 4 }, frequency: "occasional", trigger: "pointer", where: "u1 li > button" },
      { id: "s2", kind: "button", qualifiers: [], facts: { press_feedback: false, count_in_container: 40 }, frequency: "constant", trigger: "pointer", where: "u1 td > button" },
      { id: "s3", kind: "tabs", qualifiers: [], facts: { selection_indicator: "jump", state_in_url: false, shortcut: true }, frequency: "frequent", trigger: "keyboard", where: "u1 [role=tablist]" },
      { id: "s4", kind: "tabs", qualifiers: [], facts: { selection_indicator: "jump", state_in_url: false }, frequency: "occasional", trigger: "pointer", where: "u2 [role=tablist]" },
      { id: "s5", kind: "list", qualifiers: ["removable", "emptyable"], facts: { row_removal: "instant", empty_state: "text", count_in_container: 4 }, frequency: "frequent", trigger: "pointer", where: "u1 #tasks" },
      { id: "s6", kind: "button", qualifiers: ["submit"], facts: { press_feedback: false }, frequency: "frequent", trigger: "pointer", where: "u1 #add", asserted: true },
    ],
    screens: [{ id: "u1", census: { tokens: ["--dur-1", "--ease-out"], motion_tokens: [{ name: "--dur-1", value: "120ms" }] } }],
    presence: [],
  };
}

export const ctx = (over = {}) => ({ step: "flow", ev: evidence(), profile: { register: "balanced", frequency: "daily", traits: ["mutations"], core_verbs: [{ verb: "complete a task", surface: "s5" }] }, byId, candidates: ["undo.instead-of-confirm"], ledger: { proposals: [], rejects: [], presents: [], defers: [] }, tokens: ["--dur-1", "--ease-out"], landscape: [], ...over });

export const undo = (over = {}) => ({ pattern: "undo.instead-of-confirm", verdict: "adapt", surface: "s1", form: byId.get("undo.instead-of-confirm").forms[0].name,
  because: "Task delete is the most repeated destructive action in this tracker and the API already soft-deletes.", adapted: "Undo sits in the row's own slot because the app has no message region.",
  why_here: ["s1.confirm", "p.frequency"], cost: { a11y: "status role on the restored row; WCAG 4.1.3", effort: "M", risk: "order" }, depends_on: [], verify: "Delete a task and press Undo: the row is back.", ...over });
