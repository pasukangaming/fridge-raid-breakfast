// Fridge Raid Breakfast — make.fun bounty entry
// Writes ONE complete recipe to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Gate: UTF-8 text, 1-1000 chars, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `One-Pan Fridge-Raid Power Scramble

Ingredients (1 serving):
- 2 eggs
- 1 slice bread, torn into chunks
- 2 tbsp rolled oats
- 3 tbsp Greek yogurt
- A handful of frozen mixed veg
- 1 tsp oil or butter, salt, pepper, chilli flakes

Steps:
1. Heat the oil in a pan over medium heat and fry the frozen veg for 2 minutes until hot and sizzling.
2. Beat the eggs with the oats, salt and pepper, then pour into the pan.
3. Stir gently for 2 minutes until just set, then fold in the bread chunks to soak up the eggy edges.
4. Take off the heat, dollop the yogurt on top and sprinkle with chilli flakes.

Protein: ~26 g per serving. Ready in 10 minutes with one pan and a hob - filling, cheap, and actually tasty. The oats stretch two eggs into a proper meal and keep you full till lunch; no yogurt? A splash of milk in the eggs works, and any frozen veg you have will do.`;

const NAME = "One-Pan Fridge-Raid Power Scramble";

function main(): void {
  // Gate enforcement in code: non-empty, <= 1000 chars, contains the name and "protein".
  const text = RECIPE.trim();
  if (text.length === 0) throw new Error("recipe text is empty");
  if (text.length > 1000) {
    throw new Error(`recipe text is ${text.length} chars, over the 1000-char gate`);
  }
  if (text.trim().length === 0) throw new Error("recipe text is only whitespace");
  if (!text.includes(NAME)) throw new Error("recipe text is missing the recipe name");
  if (!text.toLowerCase().includes("protein")) {
    throw new Error("recipe text is missing the protein figure");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  const bytes = Buffer.byteLength(text, "utf8");
  console.log(`wrote ${outPath}: ${text.length} chars, ${bytes} bytes`);
}

main();
