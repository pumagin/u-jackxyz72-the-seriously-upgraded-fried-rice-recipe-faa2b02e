import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Golden Yolk Fried Rice — Smoky Bacon & Chilli Crisp.
// The upgrade: day-old rice is tossed in egg yolk before it ever meets the
// wok, so every grain fries golden and separate; bacon renders a smoky fat
// that becomes the cooking medium, and chilli crisp finishes it.
const RECIPE = `Golden Yolk Fried Rice — Bacon & Chilli Crisp

3 cups day-old rice. Sauce: 1 tbsp light soy, 1 tsp dark soy, 1 tsp fish sauce, 1 tsp Shaoxing, 1/2 tsp sugar, 1/2 tsp sesame oil. 100g diced bacon. 1/2 cup peas, 1 carrot diced. 2 eggs, yolks split. 3 garlic cloves, 1 tbsp ginger, 3 scallions, 1 tbsp chilli crisp.

1. Toss rice in yolks till golden: each grain fries separate, never clumps.
2. Fry bacon in a hot wok 2 min; keep the smoky fat.
3. Garlic, ginger 20 sec; carrot 1 min, then peas.
4. Add rice, spread flat, press down, leave 30 sec to char: your wok hei. Toss once.
5. Sauce round the edge, toss 1 min. Whites in, scramble 30 sec. Bacon, onions, chilli crisp in, toss 30 sec, serve.

Variations: (1) Kimchi — 100g kimchi + 1 tsp gochujang, no bacon. (2) Veggie — 150g smoked tofu and mushrooms, no bacon.

Tips: (1) Only cold day-old rice: warm rice steams soggy. (2) Hottest wok, never crowd it — two batches. (3) Sauce round the edge: it caramelises on hot metal, never pools.`;

// Gate: the entry must be UTF-8 text of 1 to 1000 characters, not only
// whitespace. Fail loudly here instead of shipping an invalid entry.
const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`entry fails gate: ${chars} characters (need 1-1000)`);
}

const out = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
// Never remove the output directory itself (the grader mounts it as a
// volume); clear only its children.
for (const child of readdirSync(out)) {
  rmSync(join(out, child), { recursive: true, force: true });
}
writeFileSync(join(out, "entry.txt"), RECIPE, "utf8");
console.log(`wrote entry.txt: ${[...RECIPE].length} characters`);
