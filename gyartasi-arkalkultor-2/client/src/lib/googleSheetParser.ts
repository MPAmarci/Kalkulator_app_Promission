/**
 * Google Sheet Parser – Fetch and parse material data from Google Sheets
 * Design: Industrial Precision
 * 
 * Converts Google Sheet CSV export to material list with robust parsing
 */

import type { GoogleSheetMaterial } from "./calculator";

export type { GoogleSheetMaterial };

/**
 * Convert Google Sheets URL to CSV export URL
 * Input: https://docs.google.com/spreadsheets/d/SHEET_ID/edit?usp=sharing
 * Output: https://docs.google.com/spreadsheets/d/SHEET_ID/export?format=csv
 */
export function convertSheetUrlToCsv(url: string): string {
  const match = url.match(/\/d\/([a-zA-Z0-9-_]+)/);
  if (!match) throw new Error("Érvénytelen Google Sheet URL");
  const sheetId = match[1];
  return `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv`;
}

/**
 * Fetch and parse CSV data from Google Sheet with improved error handling
 * Expected columns: Alapanyag név, M2 ár, Vágás ár, Nyomtatás ár
 */
export async function fetchGoogleSheetMaterials(
  sheetUrl: string
): Promise<GoogleSheetMaterial[]> {
  try {
    const csvUrl = convertSheetUrlToCsv(sheetUrl);
    
    const response = await fetch(csvUrl, {
      method: "GET",
      headers: {
        "Accept": "text/csv",
        "Cache-Control": "no-cache",
      },
      redirect: "follow",
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("A Google Sheet nem található. Ellenőrizd az URL-t.");
      } else if (response.status === 403) {
        throw new Error("A Google Sheet nem nyilvános. Kérlek tedd nyilvánossá az olvasáshoz.");
      }
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const csv = await response.text();
    if (!csv || csv.trim().length === 0) {
      throw new Error("A Google Sheet üres.");
    }
    
    return parseCsv(csv);
  } catch (error) {
    console.error("Google Sheet fetch error:", error);
    if (error instanceof Error) {
      throw error;
    }
    throw new Error(
      "Nem sikerült beolvasni a Google Sheet-et. Ellenőrizd az URL-t és hogy a sheet nyilvános-e."
    );
  }
}

/**
 * Parse CSV data to material objects with robust CSV parsing
 * Flexible column detection: searches for headers containing key terms
 */
function parseCsv(csv: string): GoogleSheetMaterial[] {
  // Split by newlines, handling both \n and \r\n
  const lines = csv.split(/\r?\n/).filter((line) => line.trim().length > 0);
  
  if (lines.length < 2) {
    throw new Error("A Google Sheet üres vagy csak fejléc van benne.");
  }

  // Parse header row with proper CSV handling
  const headerLine = lines[0];
  const headers = parseCSVLine(headerLine).map((h) => h.toLowerCase().trim());

  console.log("Parsed headers:", headers);

  // Find column indices (flexible matching)
  const nameIdx = headers.findIndex(
    (h) => h.includes("név") || h.includes("name") || h.includes("anyag")
  );
  const m2PriceIdx = headers.findIndex(
    (h) => h.includes("m2") || h.includes("m²") || h.includes("ár")
  );
  const cuttingPriceIdx = headers.findIndex(
    (h) => h.includes("vágás") || h.includes("cutting")
  );
  const printingPriceIdx = headers.findIndex(
    (h) => h.includes("nyomtatás") || h.includes("printing")
  );

  console.log("Column indices:", { nameIdx, m2PriceIdx, cuttingPriceIdx, printingPriceIdx });

  if (nameIdx === -1 || m2PriceIdx === -1) {
    throw new Error(
      `A Google Sheet nem tartalmazza a szükséges oszlopokat. Talált oszlopok: ${headers.join(", ")}`
    );
  }

  // Parse data rows
  const materials: GoogleSheetMaterial[] = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue; // Skip empty lines

    try {
      const cols = parseCSVLine(line);
      const name = cols[nameIdx]?.trim();
      const m2PriceStr = cols[m2PriceIdx]?.trim();
      const cuttingPriceStr = cols[cuttingPriceIdx]?.trim();
      const printingPriceStr = cols[printingPriceIdx]?.trim();

      // Parse prices with flexible number format handling
      const m2Price = parsePrice(m2PriceStr);
      const cuttingPrice = parsePrice(cuttingPriceStr);
      const printingPrice = parsePrice(printingPriceStr);

      if (name && m2Price > 0) {
        materials.push({
          name,
          m2Price,
          cuttingPrice,
          printingPrice,
        });
        console.log(`Loaded material: ${name} (${m2Price} Ft/m²)`);
      }
    } catch (e) {
      console.warn(`Failed to parse row ${i}:`, line, e);
      // Continue parsing other rows
    }
  }

  if (materials.length === 0) {
    throw new Error("Nem találhatók érvényes anyagadatok a Google Sheet-ben.");
  }

  console.log(`Successfully loaded ${materials.length} materials`);
  return materials;
}

/**
 * Parse a CSV line handling quoted fields
 */
function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    const nextChar = line[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        // Escaped quote
        current += '"';
        i++; // Skip next quote
      } else {
        // Toggle quote state
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      // End of field
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }

  // Add last field
  result.push(current.trim());
  return result;
}

/**
 * Parse price from various formats
 * Handles: "1200", "1200.50", "1200,50", "1 200", etc.
 */
function parsePrice(priceStr?: string): number {
  if (!priceStr) return 0;
  
  // Remove whitespace and quotes
  let cleaned = priceStr.trim().replace(/^"|"$/g, "").trim();
  
  // Handle space as thousands separator (European format)
  if (cleaned.includes(" ") && !cleaned.includes(",")) {
    cleaned = cleaned.replace(/\s/g, "");
  }
  
  // Handle comma as decimal separator (European format)
  if (cleaned.includes(",")) {
    cleaned = cleaned.replace(/\./g, "").replace(",", ".");
  }
  
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? 0 : parsed;
}
