/**
 * Gyártási Árkalkulátor – Excel Parser
 * Design: Industrial Precision (Bauhaus-inspired)
 *
 * Flexible parser that tries to detect material name and price columns
 * regardless of exact header names or column order.
 */

import * as XLSX from "xlsx";

export interface MaterialRow {
  name: string;
  price: number;
  rawRow: Record<string, unknown>;
}

/** Keywords used to identify the "name" column (case-insensitive) */
const NAME_KEYWORDS = ["name", "material", "anyag", "név", "nev", "termék", "termek", "megnevezés", "megnevezes"];

/** Keywords used to identify the "price" column (case-insensitive) */
const PRICE_KEYWORDS = ["price", "ár", "ar", "ft", "cost", "költség", "koltseg", "m2", "m²"];

function detectColumn(headers: string[], keywords: string[]): string | null {
  for (const kw of keywords) {
    const found = headers.find((h) => h.toLowerCase().includes(kw.toLowerCase()));
    if (found) return found;
  }
  return null;
}

export function parseExcel(file: File): Promise<MaterialRow[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target!.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: "array" });

        // Use the first sheet
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];

        // Convert to array of objects
        const rows: Record<string, unknown>[] = XLSX.utils.sheet_to_json(sheet, {
          defval: "",
        });

        if (rows.length === 0) {
          resolve([]);
          return;
        }

        const headers = Object.keys(rows[0]);
        const nameCol = detectColumn(headers, NAME_KEYWORDS) ?? headers[0];
        const priceCol = detectColumn(headers, PRICE_KEYWORDS) ?? headers[1];

        const materials: MaterialRow[] = rows
          .map((row) => {
            const rawName = String(row[nameCol] ?? "").trim();
            const rawPrice = row[priceCol];
            const price =
              typeof rawPrice === "number"
                ? rawPrice
                : parseFloat(String(rawPrice).replace(/[^0-9.,]/g, "").replace(",", "."));

            return {
              name: rawName,
              price: isNaN(price) ? 0 : price,
              rawRow: row,
            };
          })
          .filter((r) => r.name !== "" && r.price > 0);

        resolve(materials);
      } catch (err) {
        reject(new Error("Nem sikerült beolvasni az Excel fájlt. Ellenőrizd a formátumot."));
      }
    };

    reader.onerror = () => reject(new Error("Fájl olvasási hiba."));
    reader.readAsArrayBuffer(file);
  });
}
