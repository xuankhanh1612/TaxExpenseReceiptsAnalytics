import type { ReceiptCategory, ReceiptFlag } from "../types";

export type AppLanguage = "en" | "vi";

export const LANGUAGE_STORAGE_KEY = "shoebox_language";

export function normalizeLanguage(raw: string | null | undefined): AppLanguage {
  if (!raw) return "en";
  const cleaned = raw.trim().toLowerCase();
  if (cleaned === "vi" || cleaned.startsWith("vi-")) return "vi";
  return "en";
}

export interface TranslationStrings {
  documentTitle: string;
  toggleToEnAria: string;
  toggleToViAria: string;
  // LandingView
  spendAuditBadge: string;
  tagline: string;
  receiptFoundSingular: string;
  receiptFoundPlural: string;
  checkingPileDuplicates: string;
  verifyingTotalsInCode: string;
  couldntReadPhotos: string;
  tryAgain: string;
  gettingStarted: string;
  step1Text: string;
  step2IdleText: string;
  step2CheckingDuplicates: string;
  step2AddingUp: string;
  step3Text: string;
  dropzoneAria: string;
  dropToAdd: string;
  dropReceiptPhotosHere: string;
  orChoosePhotos: string;
  privacyLine1Before: string;
  prohibitedUsePolicy: string;
  privacyLine2Before: string;
  termsLink: string;
  privacyWarning: string;
  ctaCheckingDuplicates: string;
  ctaAddingUp: string;
  ctaVisualiseData: string;
  photoSingular: string;
  photoPlural: string;
  receiptSingular: string;
  receiptPlural: string;
  statusReading: string;
  statusFailed: string;
  // ResultsView
  auditedLedger: string;
  checkingDuplicatesUpper: string;
  reconcilingLedgerUpper: string;
  auditingNewReceiptsUpper: string;
  addFiles: string;
  byCategoryTitle: string;
  bySourceTitle: string;
  byCostCenterTitle: string;
  toCheckTitle: string;
  otherMerchantsTitle: string;
  totalLabel: string;
  groupSingular: string;
  groupPlural: string;
  flaggedForReview: string;
  notInPercentOfSpend: string;
  percentOfSpend: string;
  toCheck: string;
  minimise: string;
  missingTaxId: string;
  selectedTile: string;
  byCategory: string;
  byCostCenter: string;
  noReceiptsInView: string;
  allFlaggedChecked: string;
  noReceiptsFoundTitle: string;
  noReceiptsFoundBody: string;
  uploadAnotherPhoto: string;
  reconciles: string;
  totalsDontReconcile: string;
  disclaimerNote: string;
  exportCsv: string;
  newPile: string;
  viewAll: string;
  itemSingular: string;
  itemPlural: string;
  checkedBadge: string;
  uncheck: string;
  markChecked: string;
  include: string;
  excludeDuplicate: string;
  exclude: string;
  catShort: string;
  ccShort: string;
  taxVatIdLabel: string;
  sourceGoogleDrive: string;
  sourceGmail: string;
  sourceManualUpload: string;
  // ProofPanel
  fullPhoto: string;
  focusBox: string;
  prev: string;
  next: string;
  nextToCheck: string;
  close: string;
  fileLabel: string;
  costCenterLabel: string;
  pdfReceiptBadge: string;
  openPdf: string;
  dragCornerTooltip: string;
  checkedBannerResolved: string;
  toCheckPrefix: string;
  merchantLabel: string;
  merchantPlaceholder: string;
  dateLabel: string;
  categoryLabel: string;
  taxVatInputLabel: string;
  nonePlaceholder: string;
  currLabel: string;
  printedTotalLabel: string;
  handwrittenTipLabel: string;
  finalTotalCodeSumLabel: string;
  finalTotalInputTitle: string;
  printedPlaceholder: string;
  taxLabel: string;
  itemsTimeLabel: string;
  ratePlaceholder: string;
  tipWord: string;
  totalWord: string;
  includeInTotals: string;
  excludeFromTotals: string;
  // WorkspaceSyncModal
  workspaceModalAria: string;
  workspaceBadge: string;
  workspaceOauthBadge: string;
  workspaceTitle: string;
  workspaceSubtitle: string;
  closeCross: string;
  step01: string;
  step01Title: string;
  driveFolderTitle: string;
  driveFolderDesc: string;
  gmailTitle: string;
  gmailDesc: string;
  connectedBadge: string;
  authorizeNewScope: string;
  signOut: string;
  signingInWithGoogle: string;
  signInWithGoogle: string;
  step02: string;
  step02Title: string;
  driveFolderBadge: string;
  allAccessibleDriveFiles: string;
  clearFolderFilter: string;
  pasteDriveFolderLabel: string;
  useFolderBtn: string;
  orPickDriveFolder: string;
  searchFoldersPlaceholder: string;
  connectToBrowseFolders: string;
  loadingFolders: string;
  noMatchingFolders: string;
  selectedBadge: string;
  selectBadge: string;
  maxFilesToScan: string;
  filesUpper: string;
  gmailSearchQueryBadge: string;
  resetDefaultQuery: string;
  includeGmailHtmlLabel: string;
  dateRangeBadge: string;
  datePresetAll: string;
  datePreset7d: string;
  datePreset30d: string;
  datePreset90d: string;
  datePresetCustom: string;
  fromDate: string;
  toDate: string;
  defaultCostCenterBadge: string;
  step03: string;
  step03Title: string;
  scanningWorkspace: string;
  scanSelectedSources: string;
  workspaceItemSingular: string;
  workspaceItemPlural: string;
  selectedWord: string;
  selectAll: string;
  deselectAll: string;
  noMatchingWorkspaceItems: string;
  consentGeminiFooter: string;
}

