import type { ReceiptRow, UploadedPhoto } from "../types";

function makeSvgReceiptDataUrl(
  merchant: string,
  date: string,
  total: string,
  taxId?: string
): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="580" viewBox="0 0 420 580">
    <rect width="420" height="580" fill="#F4F6FA"/>
    <rect x="44" y="36" width="332" height="508" fill="#FFFFFF" stroke="#D1D9E6" stroke-width="2"/>
    <text x="210" y="96" font-family="monospace" font-size="22" font-weight="bold" fill="#111827" text-anchor="middle">${merchant}</text>
    <text x="210" y="128" font-family="monospace" font-size="14" fill="#4B5563" text-anchor="middle">${date}</text>
    <line x1="72" y1="156" x2="348" y2="156" stroke="#CBD5E1" stroke-dasharray="6 4"/>
    <text x="76" y="200" font-family="monospace" font-size="15" fill="#1F2937">Item 01</text>
    <text x="344" y="200" font-family="monospace" font-size="15" fill="#1F2937" text-anchor="end">${total}</text>
    <line x1="72" y1="360" x2="348" y2="360" stroke="#CBD5E1" stroke-dasharray="6 4"/>
    <text x="76" y="406" font-family="monospace" font-size="18" font-weight="bold" fill="#0F172A">TOTAL</text>
    <text x="344" y="406" font-family="monospace" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="end">${total}</text>
    ${
      taxId
        ? `<text x="210" y="468" font-family="monospace" font-size="12" fill="#64748B" text-anchor="middle">VAT / Tax ID: ${taxId}</text>`
        : ""
    }
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function createDemoAuditData(): {
  photos: UploadedPhoto[];
  rows: ReceiptRow[];
} {
  const dummyFile = (name: string) =>
    new File([""], name, { type: "image/svg+xml" });

  const photos: UploadedPhoto[] = [
    {
      id: "demo-photo-1",
      globalIndex: 1,
      file: dummyFile("blue-bottle-receipt.jpg"),
      name: "blue-bottle-receipt.jpg",
      displayName: "blue-bottle-receipt",
      objectUrl: makeSvgReceiptDataUrl(
        "Blue Bottle Coffee",
        "2026-11-18",
        "$42.50",
        "US-94-382910"
      ),
      mimeType: "image/jpeg",
      status: "done",
      receiptsCount: 2,
      sourceMeta: {
        sourceType: "manual_upload",
        costCenter: "CC-410 Sales",
      },
    },
    {
      id: "demo-photo-2",
      globalIndex: 2,
      file: dummyFile("marriott-tokyo.jpg"),
      name: "marriott-tokyo.jpg",
      displayName: "marriott-tokyo",
      objectUrl: makeSvgReceiptDataUrl(
        "Tokyo Marriott",
        "2026-11-19",
        "¥18,400",
        "JP-T10104010"
      ),
      mimeType: "image/jpeg",
      status: "done",
      receiptsCount: 1,
      sourceMeta: {
        sourceType: "manual_upload",
        costCenter: "CC-205 Eng",
      },
    },
    {
      id: "demo-photo-3",
      globalIndex: 3,
      file: dummyFile("uber-airport.jpg"),
      name: "uber-airport.jpg",
      displayName: "uber-airport",
      objectUrl: makeSvgReceiptDataUrl(
        "Uber Trip",
        "2026-11-20",
        "$84.00"
      ),
      mimeType: "image/jpeg",
      status: "done",
      receiptsCount: 1,
      sourceMeta: {
        sourceType: "manual_upload",
        costCenter: "CC-100 Ops",
      },
    },
  ];

  const rows: ReceiptRow[] = [
    {
      id: "demo-row-1",
      row: 1,
      photo_index: 1,
      box_2d: [60, 100, 940, 900],
      merchant: "Blue Bottle Coffee",
      date: "2026-11-18",
      time: "09:14",
      item_count: 3,
      printed_total: 36.5,
      handwritten_tip: 6.0,
      final_total: 42.5,
      currency: "USD",
      tax: 3.1,
      tax_label: "Sales Tax",
      tax_id_or_vat: "US-94-382910",
      is_tax_invoice: true,
      category: "Meals",
      card_last4: "4412",
      confidence: {
        merchant: 0.98,
        date: 0.97,
        printed_total: 0.96,
        handwritten_tip: 0.91,
        currency: 0.99,
        tax: 0.95,
      },
      flags: [{ type: "tip_changes_total", note: "tip changes total", source: "code" }],
      duplicate_of: null,
      duplicate_reason: null,
      excluded: false,
      checked: false,
      cost_center: "CC-410 Sales",
      source_photo_id: "demo-photo-1",
      receipt_index_in_photo: 0,
    },
    {
      id: "demo-row-2",
      row: 2,
      photo_index: 1,
      box_2d: [60, 100, 940, 900],
      merchant: "Blue Bottle Coffee",
      date: "2026-11-18",
      time: "09:14",
      item_count: 3,
      printed_total: 36.5,
      handwritten_tip: 6.0,
      final_total: 42.5,
      currency: "USD",
      tax: 3.1,
      tax_label: "Sales Tax",
      tax_id_or_vat: "US-94-382910",
      is_tax_invoice: true,
      category: "Meals",
      card_last4: "4412",
      confidence: {
        merchant: 0.97,
        date: 0.96,
        printed_total: 0.95,
        handwritten_tip: 0.9,
        currency: 0.99,
        tax: 0.94,
      },
      flags: [],
      duplicate_of: 1,
      duplicate_reason: "Same merchant, date, and total as row #1",
      excluded: false,
      checked: false,
      cost_center: "CC-410 Sales",
      source_photo_id: "demo-photo-1",
      receipt_index_in_photo: 1,
    },
    {
      id: "demo-row-3",
      row: 3,
      photo_index: 3,
      box_2d: [60, 100, 940, 900],
      merchant: "Uber",
      date: "2026-11-20",
      time: "18:45",
      item_count: 1,
      printed_total: 84.0,
      handwritten_tip: null,
      final_total: 84.0,
      currency: "USD",
      tax: null,
      tax_label: null,
      tax_id_or_vat: null,
      is_tax_invoice: false,
      category: "Travel",
      card_last4: "8819",
      confidence: {
        merchant: 0.99,
        date: 0.98,
        printed_total: 0.97,
        handwritten_tip: 1,
        currency: 0.99,
        tax: 1,
      },
      flags: [],
      duplicate_of: null,
      duplicate_reason: null,
      excluded: false,
      checked: false,
      cost_center: "CC-100 Ops",
      source_photo_id: "demo-photo-3",
      receipt_index_in_photo: 0,
    },
    {
      id: "demo-row-4",
      row: 4,
      photo_index: 2,
      box_2d: [60, 100, 940, 900],
      merchant: "Tokyo Marriott",
      date: "2026-11-19",
      time: "14:20",
      item_count: 2,
      printed_total: 18400,
      handwritten_tip: null,
      final_total: 18400,
      currency: "JPY",
      tax: 1672,
      tax_label: "Consumption Tax",
      tax_id_or_vat: "JP-T10104010",
      is_tax_invoice: true,
      category: "Lodging",
      card_last4: "4412",
      confidence: {
        merchant: 0.96,
        date: 0.95,
        printed_total: 0.94,
        handwritten_tip: 1,
        currency: 0.99,
        tax: 0.92,
      },
      flags: [],
      duplicate_of: null,
      duplicate_reason: null,
      excluded: false,
      checked: false,
      cost_center: "CC-205 Eng",
      source_photo_id: "demo-photo-2",
      receipt_index_in_photo: 0,
    },
  ];

  return { photos, rows };
}
