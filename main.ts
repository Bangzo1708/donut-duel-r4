import { mkdirSync, writeFileSync } from "node:fs";

const entry = `BROWN-BUTTER DONUTS, ORANGE-CARDAMOM GLAZE (10)

Dough: 350g bread flour, 45g sugar, 5g salt, 7g instant yeast, 1g nutmeg, 150ml milk at 38°C, egg 50g + yolk 18g, 5ml vanilla, 60g butter.
Glaze: 180g powdered sugar, 45ml milk, 3g orange zest, 0.5g cardamom, 1g salt.

1. Brown butter over medium heat 3-4 min, until amber and nutty; cool 10 min.
2. Whisk flour, sugar, salt, yeast, nutmeg; add milk, egg, yolk, vanilla. Mix shaggy; rest 10 min.
3. Knead 8-10 min, adding butter gradually, until smooth and elastic (windowpane).
4. Cover; rise 60-75 min until doubled.
5. Roll 12mm thick on floured surface; cut 8cm rounds, 3cm holes. Reroll scraps once.
6. Proof on floured parchment 30-40 min, until puffy and jiggling when nudged.
7. Heat 1.5L neutral oil to 175°C. Fry 3 at a time, 60-75 sec per side, until deep golden; reheat oil to 175°C between batches. Drain on rack 2 min.
8. Whisk glaze thick yet pourable. Dip warm tops, drip off excess, set 10 min.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