export const TRANSLATIONS: Record<AppLanguage, TranslationStrings> = {
  en: {
    documentTitle: "Shoebox — Spend Audit & Receipt Reconciliation",
    toggleToEnAria: "Switch language to English",
    toggleToViAria: "Switch language to Vietnamese",
    // LandingView
    spendAuditBadge: "SPEND AUDIT",
    tagline: "Receipts in, audited ledger out.",
    receiptFoundSingular: "receipt found",
    receiptFoundPlural: "receipts found",
    checkingPileDuplicates: "Checking pile for duplicate receipts…",
    verifyingTotalsInCode: "Verifying totals in code…",
    couldntReadPhotos: "Couldn't read photos",
    tryAgain: "try again",
    gettingStarted: "Getting started",
    step1Text: "Drop receipt photos or choose files from your device",
    step2IdleText: "Gemini reads every receipt, tax ID, and handwritten tip",
    step2CheckingDuplicates: "Checking for duplicates…",
    step2AddingUp: "Adding up…",
    step3Text: "Code verifies totals, catches duplicates, and reconciles spend",
    dropzoneAria: "Drop receipt photos here or choose photos",
    dropToAdd: "Drop to add",
    dropReceiptPhotosHere: "Drop receipt photos here",
    orChoosePhotos: "or choose photos",
    privacyLine1Before:
      "By using this feature, you confirm that you have the necessary rights to any content that you upload. Do not generate content that infringes on others’ intellectual property or privacy rights. Your use of this generative AI service is subject to our",
    prohibitedUsePolicy: "Prohibited Use Policy",
    privacyLine2Before:
      "Please note that uploads, including those from Google Workspace, may be used to develop and improve Google products and services in accordance with our",
    termsLink: "terms",
    privacyWarning:
      "Do not upload sensitive or private information. Uploaded data is sent to the Google Gemini API for processing.",
    ctaCheckingDuplicates: "checking duplicates…",
    ctaAddingUp: "adding up…",
    ctaVisualiseData: "visualise data",
    photoSingular: "photo",
    photoPlural: "photos",
    receiptSingular: "receipt",
    receiptPlural: "receipts",
    statusReading: "reading",
    statusFailed: "failed",
    // ResultsView
    auditedLedger: "AUDITED LEDGER",
    checkingDuplicatesUpper: "CHECKING DUPLICATES…",
    reconcilingLedgerUpper: "RECONCILING LEDGER…",
    auditingNewReceiptsUpper: "AUDITING NEW RECEIPTS…",
    addFiles: "add files",
    byCategoryTitle: "By category",
    bySourceTitle: "By source",
    byCostCenterTitle: "By cost center",
    toCheckTitle: "To check",
    otherMerchantsTitle: "Other merchants",
    totalLabel: "Total",
    groupSingular: "group",
    groupPlural: "groups",
    flaggedForReview: "flagged for review",
    notInPercentOfSpend: "not in % of spend",
    percentOfSpend: "% of spend",
    toCheck: "to check",
    minimise: "minimise",
    missingTaxId: "missing tax ID",
    selectedTile: "selected tile",
    byCategory: "by category",
    byCostCenter: "by cost center",
    noReceiptsInView: "No receipts in this view.",
    allFlaggedChecked: "All flagged receipts have been checked ✓",
    noReceiptsFoundTitle: "No receipts found",
    noReceiptsFoundBody:
      "We couldn't detect any physical receipts in the uploaded photos. Try uploading a clearer photo.",
    uploadAnotherPhoto: "Upload another photo",
    reconciles: "reconciles",
    totalsDontReconcile: "Totals don't reconcile",
    disclaimerNote:
      "Categories are suggestions, not tax advice. Currencies kept as printed.",
    exportCsv: "Export CSV",
    newPile: "New pile",
    viewAll: "view all",
    itemSingular: "item",
    itemPlural: "items",
    checkedBadge: "✓ checked",
    uncheck: "uncheck",
    markChecked: "mark checked",
    include: "include",
    excludeDuplicate: "exclude duplicate",
    exclude: "exclude",
    catShort: "CAT:",
    ccShort: "CC:",
    taxVatIdLabel: "Tax/VAT ID:",
    sourceGoogleDrive: "Google Drive",
    sourceGmail: "Gmail",
    sourceManualUpload: "Manual Upload",
    // ProofPanel
    fullPhoto: "full photo",
    focusBox: "focus box",
    prev: "← prev",
    next: "next →",
    nextToCheck: "next to check",
    close: "close",
    fileLabel: "File:",
    costCenterLabel: "Cost Center:",
    pdfReceiptBadge: "PDF RECEIPT",
    openPdf: "open pdf ↗",
    dragCornerTooltip: "Drag corner to adjust receipt bounding box",
    checkedBannerResolved: "✓ Checked — review flags resolved",
    toCheckPrefix: "To check:",
    merchantLabel: "Merchant",
    merchantPlaceholder: "Unreadable merchant",
    dateLabel: "Date",
    categoryLabel: "Category",
    taxVatInputLabel: "Tax / VAT ID",
    nonePlaceholder: "None",
    currLabel: "Curr",
    printedTotalLabel: "Printed total",
    handwrittenTipLabel: "Handwritten tip",
    finalTotalCodeSumLabel: "Final total (code sum)",
    finalTotalInputTitle: "Receipt printed/written final total",
    printedPlaceholder: "printed",
    taxLabel: "Tax",
    itemsTimeLabel: "Items / Time",
    ratePlaceholder: "Rate",
    tipWord: "tip",
    totalWord: "total",
    includeInTotals: "include in totals",
    excludeFromTotals: "exclude from totals",
    // WorkspaceSyncModal
    workspaceModalAria: "Google Workspace Live Sync",
    workspaceBadge: "GOOGLE WORKSPACE",
    workspaceOauthBadge: "DRIVE & GMAIL OAUTH 2.0",
    workspaceTitle: "Sync Drive & Gmail Receipts",
    workspaceSubtitle:
      "Pull receipt photos from a shared Drive folder or billing emails from Gmail directly into the Shoebox audit engine.",
    closeCross: "close ×",
    step01: "STEP 01",
    step01Title: "Google Account & Scope Selection",
    driveFolderTitle: "Google Drive Folder",
    driveFolderDesc: "Scan receipt images & PDFs inside any Drive folder.",
    gmailTitle: "Gmail Receipts & Invoices",
    gmailDesc:
      "Optional — pull receipt attachments & HTML billing emails.",
    connectedBadge: "● CONNECTED",
    authorizeNewScope: "authorize new scope →",
    signOut: "sign out",
    signingInWithGoogle: "Signing in with Google…",
    signInWithGoogle: "Sign in with Google",
    step02: "STEP 02",
    step02Title: "Source Filters & Cost Center Tagging",
    driveFolderBadge: "DRIVE FOLDER",
    allAccessibleDriveFiles: "All accessible Drive receipt files",
    clearFolderFilter: "clear folder filter",
    pasteDriveFolderLabel: "Paste Google Drive Folder URL or Folder ID:",
    useFolderBtn: "USE FOLDER",
    orPickDriveFolder: "Or pick a folder from your Google Drive:",
    searchFoldersPlaceholder: "Search folders (e.g. Shoebox Test Receipts)…",
    connectToBrowseFolders:
      "Connect your Google account in Step 01 to browse your Drive folders live, or paste a folder link above.",
    loadingFolders: "Loading folders from Google Drive…",
    noMatchingFolders:
      "No matching folders found. Paste a Drive folder URL above to use it directly.",
    selectedBadge: "[SELECTED ✓]",
    selectBadge: "SELECT",
    maxFilesToScan: "Max files to scan from folder:",
    filesUpper: "FILES",
    gmailSearchQueryBadge: "GMAIL SEARCH QUERY",
    resetDefaultQuery: "reset default query",
    includeGmailHtmlLabel:
      "Also rasterize HTML email body receipts (e.g. Uber, Lyft, airline e-receipts without image attachments)",
    dateRangeBadge: "DATE RANGE FILTER (DRIVE & GMAIL)",
    datePresetAll: "All dates",
    datePreset7d: "Last 7d",
    datePreset30d: "Last 30d",
    datePreset90d: "Last 90d",
    datePresetCustom: "Custom",
    fromDate: "From date",
    toDate: "To date",
    defaultCostCenterBadge: "DEFAULT COST CENTER TAG",
    step03: "STEP 03",
    step03Title: "Live Discovery & Batch Audit Ingestion",
    scanningWorkspace: "scanning workspace…",
    scanSelectedSources: "scan selected sources →",
    workspaceItemSingular: "workspace item",
    workspaceItemPlural: "workspace items",
    selectedWord: "selected",
    selectAll: "select all",
    deselectAll: "deselect all",
    noMatchingWorkspaceItems:
      "No matching receipt images or billing emails found for the current folder / date filter. Try selecting All dates or choosing another Drive folder.",
    consentGeminiFooter:
      "By ingesting, you consent to sending selected receipts to Gemini for extraction.",
  },
  vi: {
    documentTitle: "Shoebox — Kiểm toán Chi tiêu & Đối chiếu Hóa đơn",
    toggleToEnAria: "Chuyển ngôn ngữ sang Tiếng Anh",
    toggleToViAria: "Chuyển ngôn ngữ sang Tiếng Việt",
    // LandingView
    spendAuditBadge: "KIỂM TOÁN CHI TIÊU",
    tagline: "Đưa hóa đơn vào, xuất sổ kiểm toán.",
    receiptFoundSingular: "hóa đơn được tìm thấy",
    receiptFoundPlural: "hóa đơn được tìm thấy",
    checkingPileDuplicates: "Đang kiểm tra hóa đơn trùng lặp…",
    verifyingTotalsInCode: "Đang xác minh tổng tiền bằng mã…",
    couldntReadPhotos: "Không thể đọc ảnh",
    tryAgain: "thử lại",
    gettingStarted: "Bắt đầu",
    step1Text: "Thả ảnh hóa đơn hoặc chọn tệp từ thiết bị",
    step2IdleText:
      "Gemini đọc từng hóa đơn, mã số thuế và tiền tip viết tay",
    step2CheckingDuplicates: "Đang kiểm tra trùng lặp…",
    step2AddingUp: "Đang cộng sổ…",
    step3Text:
      "Mã xác minh tổng tiền, phát hiện trùng lặp và đối chiếu chi tiêu",
    dropzoneAria: "Thả ảnh hóa đơn vào đây hoặc chọn ảnh",
    dropToAdd: "Thả để thêm",
    dropReceiptPhotosHere: "Thả ảnh hóa đơn vào đây",
    orChoosePhotos: "hoặc chọn ảnh",
    privacyLine1Before:
      "Khi sử dụng tính năng này, bạn xác nhận mình có đầy đủ quyền đối với mọi nội dung tải lên. Không tạo nội dung vi phạm quyền sở hữu trí tuệ hoặc quyền riêng tư của người khác. Việc sử dụng dịch vụ AI tạo sinh này tuân theo",
    prohibitedUsePolicy: "Chính sách Sử dụng Bị cấm",
    privacyLine2Before:
      "Lưu ý rằng các tệp tải lên, bao gồm cả tệp từ Google Workspace, có thể được dùng để phát triển và cải thiện sản phẩm, dịch vụ của Google theo",
    termsLink: "điều khoản",
    privacyWarning:
      "Không tải lên thông tin nhạy cảm hoặc riêng tư. Dữ liệu tải lên được gửi tới Google Gemini API để xử lý.",
    ctaCheckingDuplicates: "đang kiểm tra trùng…",
    ctaAddingUp: "đang cộng sổ…",
    ctaVisualiseData: "phân tích dữ liệu",
    photoSingular: "ảnh",
    photoPlural: "ảnh",
    receiptSingular: "hóa đơn",
    receiptPlural: "hóa đơn",
    statusReading: "đang đọc",
    statusFailed: "lỗi",
    // ResultsView
    auditedLedger: "SỔ ĐÃ KIỂM TOÁN",
    checkingDuplicatesUpper: "ĐANG KIỂM TRA TRÙNG…",
    reconcilingLedgerUpper: "ĐANG ĐỐI CHIẾU SỔ…",
    auditingNewReceiptsUpper: "ĐANG KIỂM TOÁN HÓA ĐƠN MỚI…",
    addFiles: "thêm tệp",
    byCategoryTitle: "Theo danh mục",
    bySourceTitle: "Theo nguồn",
    byCostCenterTitle: "Theo trung tâm chi phí",
    toCheckTitle: "Cần kiểm tra",
    otherMerchantsTitle: "Nhà cung cấp khác",
    totalLabel: "Tổng",
    groupSingular: "nhóm",
    groupPlural: "nhóm",
    flaggedForReview: "được đánh dấu kiểm tra",
    notInPercentOfSpend: "không tính % chi tiêu",
    percentOfSpend: "% chi tiêu",
    toCheck: "cần kiểm tra",
    minimise: "thu gọn",
    missingTaxId: "thiếu MST",
    selectedTile: "mục đang chọn",
    byCategory: "theo danh mục",
    byCostCenter: "theo trung tâm chi phí",
    noReceiptsInView: "Không có hóa đơn nào trong mục này.",
    allFlaggedChecked: "Tất cả hóa đơn cần kiểm tra đã được duyệt ✓",
    noReceiptsFoundTitle: "Không tìm thấy hóa đơn",
    noReceiptsFoundBody:
      "Không thể nhận diện hóa đơn nào trong các ảnh đã tải lên. Vui lòng thử tải ảnh rõ nét hơn.",
    uploadAnotherPhoto: "Tải ảnh khác lên",
    reconciles: "đã khớp số",
    totalsDontReconcile: "Tổng tiền chưa khớp",
    disclaimerNote:
      "Danh mục chỉ mang tính gợi ý, không phải tư vấn thuế. Tiền tệ giữ nguyên như bản in.",
    exportCsv: "Xuất CSV",
    newPile: "Lô mới",
    viewAll: "xem tất cả",
    itemSingular: "món",
    itemPlural: "món",
    checkedBadge: "✓ đã kiểm",
    uncheck: "bỏ kiểm",
    markChecked: "đánh dấu đã kiểm",
    include: "tính lại",
    excludeDuplicate: "loại bản trùng",
    exclude: "loại trừ",
    catShort: "DM:",
    ccShort: "TTCP:",
    taxVatIdLabel: "MST / VAT:",
    sourceGoogleDrive: "Google Drive",
    sourceGmail: "Gmail",
    sourceManualUpload: "Tải lên thủ công",
    // ProofPanel
    fullPhoto: "toàn bộ ảnh",
    focusBox: "phóng khung",
    prev: "← trước",
    next: "sau →",
    nextToCheck: "mục cần kiểm tiếp",
    close: "đóng",
    fileLabel: "Tệp:",
    costCenterLabel: "Trung tâm CP:",
    pdfReceiptBadge: "HÓA ĐƠN PDF",
    openPdf: "mở pdf ↗",
    dragCornerTooltip: "Kéo góc để điều chỉnh khung hóa đơn",
    checkedBannerResolved: "✓ Đã kiểm tra — đã xử lý các cảnh báo",
    toCheckPrefix: "Cần kiểm tra:",
    merchantLabel: "Nhà cung cấp",
    merchantPlaceholder: "Không đọc được tên",
    dateLabel: "Ngày",
    categoryLabel: "Danh mục",
    taxVatInputLabel: "Mã số thuế / VAT",
    nonePlaceholder: "Không có",
    currLabel: "Tiền tệ",
    printedTotalLabel: "Tổng in trên hóa đơn",
    handwrittenTipLabel: "Tiền tip viết tay",
    finalTotalCodeSumLabel: "Tổng cuối (mã tính)",
    finalTotalInputTitle: "Tổng cuối in hoặc viết trên hóa đơn",
    printedPlaceholder: "theo bản in",
    taxLabel: "Thuế",
    itemsTimeLabel: "Số món / Giờ",
    ratePlaceholder: "Tỷ giá",
    tipWord: "tiền tip",
    totalWord: "tổng tiền",
    includeInTotals: "tính vào tổng",
    excludeFromTotals: "loại khỏi tổng",
    // WorkspaceSyncModal
    workspaceModalAria: "Đồng bộ trực tiếp Google Workspace",
    workspaceBadge: "GOOGLE WORKSPACE",
    workspaceOauthBadge: "DRIVE & GMAIL OAUTH 2.0",
    workspaceTitle: "Đồng bộ Hóa đơn Drive & Gmail",
    workspaceSubtitle:
      "Lấy ảnh hóa đơn từ thư mục Drive dùng chung hoặc email thanh toán từ Gmail trực tiếp vào hệ thống kiểm toán Shoebox.",
    closeCross: "đóng ×",
    step01: "BƯỚC 01",
    step01Title: "Tài khoản Google & Quyền truy cập",
    driveFolderTitle: "Thư mục Google Drive",
    driveFolderDesc: "Quét ảnh & PDF hóa đơn trong thư mục Drive bất kỳ.",
    gmailTitle: "Hóa đơn & Biên lai Gmail",
    gmailDesc: "Tùy chọn — lấy tệp đính kèm hóa đơn & email biên lai HTML.",
    connectedBadge: "● ĐÃ KẾT NỐI",
    authorizeNewScope: "cấp quyền mới →",
    signOut: "đăng xuất",
    signingInWithGoogle: "Đang đăng nhập Google…",
    signInWithGoogle: "Đăng nhập với Google",
    step02: "BƯỚC 02",
    step02Title: "Bộ lọc Nguồn & Gắn Trung tâm Chi phí",
    driveFolderBadge: "THƯ MỤC DRIVE",
    allAccessibleDriveFiles: "Tất cả tệp hóa đơn Drive có quyền truy cập",
    clearFolderFilter: "xóa bộ lọc thư mục",
    pasteDriveFolderLabel: "Dán URL thư mục Google Drive hoặc ID thư mục:",
    useFolderBtn: "DÙNG THƯ MỤC",
    orPickDriveFolder: "Hoặc chọn thư mục từ Google Drive của bạn:",
    searchFoldersPlaceholder: "Tìm thư mục (vd: Hóa đơn Shoebox)…",
    connectToBrowseFolders:
      "Kết nối tài khoản Google ở Bước 01 để duyệt thư mục Drive trực tiếp, hoặc dán liên kết thư mục ở trên.",
    loadingFolders: "Đang tải danh sách thư mục từ Google Drive…",
    noMatchingFolders:
      "Không tìm thấy thư mục phù hợp. Hãy dán URL thư mục Drive ở trên để dùng trực tiếp.",
    selectedBadge: "[ĐÃ CHỌN ✓]",
    selectBadge: "CHỌN",
    maxFilesToScan: "Số tệp tối đa cần quét từ thư mục:",
    filesUpper: "TỆP",
    gmailSearchQueryBadge: "TRUY VẤN TÌM KIẾM GMAIL",
    resetDefaultQuery: "khôi phục mặc định",
    includeGmailHtmlLabel:
      "Đồng thời chuyển đổi hóa đơn dạng HTML trong nội dung email (vd: Uber, Lyft, vé máy bay không kèm ảnh)",
    dateRangeBadge: "LỌC THEO NGÀY (DRIVE & GMAIL)",
    datePresetAll: "Mọi ngày",
    datePreset7d: "7 ngày qua",
    datePreset30d: "30 ngày qua",
    datePreset90d: "90 ngày qua",
    datePresetCustom: "Tùy chỉnh",
    fromDate: "Từ ngày",
    toDate: "Đến ngày",
    defaultCostCenterBadge: "TRUNG TÂM CHI PHÍ MẶC ĐỊNH",
    step03: "BƯỚC 03",
    step03Title: "Khám phá Trực tiếp & Nhập Hàng loạt",
    scanningWorkspace: "đang quét workspace…",
    scanSelectedSources: "quét các nguồn đã chọn →",
    workspaceItemSingular: "mục workspace",
    workspaceItemPlural: "mục workspace",
    selectedWord: "đã chọn",
    selectAll: "chọn tất cả",
    deselectAll: "bỏ chọn tất cả",
    noMatchingWorkspaceItems:
      "Không tìm thấy ảnh hóa đơn hay email thanh toán phù hợp cho thư mục / khoảng ngày hiện tại. Thử chọn Mọi ngày hoặc thư mục Drive khác.",
    consentGeminiFooter:
      "Khi nhập dữ liệu, bạn đồng ý gửi các hóa đơn đã chọn tới Gemini để trích xuất.",
  },
};

