import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "Paris Morning Roller - Coco Mademoiselle-inspired (10ml, one afternoon)",
  "Need: 10ml roller, tiny funnel; orange, bergamot, rose, jasmine, patchouli, vetiver essential oils; lychee, vanilla, white-musk fragrance oils; perfumer's alcohol (or plain vodka); distilled water.",
  "1) Base first: patchouli 6 drops, vetiver 3, vanilla 5, white musk 6.",
  "2) Heart: May rose 8, jasmine 6, lychee 4 - lychee last, so its juicy lift floats over rose, not under citrus.",
  "3) Top: Sicilian sweet orange 10, bergamot 8.",
  "4) Add 6.5ml alcohol (56 drops is ~2.8ml), top to shoulder with distilled water. Cap; roll 30s.",
  "5) Rest 2h, sniff: too sharp +2 musk; too sweet +2 bergamot. Wear next day, no long maceration.",
  "Patch-test wrist; keep from eyes/flame. Oils vary - adjust 1 drop at a time.",
].join("\n");

if (entry.length < 1 || entry.length > 800) throw new Error(`entry length ${entry.length} out of range`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry.length);
