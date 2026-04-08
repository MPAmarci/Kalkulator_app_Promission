/**
 * Gyártási Árkalkulátor – Calculation Logic
 * Design: Industrial Precision (Bauhaus-inspired)
 *
 * This module is intentionally decoupled from UI so it can be
 * extended (e.g. finishing costs, lamination, delivery) without
 * touching any component.
 */

export interface CalculatorInputs {
  materialPrice: number;    // Ft / m²
  printingPrice: number;    // Ft / m² / oldal
  widthMm: number;          // mm
  heightMm: number;         // mm
  quantity: number;         // db (integer)
  printingSides: 1 | 2;     // 1 or 2
  cuttingPrice: number;     // Ft / FM
  irregularShapeCutting: boolean; // 1.2x multiplier if true
  mountingCostPerPiece: number; // Ft / db
  marginPercent: number;    // %
}

export interface GoogleSheetMaterial {
  name: string;
  m2Price: number;
  cuttingPrice: number;
  printingPrice: number;
}

export interface CalculatorResults {
  m2PerPiece: number;
  totalM2Net: number;
  totalM2WithWaste: number;
  materialCostPerPiece: number;
  materialCostTotal: number;
  printingCostPerPiece: number;
  printingCostTotal: number;
  cuttingFmTotal: number;
  cuttingCostPerPiece: number;
  cuttingCostTotal: number;
  mountingCostPerPiece: number;
  mountingCostTotal: number;
  productionCostPerPiece: number;
  productionCostTotal: number;
  sellingPricePerPiece: number;
  projectTotalPrice: number;
}

export function calculate(inputs: CalculatorInputs): CalculatorResults {
  const {
    materialPrice,
    printingPrice,
    widthMm,
    heightMm,
    quantity,
    printingSides,
    cuttingPrice,
    irregularShapeCutting,
    mountingCostPerPiece,
    marginPercent,
  } = inputs;

  // 1. m² / db
  const m2PerPiece = (widthMm * heightMm) / 1_000_000;

  // 2. összes m² (nettó, veszteség nélkül)
  const totalM2Net = m2PerPiece * quantity;

  // 3. összes m² veszteséggel (10% anyagveszteség)
  const WASTE_MULTIPLIER = 1.10;
  const totalM2WithWaste = totalM2Net * WASTE_MULTIPLIER;

  // 4. anyagköltség (a veszteséggel számított m² alapján)
  const materialCostTotal = totalM2WithWaste * materialPrice;
  const materialCostPerPiece = materialCostTotal / quantity;

  // 5. nyomtatási költség (nettó m² alapján)
  const printingCostTotal = totalM2Net * printingPrice * printingSides;
  const printingCostPerPiece = printingCostTotal / quantity;

  // 6. vágási FM (kontúrvágás)
  const cuttingFmTotal = ((widthMm + heightMm) * 2 * quantity) / 1000;

  // 7. vágási költség
  const cuttingMultiplier = irregularShapeCutting ? 1.2 : 1.0;
  const cuttingCostTotal = cuttingFmTotal * cuttingPrice * cuttingMultiplier;
  const cuttingCostPerPiece = cuttingCostTotal / quantity;

  // 8. montírozási költség
  const mountingCostTotal = mountingCostPerPiece * quantity;

  // 9. teljes gyártási költség (anyag + nyomtatás + vágás + montírozás)
  const productionCostPerPieceUpdated = materialCostPerPiece + printingCostPerPiece + cuttingCostPerPiece + mountingCostPerPiece;
  const productionCostTotalUpdated = productionCostPerPieceUpdated * quantity;

  // 10. eladási ár
  const sellingPricePerPiece = productionCostPerPieceUpdated * (1 + marginPercent / 100);
  const projectTotalPrice = sellingPricePerPiece * quantity;

  return {
    m2PerPiece,
    totalM2Net,
    totalM2WithWaste,
    materialCostPerPiece,
    materialCostTotal,
    printingCostPerPiece,
    printingCostTotal,
    cuttingFmTotal,
    cuttingCostPerPiece,
    cuttingCostTotal,
    mountingCostPerPiece,
    mountingCostTotal,
    productionCostPerPiece: productionCostPerPieceUpdated,
    productionCostTotal: productionCostTotalUpdated,
    sellingPricePerPiece,
    projectTotalPrice,
  };
}

/**
 * Validate inputs and return an array of error messages.
 * Empty array means valid.
 */
export function validateInputs(inputs: Partial<CalculatorInputs>): string[] {
  const errors: string[] = [];

  if (!inputs.materialPrice || inputs.materialPrice <= 0)
    errors.push("Az anyag ár pozitív szám kell legyen.");
  if (!inputs.printingPrice || inputs.printingPrice <= 0)
    errors.push("A nyomtatási ár pozitív szám kell legyen.");
  if (!inputs.widthMm || inputs.widthMm <= 0)
    errors.push("A szélesség pozitív szám kell legyen.");
  if (!inputs.heightMm || inputs.heightMm <= 0)
    errors.push("A magasság pozitív szám kell legyen.");
  if (
    !inputs.quantity ||
    inputs.quantity <= 0 ||
    !Number.isInteger(inputs.quantity)
  )
    errors.push("A darabszám pozitív egész szám kell legyen.");
  if (!inputs.cuttingPrice || inputs.cuttingPrice < 0)
    errors.push("A vágási költség nem lehet negatív.");
  if (inputs.mountingCostPerPiece === undefined || inputs.mountingCostPerPiece < 0)
    errors.push("A montírozási költség nem lehet negatív.");
  if (inputs.marginPercent === undefined || inputs.marginPercent < 0)
    errors.push("Az árrés nem lehet negatív.");

  return errors;
}

/** Format a number as Hungarian currency (Ft) */
export function formatFt(value: number): string {
  return new Intl.NumberFormat("hu-HU", {
    style: "currency",
    currency: "HUF",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

/** Format a number with up to 4 decimal places */
export function formatNumber(value: number, decimals = 4): string {
  return new Intl.NumberFormat("hu-HU", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  }).format(value);
}