const CATEGORY_LABELS: Record<AppLanguage, Record<ReceiptCategory, string>> = {
  en: {
    Meals: "Meals",
    Travel: "Travel",
    Lodging: "Lodging",
    Office: "Office",
    Other: "Other",
  },
  vi: {
    Meals: "Ăn uống",
    Travel: "Di chuyển",
    Lodging: "Lưu trú",
    Office: "Văn phòng",
    Other: "Khác",
  },
};

export function getCategoryLabel(
  category: ReceiptCategory,
  lang: AppLanguage
): string {
  return CATEGORY_LABELS[lang][category] ?? category;
}

const COST_CENTER_LABELS: Record<AppLanguage, Record<string, string>> = {
  en: {
    "CC-410 Sales": "CC-410 Sales",
    "CC-205 Eng": "CC-205 Eng",
    "CC-100 Ops": "CC-100 Ops",
    "CC-300 G&A": "CC-300 G&A",
    Unassigned: "Unassigned",
  },
  vi: {
    "CC-410 Sales": "CC-410 Kinh doanh",
    "CC-205 Eng": "CC-205 Kỹ thuật",
    "CC-100 Ops": "CC-100 Vận hành",
    "CC-300 G&A": "CC-300 Hành chính",
    Unassigned: "Chưa phân bổ",
  },
};

