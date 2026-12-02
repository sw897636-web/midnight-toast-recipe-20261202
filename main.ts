import { mkdirSync, writeFileSync } from "node:fs";

// One slice of bread, four pantry ingredients: salted butter, honey,
// chili flakes, flaky sea salt. Pure ASCII, no trailing newline.
const RECIPE = `Midnight Honey-Chili Crisp
Take one thick slice of sourdough. Butter one side generously with salted butter, then lay it butter-side down in a dry pan over medium heat. When the butter foams, browns and smells nutty, and the underside is deep gold, flip it. Drizzle a spoonful of honey over the hot face so it thins, darkens at the edges and pools in the craters, then scatter a pinch of chili flakes and flaky sea salt. Eat it standing up, while the honey is still running and the crust still crackles.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
