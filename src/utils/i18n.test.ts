import test from "node:test";
import assert from "node:assert/strict";
import {
  TRANSLATIONS,
  formatConfidenceSummary,
  formatLandingCtaVisualise,
  formatLandingReadingProgress,
  formatLandingStep2Reading,
  formatRowPhotoLabel,
  formatTileName,
  getCategoryLabel,
  getCostCenterLabel,
  normalizeLanguage,
  translateFailureReason,
  translateFlagText,
} from "./i18n";

test("normalizeLanguage handles valid, regional, and fallback codes", () => {
  assert.equal(normalizeLanguage("vi"), "vi");
  assert.equal(normalizeLanguage("vi-VN"), "vi");
  assert.equal(normalizeLanguage("VI"), "vi");
  assert.equal(normalizeLanguage("en"), "en");
  assert.equal(normalizeLanguage("en-US"), "en");
  assert.equal(normalizeLanguage(null), "en");
  assert.equal(normalizeLanguage("fr"), "en");
});

test("en and vi translation dictionaries have identical non-empty keys", () => {
  const enKeys = Object.keys(TRANSLATIONS.en).sort();
  const viKeys = Object.keys(TRANSLATIONS.vi).sort();
  assert.deepEqual(enKeys, viKeys);

  for (const key of enKeys) {
    const k = key as keyof typeof TRANSLATIONS.en;
    assert.ok(
      TRANSLATIONS.en[k].trim().length > 0,
      `Missing EN text for key ${key}`
    );
    assert.ok(
      TRANSLATIONS.vi[k].trim().length > 0,
      `Missing VI text for key ${key}`
    );
  }
});

test("category and cost center labels localize properly", () => {
  assert.equal(getCategoryLabel("Meals", "en"), "Meals");
  assert.equal(getCategoryLabel("Meals", "vi"), "Ăn uống");
  assert.equal(getCategoryLabel("Lodging", "vi"), "Lưu trú");

  assert.equal(getCostCenterLabel("Unassigned", "en"), "Unassigned");
  assert.equal(getCostCenterLabel("Unassigned", "vi"), "Chưa phân bổ");
  assert.equal(getCostCenterLabel("CC-205 Eng", "vi"), "CC-205 Kỹ thuật");
});

test("dynamic formatters localize singular/plural and parameters", () => {
  assert.equal(formatLandingStep2Reading(1, "en"), "Reading 1 photo…");
  assert.equal(formatLandingStep2Reading(3, "en"), "Reading 3 photos…");
  assert.equal(formatLandingStep2Reading(3, "vi"), "Đang đọc 3 ảnh…");

  assert.equal(
    formatLandingReadingProgress(2, 5, "vi"),
    "Đang đọc 2 trên 5 ảnh…"
  );

  assert.deepEqual(formatLandingCtaVisualise(1, "en"), {
    before: "visualise",
    after: "photo",
  });
  assert.deepEqual(formatLandingCtaVisualise(2, "vi"), {
    before: "phân tích",
    after: "ảnh",
  });

  assert.equal(
    formatRowPhotoLabel(4, 2, "cafe", "vi"),
    "Dòng 4 · Ảnh 2 · cafe"
  );

  assert.equal(
    formatConfidenceSummary("tip", 92, "vi"),
    "Tính bằng mã · đọc tiền tip ở mức tin cậy 92%"
  );
});

test("flag, tile name, and reconciliation reason helpers localize cleanly", () => {
  assert.equal(
    translateFlagText("possible duplicate of #2", "vi"),
    "có thể trùng với dòng #2"
  );
  assert.equal(
    translateFlagText("tip changes total", "vi"),
    "tiền tip làm thay đổi tổng"
  );
  assert.equal(
    translateFlagText("check: merchant (78%)", "vi"),
    "kiểm tra: nhà cung cấp (78%)"
  );
  assert.equal(
    translateFlagText("Missing tax invoice", "vi"),
    "Thiếu hóa đơn thuế"
  );

  assert.equal(
    formatTileName(
      {
        id: "main__other_merchants",
        name: "Other merchants",
        isForeign: false,
        isOtherGroup: true,
        currency: "USD",
      },
      "vi"
    ),
    "Nhà cung cấp khác"
  );

  assert.equal(
    translateFailureReason("2 receipt box(es) out of bounds", "vi"),
    "2 khung hóa đơn vượt ngoài phạm vi"
  );
});