export function getCostCenterLabel(
  costCenter: string,
  lang: AppLanguage
): string {
  return COST_CENTER_LABELS[lang][costCenter] ?? costCenter;
}

export function formatCountNoun(
  count: number,
  singular: string,
  plural: string
): string {
  return count === 1 ? singular : plural;
}

export function formatLandingStep2Reading(
  count: number,
  lang: AppLanguage
): string {
  const t = TRANSLATIONS[lang];
  if (lang === "vi") {
    return `Đang đọc ${count} ${t.photoPlural}…`;
  }
  return `Reading ${count} ${formatCountNoun(count, t.photoSingular, t.photoPlural)}…`;
}

export function formatLandingReadingProgress(
  completed: number,
  total: number,
  lang: AppLanguage
): string {
  const t = TRANSLATIONS[lang];
  if (lang === "vi") {
    return `Đang đọc ${completed} trên ${total} ${t.photoPlural}…`;
  }
  return `Reading ${completed} of ${total} ${formatCountNoun(total, t.photoSingular, t.photoPlural)}…`;
}

export function formatLandingCtaReading(
  completed: number,
  total: number,
  lang: AppLanguage
): { before: string; after: string } {
  if (lang === "vi") {
    return { before: "đang đọc", after: `trên ${total}…` };
  }
  return { before: "reading", after: `of ${total}…` };
}

