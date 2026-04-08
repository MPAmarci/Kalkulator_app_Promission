/**
 * Built-in Material List
 * Updated from Google Sheet: https://docs.google.com/spreadsheets/d/1KIcSEYfTUrInTU-NBxoGbx7mFmhU5rvDsW0lNOjy9uU/
 * Columns: Alapanyag név, M2 ár, Vágás ár, Nyomtatás ár
 */

export interface Material {
  name: string;
  materialPrice: number;  // Ft/m²
  cuttingPrice: number;   // Ft/FM
  printingPrice: number;  // Ft/m²
}

export const MATERIALS: Material[] = [
  { name: "Ongrofoam 1", materialPrice: 1045, cuttingPrice: 150, printingPrice: 2000 },
  { name: "Ongrofoam 3", materialPrice: 1595, cuttingPrice: 150, printingPrice: 2000 },
  { name: "Ongrofoam 5", materialPrice: 2530, cuttingPrice: 300, printingPrice: 2000 },
  { name: "Vikupor strong 3", materialPrice: 5390, cuttingPrice: 300, printingPrice: 2000 },
  { name: "Vikupor strong 5", materialPrice: 4372, cuttingPrice: 300, printingPrice: 2000 },
  { name: "Plexi 2", materialPrice: 6897, cuttingPrice: 600, printingPrice: 2000 },
  { name: "Plexi 3", materialPrice: 10351, cuttingPrice: 600, printingPrice: 2000 },
  { name: "Plexi 5", materialPrice: 17248, cuttingPrice: 1000, printingPrice: 2000 },
  { name: "Plexi 8", materialPrice: 27599, cuttingPrice: 1000, printingPrice: 2000 },
  { name: "3 rtg karton barna", materialPrice: 792, cuttingPrice: 150, printingPrice: 2000 },
  { name: "3 rtg karton feh/feh", materialPrice: 737, cuttingPrice: 150, printingPrice: 2000 },
  { name: "5 rtg karton feh/feh", materialPrice: 990, cuttingPrice: 150, printingPrice: 2000 },
  { name: "5 rgt karton barna", materialPrice: 880, cuttingPrice: 150, printingPrice: 2000 },
  { name: "Habkarton 5", materialPrice: 3448, cuttingPrice: 150, printingPrice: 2000 },
  { name: "Habkarton 10", materialPrice: 5626, cuttingPrice: 300, printingPrice: 2000 },
  { name: "Mikrohullám feh/feh", materialPrice: 660, cuttingPrice: 150, printingPrice: 2000 },
  { name: "Cellás műanyag 3", materialPrice: 792, cuttingPrice: 150, printingPrice: 2000 },
  { name: "Cellás műanyag 4", materialPrice: 902, cuttingPrice: 150, printingPrice: 2000 },
  { name: "Styrol 0,5", materialPrice: 1650, cuttingPrice: 150, printingPrice: 2000 },
  { name: "Styrol 1", materialPrice: 3080, cuttingPrice: 150, printingPrice: 2000 },
  { name: "Styrol 1,5", materialPrice: 5060, cuttingPrice: 300, printingPrice: 2000 },
  { name: "Styrol 2", materialPrice: 6160, cuttingPrice: 300, printingPrice: 2000 },
  { name: "Styrol 3", materialPrice: 9350, cuttingPrice: 300, printingPrice: 2000 },
  { name: "VIKUPOR STRONG 10", materialPrice: 15026, cuttingPrice: 600, printingPrice: 2000 },
  { name: "Dybond 3", materialPrice: 8250, cuttingPrice: 300, printingPrice: 2000 },
  { name: "kékhátú papír", materialPrice: 2200, cuttingPrice: 1, printingPrice: 1 },
  { name: "220g  citylight papír", materialPrice: 2475, cuttingPrice: 1, printingPrice: 1 },
  { name: "fehér műanyag öntapadó", materialPrice: 4070, cuttingPrice: 1, printingPrice: 1 },
  { name: "műanyag öntapadó + laminálás", materialPrice: 5500, cuttingPrice: 1, printingPrice: 1 },
  { name: "festővászon", materialPrice: 7150, cuttingPrice: 1, printingPrice: 1 },
  { name: "molino konfekcionálva", materialPrice: 3300, cuttingPrice: 1, printingPrice: 1 },
  { name: "MASH háló konfekcionálva", materialPrice: 3300, cuttingPrice: 1, printingPrice: 1 },
  { name: "Oneway vision fólia", materialPrice: 4400, cuttingPrice: 1, printingPrice: 1 },
  { name: "padlómatrica, kopóréteggel", materialPrice: 6600, cuttingPrice: 1, printingPrice: 1 },
  { name: "backlite film", materialPrice: 8250, cuttingPrice: 1, printingPrice: 1 },
  { name: "ROLLUP film", materialPrice: 3850, cuttingPrice: 1, printingPrice: 1 },
  { name: "átlátszó vinyl + fehér alányomás", materialPrice: 11550, cuttingPrice: 1, printingPrice: 1 },
  { name: "Átvilágítós textil nyomás", materialPrice: 6050, cuttingPrice: 1, printingPrice: 1 },
  { name: "Nem átvilágítós textil nyomás", materialPrice: 4070, cuttingPrice: 1, printingPrice: 1 },
  { name: "papír wobler 600db 12cm", materialPrice: 176, cuttingPrice: 1, printingPrice: 1 },
  { name: "GD2 katron 230g 70x100/ív (ant)", materialPrice: 123, cuttingPrice: 150, printingPrice: 2000 },
  { name: "GD2 katron 350g 70x100/ív (ant)", materialPrice: 178, cuttingPrice: 150, printingPrice: 2000 },
  { name: "GC2 katron 235g 70x100/ív (ant)", materialPrice: 204, cuttingPrice: 150, printingPrice: 2000 },
  { name: "GC2 katron 330g 70x100/ív (ant)", materialPrice: 286, cuttingPrice: 150, printingPrice: 2000 },
];