export function formatLandingCtaVisualise(
  count: number,
  lang: AppLanguage
): { before: string; after: string } {
  const t = TRANSLATIONS[lang];
  if (lang === "vi") {
    return { before: "phân tích", after: t.photoPlural };
  }
  return {
    before: "visualise",
    after: formatCountNoun(count, t.photoSingular, t.photoPlural),
  };
}

export function formatRowPhotoLabel(
  rowNum: number,
  photoIndex: number,
  displayName: string | undefined,
  lang: AppLanguage
): string {
  const suffix = displayName ? ` · ${displayName}` : "";
  if (lang === "vi") {
    return `Dòng ${rowNum} · Ảnh ${photoIndex}${suffix}`;
  }
  return `Row ${rowNum} · Photo ${photoIndex}${suffix}`;
}

export function formatRowTag(rowNum: number, lang: AppLanguage): string {
  return lang === "vi" ? `Dòng ${rowNum}` : `Row ${rowNum}`;
}

export function formatConfidenceSummary(
  labelKind: "tip" | "total",
  pct: number,
  lang: AppLanguage
): string {
  const t = TRANSLATIONS[lang];
  const word = labelKind === "tip" ? t.tipWord : t.totalWord;
  if (lang === "vi") {
    return `Tính bằng mã · đọc ${word} ở mức tin cậy ${pct}%`;
  }
  return `Calculated in code · ${word} read at ${pct}% confidence`;
}

export function formatKeptInCurrency(
  currency: string,
  lang: AppLanguage
): string {
  if (lang === "vi") {
    return `giữ bằng ${currency}`;
  }
  return `kept in ${currency}`;
}

export function formatTileName(
  tile: { id: string; name: string; isForeign: boolean; isOtherGroup: boolean; currency: string },
  lang: AppLanguage
): string {
  if (lang === "en") return tile.name;
  if (tile.id === "__flagged_to_check__") return TRANSLATIONS.vi.toCheckTitle;
  if (tile.id === "main__other_merchants") return TRANSLATIONS.vi.otherMerchantsTitle;
  if (tile.id === `foreign__currency_${tile.currency.toLowerCase()}` && tile.isOtherGroup) {
    return `Hóa đơn ${tile.currency}`;
  }
  if (tile.name === "Unreadable merchant") {
    return TRANSLATIONS.vi.merchantPlaceholder;
  }
  return tile.name;
}

export function translateFlagText(text: string, lang: AppLanguage): string {
  if (lang === "en" || !text) return text;

  const exactMap: Record<string, string> = {
    "tip changes total": "tiền tip làm thay đổi tổng",
    "check: total unreadable": "kiểm tra: không đọc được tổng tiền",
    "check: merchant unreadable": "kiểm tra: không đọc được tên nhà cung cấp",
    "check: date unreadable": "kiểm tra: không đọc được ngày",
    "check: currency unreadable": "kiểm tra: không đọc được tiền tệ",
    "check: tax unreadable": "kiểm tra: không đọc được thuế",
    "check: receipt box out of bounds": "kiểm tra: khung hóa đơn vượt giới hạn",
    "check: not a receipt": "kiểm tra: không phải hóa đơn",
    "Missing tax invoice": "Thiếu hóa đơn thuế",
    "Over 75.00 without itemized tax or VAT invoice details":
      "Trên 75.00 nhưng thiếu chi tiết thuế hoặc hóa đơn VAT",
    "Cross-source duplicate": "Trùng lặp giữa các nguồn",
  };

  if (exactMap[text]) return exactMap[text];

  let m = /^possible duplicate of #(\d+)$/i.exec(text);
  if (m) return `có thể trùng với dòng #${m[1]}`;

  m = /^Cross-source duplicate of #(\d+)(.*)$/i.exec(text);
  if (m) return `Trùng giữa các nguồn với #${m[1]}${m[2]}`;

  m = /^kept in ([A-Z0-9]+)$/i.exec(text);
  if (m) return `giữ bằng ${m[1]}`;

  m = /^check: tip sum \((.+)\) ≠ final \((.+)\)$/i.exec(text);
  if (m) return `kiểm tra: tổng + tip (${m[1]}) ≠ tổng cuối (${m[2]})`;

  m = /^printed \+ tip \((.+)\) ≠ final \((.+)\)$/i.exec(text);
  if (m) return `in + tip (${m[1]}) ≠ tổng cuối (${m[2]})`;

  m = /^printed \((.+)\) ≠ final \((.+)\)$/i.exec(text);
  if (m) return `bản in (${m[1]}) ≠ tổng cuối (${m[2]})`;

  m = /^check: (merchant|date|total|tip|currency|tax) \((\d+%)\)$/i.exec(text);
  if (m) {
    const fieldMap: Record<string, string> = {
      merchant: "nhà cung cấp",
      date: "ngày",
      total: "tổng tiền",
      tip: "tiền tip",
      currency: "tiền tệ",
      tax: "thuế",
    };
    return `kiểm tra: ${fieldMap[m[1].toLowerCase()] || m[1]} (${m[2]})`;
  }

  m = /^check: photo index (\d+) out of range$/i.exec(text);
  if (m) return `kiểm tra: chỉ số ảnh ${m[1]} ngoài phạm vi`;

  return text;
}

export function formatFlagList(flags: ReceiptFlag[], lang: AppLanguage): string {
  return flags.map((f) => translateFlagText(f.note, lang)).join(" · ");
}

export function translateFailureReason(
  reason: string | null,
  lang: AppLanguage
): string | null {
  if (!reason || lang === "en") return reason;
  if (reason === "Row sum does not match category totals") {
    return "Tổng các dòng không khớp tổng theo danh mục";
  }
  if (reason === "Row sum does not match merchant totals") {
    return "Tổng các dòng không khớp tổng theo nhà cung cấp";
  }
  if (reason === "Unreadable total on 1 or more receipts") {
    return "Có hóa đơn không đọc được tổng tiền";
  }
  const m = /^(\d+) receipt box\(es\) out of bounds$/.exec(reason);
  if (m) {
    return `${m[1]} khung hóa đơn vượt ngoài phạm vi`;
  }
  return reason;
}
