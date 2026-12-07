const STORAGE_KEY = "vh_engineering_data_v1";

const EXPENSE_CATEGORIES = [
  "Materials & Parts",
  "Labor / Salaries",
  "Electricity & Utilities",
  "Transport & Fuel",
  "Equipment & Tools",
  "Other"
];

const PAYMENT_METHODS = ["Cash", "Bank Transfer", "Cheque", "Card"];
const JOB_STATUSES = ["Pending", "In Progress", "Completed"];
const DOC_STATUSES = ["Draft", "Sent", "Accepted", "Paid"];

const I18N = {
  en: {
    brandTagline: "Business & Accounts",
    appNameLabel: "App Name",
    navDashboard: "Dashboard",
    navJobs: "Jobs & Prices",
    navIncome: "Money Received",
    navExpenses: "Expenses",
    navHomeDeposit: "Home Deposit",
    navDocs: "Quotations & Invoices",
    navReport: "Monthly PDF Report",
    navSettings: "Settings & Backup",
    mobileConnectBtn: "Connect Mobile",
    offlineSaved: "Saved on this PC",
    mobileSaved: "Connected to PC Server",
    selectMonth: "Month:",
    allMonths: "All Time",
    syncBtn: "Sync",
    downloadPdf: "Download Monthly PDF",
    addJobBtn: "Add New Job",
    addIncomeBtn: "Record Money Received",
    addExpenseBtn: "Add Expense",
    addHomeBtn: "Add Home Deposit",
    addHomeCashOutBtn: "Home Cash Out",
    homeTypeAll: "All",
    homeTypeDeposit: "Home Deposit",
    homeTypeCashOut: "Cash Out",
    homeSummaryDeposit: "Home Deposit",
    homeSummaryCashOut: "Cash Out",
    homeSummaryBalance: "Home Balance",
    addQuotationBtn: "New Quotation / Invoice",
    newQuotationBtn: "New Quotation",
    newInvoiceBtn: "New Invoice",
    kpiJobsValue: "Total Jobs Value",
    kpiIncome: "Money Received",
    kpiExpenses: "Company Expenses",
    kpiHomeDeposit: "Home Deposit",
    kpiRemainingCash: "Company Cash Balance",
    cashflowOverview: "Financial Overview",
    expenseBreakdown: "Expenses by Category",
    recentActivity: "Recent Transactions",
    colDate: "Date",
    colType: "Type",
    colDescription: "Description",
    colParty: "Details",
    colAmount: "Amount",
    colJobWork: "Work Description",
    colCustomer: "Customer",
    colStatus: "Status",
    colJobPrice: "Job Price",
    colPaid: "Paid",
    colBalance: "Balance",
    colActions: "Actions",
    colMethod: "Method",
    colCategory: "Category",
    colRecipient: "Given To",
    colDocNo: "Doc No",
    colTotal: "Total",
    allStatuses: "All Statuses",
    statusPending: "Pending",
    statusInProgress: "In Progress",
    statusCompleted: "Completed",
    allCategories: "All Categories",
    allDocTypes: "All",
    docTypeQuotation: "Quotation",
    docTypeInvoice: "Invoice",
    exportCsv: "Export CSV",
    pdfHint: "Click Save / Download PDF to download your A4 monthly report directly, or click Print for paper printing.",
    savePdfBtn: "Save / Download PDF",
    printReportBtn: "Print",
    openReportsBtn: "Open Reports Folder",
    companyProfile: "Company Profile",
    companyNameLabel: "Company Name",
    companyTaglineLabel: "Tagline / Services",
    companyAddressLabel: "Address",
    companyPhoneLabel: "Phone Number",
    currencyLabel: "Currency Prefix",
    bankDetailsLabel: "Bank / Payment Details (for Invoices)",
    saveSettingsBtn: "Save Company Details",
    backupRestoreTitle: "Data Backup & Restore",
    backupDesc: "Export a backup file (.json) regularly so your records are always safe.",
    downloadBackupBtn: "Download Backup (.json)",
    restoreBackupBtn: "Restore from Backup (.json)",
    demoDataTitle: "Sample Data & Reset",
    loadDemoBtn: "Load Sample Data",
    clearAllBtn: "Clear All Data",
    customerPhone: "Phone",
    notesLabel: "Notes",
    linkToJob: "Link to Job (Optional)",
    cancelBtn: "Cancel",
    saveBtn: "Save",
    closeBtn: "Close",
    refreshBtn: "Refresh",
    searchJobs: "Search jobs or customer...",
    searchIncome: "Search payments or customer...",
    searchExpenses: "Search expenses...",
    searchHome: "Search home deposits...",
    searchDocs: "Search quotation or invoice...",
    noData: "No records found for this period.",
    mobileConnectTitle: "Connect from Mobile & Home",
    mobileConnectDesc: "Connect your phone to the same Wi-Fi network as this computer and open one of the links below in Chrome or Safari to update records from your phone.",
    mobileFirewallTip: "Note: If Windows Firewall asks for permission, allow access on Private networks. Changes made on your phone sync automatically.",
    workshopWifiSection: "1. Office / Local Wi-Fi (Local Network)",
    homeRemoteSection: "2. View from Home / Anywhere (Cloud Web Link)",
    cloudSyncTitle: "Cloud Sync (View from Home & Mobile)",
    cloudSyncDesc: "Connect a free Firebase Realtime Database URL to auto-sync live across your PC, Mobile Phone, and Home Web Browser from anywhere.",
    cloudDbUrlLabel: "Firebase Realtime Database URL",
    cloudChannelLabel: "Company Sync Key",
    cloudAuthLabel: "Auth Secret (Optional)",
    cloudWebUrlLabel: "Hosted Web App URL (GitHub Pages)",
    saveCloudBtn: "Save & Connect Cloud",
    copyHomeLinkBtn: "Copy Home / Mobile Link",
    copyViewOnlyLinkBtn: "Copy View-Only Link (Jobs & Home)",
    disconnectCloudBtn: "Disconnect",
    docValidUntil: "Valid Until / Due Date",
    docItemsTitle: "Items / Work Breakdown",
    addItemBtn: "Add Item",
    docDiscount: "Discount",
    docAdvancePaid: "Advance / Paid",
    docTermsLabel: "Terms & Notes",
    itemDescPlaceholder: "Item or work description",
    qtyPlaceholder: "Qty",
    unitPricePlaceholder: "Unit Price",
    // Report labels
    repTitle: "Monthly Financial Statement",
    repPeriod: "Period",
    repGenerated: "Generated",
    repJobsSec: "1. Jobs & Works Performed",
    repIncomeSec: "2. Money Received",
    repExpenseSec: "3. Company Expenses",
    repHomeSec: "4. Home Deposits",
    repPreparedBy: "Prepared By",
    repApprovedBy: "Approved By",
    repBusinessProfit: "Business Net Profit",
    repPendingJobs: "Pending from jobs",
    repJobsCount: "jobs",
    repReceiptsCount: "receipts",
    repExpensesCount: "expenses",
    repDepositsCount: "deposits",
    // Quotation/Invoice labels
    docQuotationHeading: "QUOTATION",
    docInvoiceHeading: "INVOICE",
    docTo: "Customer",
    docDateLabel: "Date",
    docValidLabel: "Valid Until",
    docDueLabel: "Due Date",
    docSubtotal: "Subtotal",
    docBankInfo: "Payment / Bank Details",
    docAuthSig: "Authorized Signature",
    docCustSig: "Customer Acceptance",
    // Enums
    enums: {
      "Materials & Parts": "Materials & Parts",
      "Labor / Salaries": "Labor / Salaries",
      "Electricity & Utilities": "Electricity & Utilities",
      "Transport & Fuel": "Transport & Fuel",
      "Equipment & Tools": "Equipment & Tools",
      "Other": "Other",
      "Cash": "Cash",
      "Bank Transfer": "Bank Transfer",
      "Cheque": "Cheque",
      "Card": "Card",
      "Pending": "Pending",
      "In Progress": "In Progress",
      "Completed": "Completed",
      "Draft": "Draft",
      "Sent": "Sent",
      "Accepted": "Accepted",
      "Paid": "Paid",
      "Quotation": "Quotation",
      "Invoice": "Invoice",
      "Job": "Job",
      "Received": "Received",
      "Expense": "Expense",
      "Home Deposit": "Home Deposit",
      "Home Cash Out": "Home Cash Out"
    },
    btnPay: "Pay",
    btnEdit: "Edit",
    btnDel: "Del",
    btnView: "View",
    btnToInvoice: "To Invoice",
    btnToJob: "To Job",
    allTimeLabel: "All Time",
    totalLabel: "Total",
    notLinkedOption: "General / Not linked to a job",
    mbNavHome: "Home",
    mbNavJobs: "Jobs",
    mbNavHomeCash: "Home Cash",
    mbNavMore: "More",
    mbQuickAddTitle: "Quick Add",
    mbMenuTitle: "Menu",
    mbNetCashFlow: "Company Cash Balance",
    mbCashIn: "Cash In",
    mbCashOut: "Cash Out",
    mbSeeAll: "See all",
    mbLeftToCollect: "Left to collect",
    mbActive: "active",
    todayJobsTitle: "Today's Jobs",
    todayOnlyBtn: "Today Only",
    noTodayJobs: "No jobs added for today yet.",
    btnAddShort: "Add",
    jobPaidTickLabel: "Payment Received / Paid (✓)",
    paidTickBadge: "✓ Paid",
    dateTodayBtn: "Today",
    dateYesterdayBtn: "Yesterday",
    jobItemsTitle: "Items / Parts Needed (Auto Total)",
    saveAddSameCustBtn: "Save & + Same Customer",
    invoiceSelectedBtn: "Invoice Selected",
    btnSameCustJob: "+ Job",
    btnInvoice: "Invoice",
    installAppBtn: "Install App",
    installGuideBtn: "Install Guide (SI / EN)",
    lockBtn: "Lock App",
    sendGmailBtn: "Send to Gmail",
    securityTitle: "Security & Google Login",
    googleSignInBtn: "Sign in with Google",
    googleSignOutBtn: "Sign Out",
    fbApiKeyLabel: "Firebase Web API Key (for Google Login)",
    fbAuthDomainLabel: "Firebase Auth Domain",
    useGoogleUidSyncLabel: "Private Cloud Sync per Google Account (/users/UID)",
    googleLoginReqLabel: "Require Google Sign-In to open app",
    appPinLabel: "App Lock PIN (4-8 digits, works offline)",
    enablePinLockLabel: "Enable PIN Lock on Startup",
    saveSecurityBtn: "Save Security Settings",
    gmailReportTitle: "Month-End Gmail & PDF Report",
    gmailReportDesc: "Receive your monthly totals, completed jobs count, pending balance customers list, and PDF report to your Gmail at month-end.",
    reportGmailLabel: "Your Gmail Address",
    gmailWebhookLabel: "Auto-Send Apps Script URL (Optional — sends PDF directly)",
    autoMonthEndLabel: "Notify & prepare report automatically at month-end",
    saveGmailBtn: "Save Gmail Settings",
    sendGmailNowBtn: "Send Month Summary + PDF to Gmail",
    monthEndModalTitle: "Month-End Report & Pending Balances",
    remindLaterBtn: "Later",
    installGuideTitle: "Install & Setup Guide (සිංහල / English)",
    lockSubtitleText: "Enter your PIN or sign in with Google to continue.",
    unlockBtn: "Unlock",
    mbNavCashOut: "Cash Out",
    jobDetailTitle: "Job Details",
    hideJobsOnHomeGlobalLabel: "Hide Jobs from Home View (Dashboard & View-Only)",
    jobHideHomeTickLabel: "Hide this job from Home / View-Only View",
    hiddenOnHomeTag: "Hidden on Home",
    addCashOutQuickBtn: "- Cash Out",
    autoBackupTitle: "Auto-Save Backup System",
    autoBackupLabel: "Auto-Save backup snapshots on changes (keeps last 10 in app)",
    autoBackupDownloadLabel: "Auto-download daily .json backup file (once per day)",
    saveBackupNowBtn: "Save Auto-Backup Now",
    openBackupsFolderBtn: "Open PC Backups Folder",
    noAutoBackups: "No auto-backups saved yet. Records auto-backup when you save.",
    btnRestore: "Restore"
  },
  si: {
    brandTagline: "ව්‍යාපාර සහ ගිණුම් පද්ධතිය",
    appNameLabel: "App එකේ නම",
    navDashboard: "මුල් පිටුව",
    navJobs: "කරන වැඩ සහ මිල",
    navIncome: "ලැබුණු මුදල්",
    navExpenses: "වියදම්",
    navHomeDeposit: "ගෙදරට දුන්න මුදල්",
    navDocs: "Quotation සහ Invoice",
    navReport: "මාසික PDF වාර්තාව",
    navSettings: "සැකසුම් සහ Backup",
    mobileConnectBtn: "දුරකථනය සම්බන්ධ කරන්න",
    offlineSaved: "මෙම පරිගණකයේ සුරැකේ",
    mobileSaved: "පරිගණකය සමඟ සම්බන්ධයි",
    selectMonth: "මාසය:",
    allMonths: "සියලුම මාස",
    syncBtn: "Sync කරන්න",
    downloadPdf: "මාසික PDF බාගන්න",
    addJobBtn: "නව වැඩක් එක් කරන්න",
    addIncomeBtn: "ලැබුණු මුදල් දමන්න",
    addExpenseBtn: "වියදමක් දමන්න",
    addHomeBtn: "ගෙදරට දුන්න මුදල දමන්න",
    addHomeCashOutBtn: "Home Cash Out (මුදල් ගැනීම)",
    homeTypeAll: "සියල්ල",
    homeTypeDeposit: "Home Deposit (තැන්පතු)",
    homeTypeCashOut: "Cash Out (ගත් මුදල්)",
    homeSummaryDeposit: "මුළු Deposit",
    homeSummaryCashOut: "මුළු Cash Out",
    homeSummaryBalance: "Home ශේෂය",
    addQuotationBtn: "නව Quotation / Invoice",
    newQuotationBtn: "නව Quotation",
    newInvoiceBtn: "නව Invoice",
    kpiJobsValue: "මුළු වැඩ වටිනාකම",
    kpiIncome: "ලැබුණු මුදල්",
    kpiExpenses: "ව්‍යාපාර වියදම්",
    kpiHomeDeposit: "ගෙදරට දුන්න මුදල්",
    kpiRemainingCash: "ව්‍යාපාරයේ ඉතිරි මුදල්",
    cashflowOverview: "මූල්‍ය සාරාංශය",
    expenseBreakdown: "වියදම් වර්ගීකරණය",
    recentActivity: "මෑත ගනුදෙනු",
    colDate: "දිනය",
    colType: "වර්ගය",
    colDescription: "විස්තරය",
    colParty: "තොරතුරු",
    colAmount: "මුදල",
    colJobWork: "වැඩේ විස්තරය",
    colCustomer: "පාරිභෝගිකයා",
    colStatus: "තත්ත්වය",
    colJobPrice: "වැඩේ මිල",
    colPaid: "ගෙවූ මුදල",
    colBalance: "ඉතිරි මුදල",
    colActions: "ක්‍රියා",
    colMethod: "ගෙවීම් ක්‍රමය",
    colCategory: "වර්ගය",
    colRecipient: "දුන්නේ කාටද",
    colDocNo: "අංකය",
    colTotal: "මුළු මුදල",
    allStatuses: "සියලු තත්ත්වයන්",
    statusPending: "ආරම්භ කර නැත",
    statusInProgress: "සිදු කරමින් පවතී",
    statusCompleted: "අවසන්",
    allCategories: "සියලු වර්ග",
    allDocTypes: "සියල්ල",
    docTypeQuotation: "Quotation",
    docTypeInvoice: "Invoice",
    exportCsv: "CSV බාගන්න",
    pdfHint: "මාසික A4 PDF වාර්තාව කෙලින්ම බාගැනීමට PDF බාගන්න ඔබන්න. කඩදාසියට Print කිරීමට Print ඔබන්න.",
    savePdfBtn: "PDF බාගන්න",
    printReportBtn: "Print කරන්න",
    openReportsBtn: "Reports ෆෝල්ඩරය",
    companyProfile: "ආයතනයේ විස්තර",
    companyNameLabel: "ආයතනයේ නම",
    companyTaglineLabel: "සේවාවන්",
    companyAddressLabel: "ලිපිනය",
    companyPhoneLabel: "දුරකථන අංකය",
    currencyLabel: "මුදල් ඒකකය",
    bankDetailsLabel: "බැංකු ගිණුම් විස්තර (Invoice සඳහා)",
    saveSettingsBtn: "විස්තර සුරකින්න",
    backupRestoreTitle: "දත්ත Backup සහ Restore",
    backupDesc: "ඔබේ දත්ත ආරක්ෂිතව තබා ගැනීමට නිතර Backup (.json) ගොනුවක් බාගත කර තබා ගන්න.",
    downloadBackupBtn: "Backup බාගන්න (.json)",
    restoreBackupBtn: "Backup එකකින් ලබාගන්න (.json)",
    demoDataTitle: "නියැදි දත්ත සහ Reset",
    loadDemoBtn: "නියැදි දත්ත දමන්න",
    clearAllBtn: "සියලු දත්ත මකන්න",
    customerPhone: "දුරකථන අංකය",
    notesLabel: "සටහන්",
    linkToJob: "වැඩකට සම්බන්ධ කරන්න",
    cancelBtn: "අවලංගු කරන්න",
    saveBtn: "සුරකින්න",
    closeBtn: "වසන්න",
    refreshBtn: "නැවුම් කරන්න",
    searchJobs: "වැඩ හෝ පාරිභෝගිකයා සොයන්න...",
    searchIncome: "ගෙවීම් සොයන්න...",
    searchExpenses: "වියදම් සොයන්න...",
    searchHome: "ගෙදරට දුන්න මුදල් සොයන්න...",
    searchDocs: "Quotation හෝ Invoice සොයන්න...",
    noData: "මෙම කාලසීමාව සඳහා දත්ත නොමැත.",
    mobileConnectTitle: "දුරකථනයෙන් සහ ගෙදර සිට සම්බන්ධ වන්න",
    mobileConnectDesc: "ඔබේ දුරකථනය මෙම පරිගණකය ඇති Wi-Fi ජාලයටම සම්බන්ධ කර, පහත ලින්ක් එක Chrome හෝ Safari වල open කර දුරකථනයෙන් දත්ත ඇතුළත් කරන්න.",
    mobileFirewallTip: "සටහන: Windows Firewall අවසරය ඉල්ලුවොත් Private networks සඳහා Allow කරන්න. දුරකථනයෙන් දමන දත්ත ඉබේම පරිගණකයට යාවත්කාලීන වේ.",
    workshopWifiSection: "1. කාර්යාල Wi-Fi ජාලය (Local)",
    homeRemoteSection: "2. ගෙදර සිට හෝ ඕනෑම තැනක සිට බැලීමට (Cloud Web Link)",
    cloudSyncTitle: "Cloud Sync (ගෙදර සිට බැලීමට සහ Mobile Update)",
    cloudSyncDesc: "නොමිලේ Firebase Realtime Database URL එකක් සම්බන්ධ කර ඔබේ PC එක, Mobile Phone එක සහ ගෙදර Web Browser එක අතර සජීවීව දත්ත auto-update කරගන්න.",
    cloudDbUrlLabel: "Firebase Realtime Database URL",
    cloudChannelLabel: "සමාගම් Sync අංකය (Key)",
    cloudAuthLabel: "Auth රහස් කේතය (අත්‍යවශ්‍ය නොවේ)",
    cloudWebUrlLabel: "Web App ලින්ක් එක (GitHub Pages URL)",
    saveCloudBtn: "සුරකින්න සහ සම්බන්ධ කරන්න",
    copyHomeLinkBtn: "ගෙදර / Mobile Link එක Copy කරන්න",
    copyViewOnlyLinkBtn: "බැලීමට පමණක් Link එක Copy කරන්න (View Only)",
    disconnectCloudBtn: "විසන්ධි කරන්න",
    docValidUntil: "වලංගු / ගෙවිය යුතු දිනය",
    docItemsTitle: "වැඩ සහ අයිතම විස්තර",
    addItemBtn: "අයිතමයක් එක් කරන්න",
    docDiscount: "වට්ටම",
    docAdvancePaid: "අත්තිකාරම් / ගෙවූ මුදල",
    docTermsLabel: "කොන්දේසි සහ සටහන්",
    itemDescPlaceholder: "වැඩේ හෝ අයිතමයේ විස්තරය",
    qtyPlaceholder: "ප්‍රමාණය",
    unitPricePlaceholder: "ඒකක මිල",
    // Report labels (pure Sinhala)
    repTitle: "මාසික මූල්‍ය වාර්තාව",
    repPeriod: "කාලසීමාව",
    repGenerated: "නිකුත් කළ දිනය",
    repJobsSec: "1. කරන ලද වැඩ සහ මිල ගණන්",
    repIncomeSec: "2. ලැබුණු මුදල්",
    repExpenseSec: "3. ව්‍යාපාර වියදම්",
    repHomeSec: "4. ගෙදරට දුන්න මුදල්",
    repPreparedBy: "සකස් කළේ",
    repApprovedBy: "අනුමත කළේ",
    repBusinessProfit: "ව්‍යාපාරයේ ශුද්ධ ලාභය",
    repPendingJobs: "වැඩ වලින් ලැබීමට ඇති මුදල",
    repJobsCount: "වැඩ",
    repReceiptsCount: "ගෙවීම්",
    repExpensesCount: "වියදම්",
    repDepositsCount: "තැන්පතු",
    // Quotation/Invoice labels (pure Sinhala)
    docQuotationHeading: "මිල ගණන් පත්‍රිකාව (QUOTATION)",
    docInvoiceHeading: "බිල්පත (INVOICE)",
    docTo: "පාරිභෝගිකයා",
    docDateLabel: "දිනය",
    docValidLabel: "වලංගු දිනය",
    docDueLabel: "ගෙවිය යුතු දිනය",
    docSubtotal: "උප එකතුව",
    docBankInfo: "බැංකු ගිණුම් විස්තර",
    docAuthSig: "බලයලත් අත්සන",
    docCustSig: "පාරිභෝගික අත්සන",
    enums: {
      "Materials & Parts": "අමුද්‍රව්‍ය සහ කොටස්",
      "Labor / Salaries": "සේවක වැටුප්",
      "Electricity & Utilities": "විදුලි සහ ජල බිල්පත්",
      "Transport & Fuel": "ප්‍රවාහන සහ ඉන්ධන",
      "Equipment & Tools": "උපකරණ සහ ආයුධ",
      "Other": "වෙනත්",
      "Cash": "මුදල්",
      "Bank Transfer": "බැංකු හුවමාරු",
      "Cheque": "චෙක්පත්",
      "Card": "කාඩ්පත්",
      "Pending": "ආරම්භ කර නැත",
      "In Progress": "සිදු කරමින් පවතී",
      "Completed": "අවසන්",
      "Draft": "කෙටුම්පත",
      "Sent": "යවා ඇත",
      "Accepted": "පිළිගත්තා",
      "Paid": "ගෙවා අවසන්",
      "Quotation": "Quotation",
      "Invoice": "Invoice",
      "Job": "වැඩක්",
      "Received": "ලැබුණු මුදලක්",
      "Expense": "වියදමක්",
      "Home Deposit": "ගෙදරට දුන්න මුදලක්",
      "Home Cash Out": "Home Cash Out"
    },
    btnPay: "ගෙවීම්",
    btnEdit: "වෙනස්",
    btnDel: "මකන්න",
    btnView: "බලන්න",
    btnToInvoice: "Invoice කරන්න",
    btnToJob: "වැඩක් ලෙස",
    allTimeLabel: "සියලුම කාලය",
    totalLabel: "එකතුව",
    notLinkedOption: "සාමාන්‍ය / වැඩකට සම්බන්ධ නැත",
    mbNavHome: "මුල් පිටුව",
    mbNavJobs: "වැඩ",
    mbNavHomeCash: "Home මුදල්",
    mbNavMore: "තවත්",
    mbQuickAddTitle: "ඉක්මන් ඇතුළත් කිරීම",
    mbMenuTitle: "මෙනුව",
    mbNetCashFlow: "සමාගම් මුදල් ශේෂය",
    mbCashIn: "Cash In (ලැබීම්)",
    mbCashOut: "Cash Out (පිටවීම්)",
    mbSeeAll: "සියල්ල",
    mbLeftToCollect: "අයවීමට ඇති මුදල",
    mbActive: "ක්‍රියාකාරී",
    todayJobsTitle: "අද වැඩ (Today's Jobs)",
    todayOnlyBtn: "අද වැඩ පමණක්",
    noTodayJobs: "අද දිනයට තවම වැඩ ඇතුළත් කර නැත.",
    btnAddShort: "එක් කරන්න",
    jobPaidTickLabel: "ගෙවීම් අවසන් (✓ Paid)",
    paidTickBadge: "✓ ගෙව්වා",
    dateTodayBtn: "අද",
    dateYesterdayBtn: "ඊයේ",
    jobItemsTitle: "අවශ්‍ය කොටස් / අයිතම (Auto Total)",
    saveAddSameCustBtn: "සුරැක + එම පාරිභෝගිකයාටම",
    invoiceSelectedBtn: "තෝරාගත් ඒවා Invoice කරන්න",
    btnSameCustJob: "+ වැඩක්",
    btnInvoice: "Invoice",
    installAppBtn: "App එක Install කරන්න",
    installGuideBtn: "Install උපදෙස් (සිංහල / EN)",
    lockBtn: "App Lock කරන්න",
    sendGmailBtn: "Gmail වෙත යවන්න",
    securityTitle: "ආරක්ෂාව සහ Google Login",
    googleSignInBtn: "Google වලින් Log වන්න",
    googleSignOutBtn: "Log Out වන්න",
    fbApiKeyLabel: "Firebase Web API Key (Google Login සඳහා)",
    fbAuthDomainLabel: "Firebase Auth Domain",
    useGoogleUidSyncLabel: "Google ගිණුමට වෙනම Private Cloud Sync (/users/UID)",
    googleLoginReqLabel: "App එක open කිරීමට Google Login අනිවාර්ය කරන්න",
    appPinLabel: "App Lock PIN අංකය (අංක 4-8, Offline වැඩ)",
    enablePinLockLabel: "ආරම්භයේදී PIN Lock ක්‍රියාත්මක කරන්න",
    saveSecurityBtn: "ආරක්ෂක සැකසුම් සුරකින්න",
    gmailReportTitle: "මාස අවසාන Gmail සහ PDF වාර්තාව",
    gmailReportDesc: "මාසය අවසානයේදී මුළු එකතුව, අවසන් කළ වැඩ ගණන, මුදල් දෙන්න තියෙන අයගේ විස්තර සහ PDF වාර්තාව Gmail වෙත ලබාගන්න.",
    reportGmailLabel: "ඔබේ Gmail ලිපිනය",
    gmailWebhookLabel: "Auto-Send Apps Script URL (අත්‍යවශ්‍ය නොවේ — PDF කෙලින්ම යවයි)",
    autoMonthEndLabel: "මාස අවසානයේදී ඉබේම වාර්තාව සූදානම් කර දන්වන්න",
    saveGmailBtn: "Gmail සැකසුම් සුරකින්න",
    sendGmailNowBtn: "මාසික විස්තර + PDF Gmail වෙත යවන්න",
    monthEndModalTitle: "මාස අවසාන වාර්තාව සහ අයවීමට ඇති මුදල්",
    remindLaterBtn: "පසුව",
    installGuideTitle: "Install සහ Setup උපදෙස් (සිංහල / English)",
    lockSubtitleText: "ඉදිරියට යාමට PIN අංකය හෝ Google Login භාවිතා කරන්න.",
    unlockBtn: "Unlock කරන්න",
    mbNavCashOut: "Cash Out",
    jobDetailTitle: "වැඩේ සම්පූර්ණ විස්තර",
    hideJobsOnHomeGlobalLabel: "මුළු App එකේම Jobs, Home View එකේ නොපෙන්වන්න",
    jobHideHomeTickLabel: "මෙම Job එක Home / View-Only එකේ නොපෙන්වන්න",
    hiddenOnHomeTag: "Home සැඟවී ඇත",
    addCashOutQuickBtn: "- Cash Out",
    autoBackupTitle: "Auto-Save Backup පද්ධතිය",
    autoBackupLabel: "වෙනස්කම් සුරැකීමේදී ඉබේම Auto-Backup සුරකින්න (අවසන් 10)",
    autoBackupDownloadLabel: "දිනපතා ස්වයංක්‍රීයව .json Backup ගොනුව Download කරන්න",
    saveBackupNowBtn: "දැන් Auto-Backup සුරකින්න",
    openBackupsFolderBtn: "PC Backups Folder එක අරින්න",
    noAutoBackups: "තවම Auto-Backups සුරැකී නැත.",
    btnRestore: "Restore"
  }
};

function getDefaultData() {
  return {
    settings: {
      appName: "Nexora",
      companyName: "Nexora",
      tagline: "Business & Accounts",
      address: "Sri Lanka",
      phone: "",
      currency: "Rs.",
      bankDetails: "",
      lang: "en",
      hideJobsOnHome: false,
      autoBackup: true,
      autoBackupDownload: false
    },
    jobs: [],
    income: [],
    expenses: [],
    homeDeposits: [],
    docs: []
  };
}

const CLOUD_CONFIG_KEY = "vh_cloud_config_v1";

let state = loadState();
let cloudConfig = loadCloudConfig();
let activeTab = "dashboard";
let selectedMonth = getCurrentMonthStr();
let desktopMode = false;
let lastKnownVersion = 0;
let activePreviewDocId = null;
let lanSseSource = null;
let cloudSseSource = null;
let lastLocalSaveTs = 0;
let jobTodayOnly = false;
let selectedJobIds = new Set();

function t(key) {
  const lang = state.settings.lang === "si" ? "si" : "en";
  return I18N[lang][key] ?? I18N.en[key] ?? key;
}

function tEnum(val) {
  const lang = state.settings.lang === "si" ? "si" : "en";
  return (I18N[lang].enums && I18N[lang].enums[val]) || val || "";
}

function getCurrentMonthStr() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

function getTodayStr() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function normalizeState(parsed) {
  const base = getDefaultData();
  return {
    settings: { ...base.settings, ...(parsed.settings || {}) },
    jobs: Array.isArray(parsed.jobs) ? parsed.jobs : [],
    income: Array.isArray(parsed.income) ? parsed.income : [],
    expenses: Array.isArray(parsed.expenses) ? parsed.expenses : [],
    homeDeposits: Array.isArray(parsed.homeDeposits) ? parsed.homeDeposits : [],
    docs: Array.isArray(parsed.docs) ? parsed.docs : [],
    _updatedAt: Number(parsed._updatedAt) || 0,
    _rev: Number(parsed._rev) || 0
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultData();
    return normalizeState(JSON.parse(raw));
  } catch {
    return getDefaultData();
  }
}

function cleanFirebaseDbUrl(rawUrl) {
  return String(rawUrl || "")
    .trim()
    .replace(/\.json(\?.*)?$/i, "")
    .replace(/\/+$/, "");
}

function loadCloudConfig() {
  try {
    const raw = localStorage.getItem(CLOUD_CONFIG_KEY);
    if (!raw) return { dbUrl: "", channel: "vh-engineering", auth: "", webUrl: "", viewOnly: false };
    const p = JSON.parse(raw);
    return {
      dbUrl: cleanFirebaseDbUrl(p.dbUrl),
      channel: (p.channel || "vh-engineering").replace(/[^a-zA-Z0-9_-]/g, "") || "vh-engineering",
      auth: (p.auth || "").trim(),
      webUrl: (p.webUrl || "").trim(),
      viewOnly: Boolean(p.viewOnly)
    };
  } catch {
    return { dbUrl: "", channel: "vh-engineering", auth: "", webUrl: "", viewOnly: false };
  }
}

function isViewOnly() {
  return Boolean(cloudConfig && cloudConfig.viewOnly);
}

function applyViewOnlyMode() {
  const vo = isViewOnly();
  const hideAllJobs = Boolean(state.settings && state.settings.hideJobsOnHome);
  document.body.classList.toggle("view-only-mode", vo);
  document.body.classList.toggle("view-hide-jobs", vo && hideAllJobs);
  const syncNote = document.getElementById("syncStatusNote");
  if (vo && syncNote) {
    syncNote.textContent = "View-Only Live";
  }
  if (vo) {
    if (hideAllJobs && activeTab !== "home") {
      switchTab("home");
    } else if (!hideAllJobs && activeTab !== "jobs" && activeTab !== "home") {
      switchTab("jobs");
    }
  }
}

function saveCloudConfig(cfg) {
  cloudConfig = {
    dbUrl: cleanFirebaseDbUrl(cfg.dbUrl),
    channel: (cfg.channel || "vh-engineering").trim().replace(/[^a-zA-Z0-9_-]/g, "") || "vh-engineering",
    auth: (cfg.auth || "").trim(),
    webUrl: (cfg.webUrl || "").trim(),
    viewOnly: Boolean(cfg.viewOnly)
  };
  localStorage.setItem(CLOUD_CONFIG_KEY, JSON.stringify(cloudConfig));
  applyViewOnlyMode();
  updateLiveBadge();
}

function parseCloudHashFromUrl() {
  try {
    const hash = location.hash || "";
    let prefix = "";
    let forceViewOnly = false;
    if (hash.startsWith("#cloud=")) {
      prefix = "#cloud=";
    } else if (hash.startsWith("#view=")) {
      prefix = "#view=";
      forceViewOnly = true;
    }
    if (!prefix) return;
    const encoded = hash.slice(prefix.length);
    const jsonStr = decodeURIComponent(escape(atob(encoded)));
    const parsed = JSON.parse(jsonStr);
    if (parsed && parsed.dbUrl) {
      saveCloudConfig({
        ...parsed,
        viewOnly: forceViewOnly || Boolean(parsed.viewOnly)
      });
      history.replaceState(null, "", location.pathname + location.search);
      showToast(forceViewOnly ? "View-only mode connected!" : "Cloud sync configured!");
    }
  } catch {}
}

function getCloudEndpoint() {
  if (!cloudConfig || !cloudConfig.dbUrl) return "";
  if (securityConfig && securityConfig.useGoogleUidSync && googleUser && googleUser.uid && !isViewOnly()) {
    const base = `${cloudConfig.dbUrl}/users/${googleUser.uid}/nexora.json`;
    return googleIdToken ? `${base}?auth=${encodeURIComponent(googleIdToken)}` : base;
  }
  const base = `${cloudConfig.dbUrl}/vh_sync/${cloudConfig.channel}.json`;
  const token = googleIdToken || cloudConfig.auth;
  return token ? `${base}?auth=${encodeURIComponent(token)}` : base;
}

const SECURITY_CONFIG_KEY = "vh_security_v1";
const GMAIL_CONFIG_KEY = "vh_gmail_v1";

let securityConfig = loadSecurityConfig();
let gmailConfig = loadGmailConfig();
let googleUser = null;
let googleIdToken = "";
let firebaseAppInitialized = false;
let deferredInstallPrompt = null;
let appLocked = false;
let monthEndTargetMonth = "";

function simpleHashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return "h_" + (h >>> 0).toString(16);
}

function loadSecurityConfig() {
  try {
    const raw = localStorage.getItem(SECURITY_CONFIG_KEY);
    if (!raw) return { apiKey: "", authDomain: "", useGoogleUidSync: false, googleLoginRequired: false, pinEnabled: false, pinHash: "" };
    const p = JSON.parse(raw);
    return {
      apiKey: (p.apiKey || "").trim(),
      authDomain: (p.authDomain || "").trim(),
      useGoogleUidSync: Boolean(p.useGoogleUidSync),
      googleLoginRequired: Boolean(p.googleLoginRequired),
      pinEnabled: Boolean(p.pinEnabled),
      pinHash: p.pinHash || ""
    };
  } catch {
    return { apiKey: "", authDomain: "", useGoogleUidSync: false, googleLoginRequired: false, pinEnabled: false, pinHash: "" };
  }
}

function saveSecurityConfig(cfg) {
  securityConfig = { ...securityConfig, ...cfg };
  localStorage.setItem(SECURITY_CONFIG_KEY, JSON.stringify(securityConfig));
}

function loadGmailConfig() {
  try {
    const raw = localStorage.getItem(GMAIL_CONFIG_KEY);
    if (!raw) return { email: "", webhookUrl: "", autoPrompt: true, lastSentMonth: "" };
    const p = JSON.parse(raw);
    return {
      email: (p.email || "").trim(),
      webhookUrl: (p.webhookUrl || "").trim(),
      autoPrompt: p.autoPrompt !== false,
      lastSentMonth: p.lastSentMonth || ""
    };
  } catch {
    return { email: "", webhookUrl: "", autoPrompt: true, lastSentMonth: "" };
  }
}

function saveGmailConfig(cfg) {
  gmailConfig = { ...gmailConfig, ...cfg };
  localStorage.setItem(GMAIL_CONFIG_KEY, JSON.stringify(gmailConfig));
}

function initFirebaseGoogleAuth() {
  if (typeof firebase === "undefined" || !securityConfig.apiKey || !securityConfig.authDomain) {
    renderGoogleAuthStatus();
    return;
  }
  try {
    if (!firebaseAppInitialized) {
      if (!firebase.apps.length) {
        firebase.initializeApp({
          apiKey: securityConfig.apiKey,
          authDomain: securityConfig.authDomain,
          databaseURL: cloudConfig.dbUrl || undefined
        });
      }
      firebaseAppInitialized = true;
      firebase.auth().onAuthStateChanged(async (user) => {
        googleUser = user || null;
        googleIdToken = user ? await user.getIdToken().catch(() => "") : "";
        if (user && user.email && !gmailConfig.email) {
          saveGmailConfig({ email: user.email });
          renderSettingsForm();
        }
        renderGoogleAuthStatus();
        evaluateSecurityLock();
        if (user && cloudConfig && cloudConfig.dbUrl) {
          pullFromCloud(false);
          connectCloudSse();
        }
      });
    }
  } catch {
    renderGoogleAuthStatus();
  }
}

function renderGoogleAuthStatus() {
  const box = document.getElementById("googleAccountStatusBox");
  const inBtn = document.getElementById("googleSignInBtn");
  const outBtn = document.getElementById("googleSignOutBtn");
  if (!box) return;
  if (googleUser) {
    box.innerHTML = `<strong>Signed in:</strong> ${escapeHtml(googleUser.displayName || "")} (${escapeHtml(googleUser.email || "")})`;
    if (inBtn) inBtn.hidden = true;
    if (outBtn) outBtn.hidden = false;
  } else if (securityConfig.apiKey && securityConfig.authDomain) {
    box.innerHTML = `<span class="text-muted">Google Login ready. Click <strong>Sign in with Google</strong>.</span>`;
    if (inBtn) inBtn.hidden = false;
    if (outBtn) outBtn.hidden = true;
  } else {
    box.innerHTML = `<span class="text-muted">To enable Google Sign-In, paste your Firebase Web API Key &amp; Auth Domain below (PIN Lock works offline without Firebase).</span>`;
    if (inBtn) inBtn.hidden = false;
    if (outBtn) outBtn.hidden = true;
  }
}

async function signInWithGoogle() {
  if (!securityConfig.apiKey || !securityConfig.authDomain) {
    showToast("Enter Firebase Web API Key & Auth Domain in Settings first.");
    return;
  }
  initFirebaseGoogleAuth();
  if (typeof firebase === "undefined") {
    showToast("Internet connection required for Google Sign-In.");
    return;
  }
  try {
    const provider = new firebase.auth.GoogleAuthProvider();
    await firebase.auth().signInWithPopup(provider);
    showToast("Signed in with Google!");
  } catch (err) {
    try {
      const provider = new firebase.auth.GoogleAuthProvider();
      await firebase.auth().signInWithRedirect(provider);
    } catch {
      const msgEl = document.getElementById("lockErrorMsg");
      if (msgEl) {
        msgEl.textContent = (err && err.message) || "Google Sign-In failed.";
        msgEl.hidden = false;
      }
      showToast("Google Sign-In failed.");
    }
  }
}

async function signOutGoogle() {
  if (typeof firebase !== "undefined" && firebase.apps && firebase.apps.length) {
    try { await firebase.auth().signOut(); } catch {}
  }
  googleUser = null;
  googleIdToken = "";
  renderGoogleAuthStatus();
  evaluateSecurityLock();
  showToast("Signed out.");
}

function evaluateSecurityLock(forceLock = false) {
  const overlay = document.getElementById("securityLockOverlay");
  if (!overlay) return;
  if (isViewOnly()) {
    overlay.hidden = true;
    appLocked = false;
    return;
  }
  const needsPin = Boolean(securityConfig.pinEnabled && securityConfig.pinHash);
  const needsGoogle = Boolean(securityConfig.googleLoginRequired && securityConfig.apiKey && securityConfig.authDomain && !googleUser);
  if (forceLock && (needsPin || (securityConfig.apiKey && securityConfig.authDomain))) {
    appLocked = true;
  } else if (needsPin || needsGoogle) {
    appLocked = true;
  }

  if (!appLocked || (!needsPin && !needsGoogle && !forceLock)) {
    overlay.hidden = true;
    return;
  }

  document.getElementById("lockCompanyTitle").textContent = state.settings.companyName || "Nexora";
  document.getElementById("lockPinSection").hidden = !needsPin;
  document.getElementById("lockGoogleSection").hidden = !(securityConfig.apiKey && securityConfig.authDomain && !googleUser);
  document.getElementById("lockErrorMsg").hidden = true;
  overlay.hidden = false;
}

function unlockWithPin() {
  const inp = document.getElementById("unlockPinInput");
  const err = document.getElementById("lockErrorMsg");
  const entered = (inp && inp.value) || "";
  if (simpleHashStr(entered) === securityConfig.pinHash) {
    if (securityConfig.googleLoginRequired && securityConfig.apiKey && securityConfig.authDomain && !googleUser) {
      if (err) {
        err.textContent = "PIN verified — please also Sign in with Google.";
        err.hidden = false;
      }
      return;
    }
    appLocked = false;
    if (inp) inp.value = "";
    document.getElementById("securityLockOverlay").hidden = true;
    if (err) err.hidden = true;
  } else if (err) {
    err.textContent = "Incorrect PIN.";
    err.hidden = false;
  }
}

function lockAppNow() {
  if (isViewOnly()) return;
  const hasPin = Boolean(securityConfig.pinEnabled && securityConfig.pinHash);
  const hasGoogle = Boolean(securityConfig.apiKey && securityConfig.authDomain);
  if (!hasPin && !hasGoogle) {
    switchTab("settings");
    showToast("Set a PIN or Google Login in Settings first.");
    return;
  }
  evaluateSecurityLock(true);
}

function updateLiveBadge() {
  const badge = document.getElementById("liveSyncBadge");
  if (!badge) return;
  if (isViewOnly()) {
    badge.className = "live-badge live-view";
    badge.textContent = "● View Only";
  } else if (cloudConfig && cloudConfig.dbUrl) {
    badge.className = "live-badge live-cloud";
    badge.textContent = "● Cloud Live";
  } else if (desktopMode) {
    badge.className = "live-badge live-on";
    badge.textContent = "● Wi-Fi Live";
  } else {
    badge.className = "live-badge live-off";
    badge.textContent = "● Local";
  }
}

async function getFreshCloudEndpoint() {
  if (googleUser && typeof firebase !== "undefined" && firebase.apps && firebase.apps.length && firebase.auth().currentUser) {
    try {
      googleIdToken = await firebase.auth().currentUser.getIdToken();
    } catch {}
  }
  return getCloudEndpoint();
}

function hasAnyRecords(obj) {
  if (!obj || typeof obj !== "object") return false;
  return Boolean(
    (Array.isArray(obj.jobs) && obj.jobs.length) ||
    (Array.isArray(obj.income) && obj.income.length) ||
    (Array.isArray(obj.expenses) && obj.expenses.length) ||
    (Array.isArray(obj.homeDeposits) && obj.homeDeposits.length) ||
    (Array.isArray(obj.docs) && obj.docs.length)
  );
}

function isStateNewer(candidate, current) {
  if (!candidate || typeof candidate !== "object") return false;
  if (!current || typeof current !== "object") return true;
  const cRev = Number(candidate._rev) || 0;
  const lRev = Number(current._rev) || 0;
  const cTs = Number(candidate._updatedAt) || 0;
  const lTs = Number(current._updatedAt) || 0;
  if (cRev > 0 && lRev > 0) {
    if (cRev !== lRev) return cRev > lRev;
    return cTs > lTs;
  }
  if (cTs !== lTs) return cTs > lTs;
  return !hasAnyRecords(current) && hasAnyRecords(candidate);
}

let lastCloudErrToastTs = 0;
function notifyCloudHttpError(status, manual = false) {
  const now = Date.now();
  if (manual || now - lastCloudErrToastTs > 15000) {
    lastCloudErrToastTs = now;
    showToast(`Cloud sync error (HTTP ${status})`);
  }
}

function saveState(skipCloud = false) {
  if (isViewOnly()) return;
  lastLocalSaveTs = Date.now();
  state._rev = (Number(state._rev) || 0) + 1;
  state._updatedAt = Math.max(lastLocalSaveTs, (Number(state._updatedAt) || 0) + 1);
  const json = JSON.stringify(state);
  localStorage.setItem(STORAGE_KEY, json);
  if (desktopMode) {
    fetch("/api/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: json
    })
      .then((r) => r.json())
      .then((res) => {
        if (res && res.version) lastKnownVersion = res.version;
      })
      .catch(() => {});
  }
  if (!skipCloud && cloudConfig && cloudConfig.dbUrl) {
    pushToCloud(json, false);
  }
  saveAutoBackupSnapshot(false, "Auto");
}

async function pushToCloud(jsonOverride = null, manual = false) {
  if (isViewOnly()) return false;
  const url = await getFreshCloudEndpoint();
  if (!url) return false;
  try {
    const body = jsonOverride || JSON.stringify(state);
    const res = await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body
    });
    if (!res.ok) {
      notifyCloudHttpError(res.status, manual);
      return false;
    }
    return true;
  } catch {
    if (manual) showToast("Cloud upload failed!");
    return false;
  }
}

async function applyRemoteData(remoteObj) {
  if (!remoteObj || typeof remoteObj !== "object") return;
  const remoteTs = Number(remoteObj._updatedAt) || 0;
  const remoteRev = Number(remoteObj._rev) || 0;
  if (!isViewOnly() && remoteTs === (Number(state._updatedAt) || 0) && remoteRev === (Number(state._rev) || 0)) return;
  state = normalizeState(remoteObj);
  state._updatedAt = remoteTs || Date.now();
  state._rev = remoteRev || (Number(state._rev) || 0);
  const json = JSON.stringify(state);
  if (!isViewOnly()) {
    localStorage.setItem(STORAGE_KEY, json);
    if (desktopMode) {
      try {
        const res = await fetch("/api/data", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: json
        });
        if (res.ok) {
          const saved = await res.json();
          if (saved && saved.version) lastKnownVersion = saved.version;
        }
      } catch {}
    }
  }
  applyLanguage();
  applyViewOnlyMode();
  renderAll();
}

async function pullFromCloud(manual = false) {
  const url = await getFreshCloudEndpoint();
  if (!url) return false;
  const pullStartedAt = Date.now();
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) {
      notifyCloudHttpError(res.status, manual);
      return false;
    }
    const data = await res.json();
    if (!isViewOnly() && lastLocalSaveTs > pullStartedAt) {
      return true;
    }
    if (data && typeof data === "object" && !data.empty) {
      const dataHasRecs = hasAnyRecords(data);
      const localHasRecs = hasAnyRecords(state);
      if (isViewOnly()) {
        if (Number(data._updatedAt) !== (Number(state._updatedAt) || 0) || Number(data._rev) !== (Number(state._rev) || 0) || (!localHasRecs && dataHasRecs)) {
          await applyRemoteData(data);
        }
        if (manual) showToast("Cloud synced!");
      } else if (isStateNewer(data, state) || (!localHasRecs && !state._updatedAt && dataHasRecs)) {
        await applyRemoteData(data);
        if (manual) showToast("Cloud synced!");
      } else if (isStateNewer(state, data) || (localHasRecs && !dataHasRecs)) {
        const pushed = await pushToCloud(null, manual);
        if (manual && pushed) showToast("Uploaded to Cloud!");
        return pushed;
      } else if (manual) {
        showToast("Cloud up to date!");
      }
    } else if (!isViewOnly() && hasAnyRecords(state)) {
      const pushed = await pushToCloud(null, manual);
      if (manual && pushed) showToast("Uploaded to Cloud!");
      return pushed;
    }
    return true;
  } catch {
    if (manual) showToast("Cloud connection failed!");
    return false;
  }
}

let cloudSseReconnectTimer = null;
function connectCloudSse() {
  if (cloudSseReconnectTimer) {
    clearTimeout(cloudSseReconnectTimer);
    cloudSseReconnectTimer = null;
  }
  if (cloudSseSource) {
    try { cloudSseSource.close(); } catch {}
    cloudSseSource = null;
  }
  const url = getCloudEndpoint();
  if (!url || typeof EventSource === "undefined") return;
  try {
    cloudSseSource = new EventSource(url);
    const onCloudEvent = (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        if (!msg) return;
        if (msg.path === "/" && msg.data && typeof msg.data === "object") {
          if (isViewOnly() || isStateNewer(msg.data, state)) {
            applyRemoteData(msg.data);
          }
        } else {
          pullFromCloud(false);
        }
      } catch {
        pullFromCloud(false);
      }
    };
    cloudSseSource.addEventListener("put", onCloudEvent);
    cloudSseSource.addEventListener("patch", () => pullFromCloud(false));
    cloudSseSource.onerror = () => {
      try { cloudSseSource.close(); } catch {}
      cloudSseSource = null;
      if (cloudConfig && cloudConfig.dbUrl && !cloudSseReconnectTimer) {
        cloudSseReconnectTimer = setTimeout(() => {
          cloudSseReconnectTimer = null;
          connectCloudSse();
        }, 5000);
      }
    };
  } catch {}
}

function connectLanSse() {
  if (!desktopMode || typeof EventSource === "undefined" || lanSseSource) return;
  try {
    lanSseSource = new EventSource("/api/events");
    lanSseSource.addEventListener("update", () => {
      const anyModalOpen = Array.from(document.querySelectorAll(".modal-backdrop")).some((m) => !m.hidden);
      if (!anyModalOpen) {
        syncFromServer(false);
      }
    });
  } catch {}
}

async function syncFromServer(manual = false) {
  if (location.protocol.startsWith("http")) {
    try {
      const h = await fetch("/api/health", { cache: "no-store" });
      if (h.ok) {
        const info = await h.json();
        if (info && info.mode === "desktop") {
          desktopMode = true;
          const openBtn = document.getElementById("openReportsFolderBtn");
          if (openBtn) openBtn.hidden = false;
          const openBakBtn = document.getElementById("openBackupsFolderBtn");
          if (openBakBtn) openBakBtn.hidden = false;

          const isLocalHost = location.hostname === "127.0.0.1" || location.hostname === "localhost";
          const syncNote = document.getElementById("syncStatusNote");
          if (syncNote) {
            syncNote.textContent = isLocalHost ? t("offlineSaved") : t("mobileSaved");
          }
          updateLiveBadge();
          connectLanSse();

          if (manual || (info.version && info.version !== lastKnownVersion)) {
            const res = await fetch("/api/data", { cache: "no-store" });
            if (res.ok) {
              const diskData = await res.json();
              if (diskData && !diskData.empty) {
                const diskNorm = normalizeState(diskData);
                if (isStateNewer(diskNorm, state) || (!hasAnyRecords(state) && !state._updatedAt && !state._rev && hasAnyRecords(diskNorm))) {
                  state = diskNorm;
                  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
                  applyLanguage();
                  applyViewOnlyMode();
                  renderAll();
                  if (cloudConfig && cloudConfig.dbUrl && !manual) {
                    await pullFromCloud(false);
                  }
                } else if (isStateNewer(state, diskNorm)) {
                  await fetch("/api/data", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(state)
                  }).catch(() => {});
                }
                lastKnownVersion = info.version || Date.now();
              } else if (hasAnyRecords(state)) {
                saveState();
              } else {
                lastKnownVersion = info.version || 0;
              }
            }
          }
        }
      }
    } catch {
      updateLiveBadge();
    }
  } else {
    updateLiveBadge();
  }

  if (cloudConfig && cloudConfig.dbUrl && (manual || !desktopMode)) {
    await pullFromCloud(manual);
  } else if (desktopMode && cloudConfig && cloudConfig.dbUrl && manual) {
    showToast("Synced!");
  } else if (desktopMode && manual && !(cloudConfig && cloudConfig.dbUrl)) {
    showToast("Synced!");
  }
}

function uid(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatMoney(amount) {
  const num = Number(amount) || 0;
  const prefix = state.settings.currency || "Rs.";
  return `${prefix} ${num.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

function formatMonthLabel(monthStr) {
  if (monthStr === "all") return t("allTimeLabel");
  const [y, m] = monthStr.split("-");
  const date = new Date(Number(y), Number(m) - 1, 1);
  return date.toLocaleDateString(state.settings.lang === "si" ? "si-LK" : "en-US", {
    year: "numeric",
    month: "long"
  });
}

function matchesMonth(dateStr) {
  if (selectedMonth === "all") return true;
  return typeof dateStr === "string" && dateStr.startsWith(selectedMonth);
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    el.hidden = true;
  }, 2600);
}

// Populate localized <select> options cleanly in one language
function populateLocalizedSelects() {
  const methodHtml = PAYMENT_METHODS.map((m) => `<option value="${m}">${escapeHtml(tEnum(m))}</option>`).join("");
  ["incomeMethod", "expenseMethod", "homeMethod", "jobPaidMethod"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prev = el.value;
    el.innerHTML = methodHtml;
    if (prev) el.value = prev;
  });

  const catHtml = EXPENSE_CATEGORIES.map((c) => `<option value="${c}">${escapeHtml(tEnum(c))}</option>`).join("");
  const expCat = document.getElementById("expenseCategory");
  if (expCat) {
    const prev = expCat.value;
    expCat.innerHTML = catHtml;
    if (prev) expCat.value = prev;
  }

  const expCatFilter = document.getElementById("expenseCatFilter");
  if (expCatFilter) {
    const prev = expCatFilter.value || "all";
    expCatFilter.innerHTML = `<option value="all">${escapeHtml(t("allCategories"))}</option>` + catHtml;
    expCatFilter.value = prev;
  }

  const docStatusEl = document.getElementById("docStatus");
  if (docStatusEl) {
    const prev = docStatusEl.value;
    docStatusEl.innerHTML = DOC_STATUSES.map((s) => `<option value="${s}">${escapeHtml(tEnum(s))}</option>`).join("");
    if (prev) docStatusEl.value = prev;
  }
}

function applyLanguage() {
  const lang = state.settings.lang === "si" ? "si" : "en";
  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) el.placeholder = dict[key];
  });
  document.getElementById("langEnBtn").classList.toggle("active", lang === "en");
  document.getElementById("langSiBtn").classList.toggle("active", lang === "si");

  populateLocalizedSelects();

  const activeNav = document.querySelector(".nav-item.active span[data-i18n]");
  if (activeNav) {
    document.getElementById("pageTitle").textContent = activeNav.textContent;
  }
}

function openMobileHomeDepositView() {
  const tf = document.getElementById("homeTypeFilter");
  if (tf) tf.value = "all";
  switchTab("home");
}

function openMobileCashOutView() {
  const tf = document.getElementById("homeTypeFilter");
  if (tf) tf.value = "cashout";
  switchTab("home");
}

function switchTab(tabName) {
  const hideAllJobs = Boolean(state.settings && state.settings.hideJobsOnHome);
  if (isViewOnly()) {
    if (hideAllJobs) tabName = "home";
    else if (tabName !== "jobs" && tabName !== "home") tabName = "jobs";
  }
  activeTab = tabName;
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  const homeTypeVal = (document.getElementById("homeTypeFilter") || {}).value || "all";
  document.querySelectorAll(".mb-nav-item[data-tab]").forEach((btn) => {
    if (tabName === "home") {
      const isCashOutView = homeTypeVal === "cashout";
      btn.classList.toggle("active", btn.dataset.tab === (isCashOutView ? "cashout" : "home"));
    } else {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    }
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });
  const activeNav = document.querySelector(`.nav-item[data-tab="${tabName}"] span`);
  if (activeNav) {
    document.getElementById("pageTitle").textContent = activeNav.textContent;
  }
  renderAll();
}

function getHomeTotals(list) {
  let depositTotal = 0;
  let cashOutTotal = 0;
  (list || []).forEach((h) => {
    const amt = Number(h.amount) || 0;
    if (h.entryType === "cashout") cashOutTotal += amt;
    else depositTotal += amt;
  });
  return {
    depositTotal,
    cashOutTotal,
    balance: depositTotal - cashOutTotal
  };
}

function toggleTodayJobsFilter() {
  jobTodayOnly = !jobTodayOnly;
  const btn = document.getElementById("jobTodayOnlyBtn");
  if (btn) btn.classList.toggle("active-filter", jobTodayOnly);
  renderJobsTable();
}

function toggleJobStatus(jobId) {
  if (isViewOnly()) return;
  const job = state.jobs.find((j) => j.id === jobId);
  if (!job) return;
  const nextStatus = job.status === "Completed" ? "Pending" : "Completed";
  state.jobs = state.jobs.map((j) => (j.id === jobId ? { ...j, status: nextStatus } : j));
  saveState();
  renderAll();
  showToast(tEnum(nextStatus));
}

function renderJobStatusControl(job, viewOnly) {
  const statusBadge =
    job.status === "Completed" ? "badge-completed" : job.status === "In Progress" ? "badge-progress" : "badge-pending";
  const label = escapeHtml(tEnum(job.status));
  if (viewOnly) {
    return `<span class="badge ${statusBadge}">${label}</span>`;
  }
  return `<button type="button" class="badge badge-btn ${statusBadge}" onclick="event.stopPropagation(); toggleJobStatus('${job.id}');" title="Click to toggle Completed">${label}</button>`;
}

function isJobHiddenFromHome(job) {
  return Boolean((state.settings && state.settings.hideJobsOnHome) || (job && job.hideFromHome));
}

function renderTodayJobs() {
  const cardEl = document.getElementById("todayJobsCard");
  const listEl = document.getElementById("todayJobsList");
  const dateEl = document.getElementById("todayJobsDateBadge");
  const countEl = document.getElementById("todayJobsCountBadge");
  if (!listEl) return;

  if (state.settings && state.settings.hideJobsOnHome) {
    if (cardEl) cardEl.hidden = true;
    return;
  }
  if (cardEl) cardEl.hidden = false;

  const today = getTodayStr();
  if (dateEl) dateEl.textContent = today;

  const todayJobs = state.jobs.filter((j) => j.date === today && !j.hideFromHome);
  if (countEl) countEl.textContent = `${todayJobs.length} ${t("repJobsCount")}`;

  if (todayJobs.length === 0) {
    listEl.innerHTML = `<div class="today-empty">${escapeHtml(t("noTodayJobs"))}</div>`;
    return;
  }

  const viewOnly = isViewOnly();
  listEl.innerHTML = todayJobs
    .map((j) => {
      const price = Number(j.price) || 0;
      const paid = getJobPaidTotal(j.id);
      const balance = Math.max(0, price - paid);
      const isPaid = price > 0 && balance === 0;

      return `
        <div class="today-job-row clickable-card" onclick="openJobDetailModal('${j.id}')">
          <div class="today-job-main">
            <div class="today-job-title-line">
              <strong>${escapeHtml(j.title)}</strong>
              ${renderJobStatusControl(j, viewOnly)}
              ${isPaid ? `<span class="badge badge-paid-tick">${escapeHtml(t("paidTickBadge"))}</span>` : ""}
            </div>
            <div class="today-job-meta">
              <span>${escapeHtml(j.customer || "-")}</span>
              ${j.phone ? `<span>· ${escapeHtml(j.phone)}</span>` : ""}
              ${j.notes ? `<span>· ${escapeHtml(j.notes)}</span>` : ""}
            </div>
          </div>
          <div class="today-job-right">
            <div class="today-job-price">${formatMoney(price)}</div>
            <div class="today-job-bal ${balance > 0 ? "text-negative" : "text-positive"}">
              ${escapeHtml(t("colBalance"))}: ${formatMoney(balance)}
            </div>
            ${viewOnly ? "" : `
            <div class="today-job-actions">
              <button type="button" class="btn btn-sm btn-success" onclick="event.stopPropagation(); openIncomeModalForJob('${j.id}');">+ ${escapeHtml(t("btnPay"))}</button>
              <button type="button" class="btn btn-sm btn-ghost" onclick="event.stopPropagation(); openJobModal('${j.id}');">${escapeHtml(t("btnEdit"))}</button>
            </div>`}
          </div>
        </div>
      `;
    })
    .join("");
}

function getJobPaidTotal(jobId) {
  return state.income
    .filter((inc) => inc.jobId === jobId)
    .reduce((sum, inc) => sum + (Number(inc.amount) || 0), 0);
}

function renderAll() {
  renderBrand();
  renderDashboard();
  renderJobsTable();
  renderIncomeTable();
  renderExpensesTable();
  renderHomeTable();
  renderDocsTable();
  if (activePreviewDocId) renderDocPreview(activePreviewDocId);
  renderReport();
  renderSettingsForm();
}

function renderBrand() {
  const companyName = state.settings.companyName || "Nexora";
  const appName = state.settings.appName || "Nexora";
  document.title = companyName === appName ? appName : `${companyName} — ${appName}`;
  document.getElementById("sidebarCompanyName").textContent = companyName;
  const mbTitle = document.getElementById("mobileCompanyTitle");
  if (mbTitle) mbTitle.textContent = companyName;
  const mbSub = document.getElementById("mobileCompanySub");
  if (mbSub) mbSub.textContent = appName;
  document.getElementById("allMonthsBtn").classList.toggle("active-filter", selectedMonth === "all");
}

function renderDashboard() {
  const jobs = state.jobs.filter((j) => matchesMonth(j.date));
  const income = state.income.filter((i) => matchesMonth(i.date));
  const expenses = state.expenses.filter((e) => matchesMonth(e.date));
  const homeDeposits = state.homeDeposits.filter((h) => matchesMonth(h.date));

  const jobsTotal = jobs.reduce((s, j) => s + (Number(j.price) || 0), 0);
  const incomeTotal = income.reduce((s, i) => s + (Number(i.amount) || 0), 0);
  const expenseTotal = expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);
  const homeTotals = getHomeTotals(homeDeposits);
  const homeTotal = homeTotals.depositTotal;

  const businessProfit = incomeTotal - expenseTotal;
  const remainingCash = businessProfit - homeTotal;

  document.getElementById("kpiJobsValue").textContent = formatMoney(jobsTotal);
  document.getElementById("kpiJobsCount").textContent = `${jobs.length} ${t("repJobsCount")}`;

  document.getElementById("kpiIncomeValue").textContent = formatMoney(incomeTotal);
  document.getElementById("kpiIncomeCount").textContent = `${income.length} ${t("repReceiptsCount")}`;

  document.getElementById("kpiExpenseValue").textContent = formatMoney(expenseTotal);
  document.getElementById("kpiExpenseCount").textContent = `${expenses.length} ${t("repExpensesCount")}`;

  document.getElementById("kpiHomeValue").textContent = formatMoney(homeTotals.balance);
  document.getElementById("kpiHomeCount").textContent = homeTotals.cashOutTotal > 0
    ? `${homeDeposits.length} · Out: ${formatMoney(homeTotals.cashOutTotal)}`
    : `${homeDeposits.length} ${t("repDepositsCount")}`;

  const netEl = document.getElementById("kpiNetValue");
  netEl.textContent = formatMoney(remainingCash);
  netEl.style.color = remainingCash >= 0 ? "var(--success)" : "var(--danger)";
  document.getElementById("kpiNetProfitSub").textContent = `${t("repBusinessProfit")}: ${formatMoney(businessProfit)}`;
  renderTodayJobs();

  const mbDashEl = document.getElementById("mobileDashboardCards");
  if (mbDashEl) {
    const jobsCollectBalance = jobs.reduce((s, j) => s + Math.max(0, (Number(j.price) || 0) - getJobPaidTotal(j.id)), 0);
    const activeJobsCount = jobs.filter((j) => j.status !== "Completed").length;
    const totalOutflow = expenseTotal + homeTotal;
    const periodText = formatMonthLabel(selectedMonth);
    mbDashEl.innerHTML = `
      <div class="mb-hero-card clickable-card" onclick="switchTab('report')">
        <div class="mb-card-top">
          <span class="mb-muted">${escapeHtml(t("mbNetCashFlow"))}</span>
          <span class="mb-pill ${remainingCash >= 0 ? "mb-pill-green" : "mb-pill-red"}">${remainingCash >= 0 ? "↗" : "↘"} ${escapeHtml(periodText)}</span>
        </div>
        <div class="mb-hero-val">${formatMoney(remainingCash)}</div>
        <div class="mb-hero-sub">${escapeHtml(periodText)}</div>
        <div class="mb-card-divider"></div>
        <div class="mb-card-foot">
          <span class="mb-muted">${escapeHtml(t("repBusinessProfit"))}</span>
          <strong class="${businessProfit >= 0 ? "mb-text-green" : "mb-text-red"}">${formatMoney(businessProfit)}</strong>
        </div>
      </div>

      <div class="mb-pair-grid">
        <div class="mb-mini-card" onclick="switchTab('income')">
          <div class="mb-card-top">
            <span class="mb-circle-icon mb-icon-green">↑</span>
            <span class="mb-pill mb-pill-green">${income.length}</span>
          </div>
          <div class="mb-mini-label">${escapeHtml(t("mbCashIn"))}</div>
          <div class="mb-mini-val mb-text-green">+${formatMoney(incomeTotal)}</div>
          <div class="mb-card-divider"></div>
          <div class="mb-mini-sub"><span class="mb-dot mb-dot-green"></span>${escapeHtml(t("kpiJobsValue"))}</div>
          <div class="mb-mini-sub-val">${formatMoney(jobsTotal)}</div>
        </div>

        <div class="mb-mini-card" onclick="switchTab('expenses')">
          <div class="mb-card-top">
            <span class="mb-circle-icon mb-icon-red">↓</span>
            <span class="mb-pill mb-pill-red">${expenses.length}</span>
          </div>
          <div class="mb-mini-label">${escapeHtml(t("mbCashOut"))}</div>
          <div class="mb-mini-val mb-text-red">-${formatMoney(totalOutflow)}</div>
          <div class="mb-card-divider"></div>
          <div class="mb-mini-sub"><span class="mb-dot mb-dot-red"></span>${escapeHtml(t("navExpenses"))}</div>
          <div class="mb-mini-sub-val">${formatMoney(expenseTotal)}</div>
        </div>
      </div>

      ${state.settings && state.settings.hideJobsOnHome ? "" : `
      <div class="mb-projects-card" onclick="switchTab('jobs')">
        <div class="mb-card-top">
          <div class="mb-proj-title">
            <span class="mb-circle-icon mb-icon-green">💼</span>
            <strong>${escapeHtml(t("navJobs"))}</strong>
          </div>
          <span class="mb-see-all">${escapeHtml(t("mbSeeAll"))} &rsaquo;</span>
        </div>
        <div class="mb-muted" style="margin-top:8px;">${escapeHtml(t("mbLeftToCollect"))}</div>
        <div class="mb-proj-val">${formatMoney(jobsCollectBalance)}</div>
        <div class="mb-proj-footer">
          <span class="mb-pill mb-pill-green">${activeJobsCount} ${escapeHtml(t("mbActive"))}</span>
          <span class="mb-muted">${jobs.length} ${escapeHtml(t("repJobsCount"))}</span>
        </div>
      </div>`}

      <div class="mb-home-card" onclick="openMobileHomeDepositView()">
        <div class="mb-card-top">
          <strong>${escapeHtml(t("navHomeDeposit"))}</strong>
          <div style="display:flex; align-items:center; gap:8px;">
            ${isViewOnly() ? "" : `<button type="button" class="mb-pill mb-pill-red" style="border:none; cursor:pointer;" onclick="event.stopPropagation(); openHomeModal(null, 'cashout');">${escapeHtml(t("addCashOutQuickBtn"))}</button>`}
            <span class="mb-see-all">${escapeHtml(t("mbSeeAll"))} &rsaquo;</span>
          </div>
        </div>
        <div class="mb-home-row">
          <div>
            <span class="mb-muted">${escapeHtml(t("homeSummaryBalance"))}</span>
            <div class="mb-home-val">${formatMoney(homeTotals.balance)}</div>
          </div>
          <div class="mb-home-splits">
            <div class="mb-text-green">+${formatMoney(homeTotals.depositTotal)}</div>
            <div class="mb-text-red" onclick="event.stopPropagation(); openMobileCashOutView();">${formatMoney(homeTotals.cashOutTotal)} &rsaquo;</div>
          </div>
        </div>
      </div>
    `;
  }

  const maxBar = Math.max(jobsTotal, incomeTotal, expenseTotal, homeTotal, 1);
  document.getElementById("cashflowBars").innerHTML = `
    <div class="bar-row clickable-row" onclick="switchTab('jobs')">
      <div class="bar-meta"><span>${escapeHtml(t("kpiJobsValue"))}</span><span>${formatMoney(jobsTotal)}</span></div>
      <div class="bar-track"><div class="bar-fill fill-jobs" style="width:${(jobsTotal / maxBar) * 100}%"></div></div>
    </div>
    <div class="bar-row clickable-row" onclick="switchTab('income')">
      <div class="bar-meta"><span>${escapeHtml(t("kpiIncome"))}</span><span>${formatMoney(incomeTotal)}</span></div>
      <div class="bar-track"><div class="bar-fill fill-income" style="width:${(incomeTotal / maxBar) * 100}%"></div></div>
    </div>
    <div class="bar-row clickable-row" onclick="switchTab('expenses')">
      <div class="bar-meta"><span>${escapeHtml(t("kpiExpenses"))}</span><span>${formatMoney(expenseTotal)}</span></div>
      <div class="bar-track"><div class="bar-fill fill-expense" style="width:${(expenseTotal / maxBar) * 100}%"></div></div>
    </div>
    <div class="bar-row clickable-row" onclick="switchTab('home')">
      <div class="bar-meta"><span>${escapeHtml(t("kpiHomeDeposit"))}</span><span>${formatMoney(homeTotal)}</span></div>
      <div class="bar-track"><div class="bar-fill fill-home" style="width:${(homeTotal / maxBar) * 100}%"></div></div>
    </div>
  `;

  const catMap = {};
  expenses.forEach((e) => {
    const cat = e.category || "Other";
    catMap[cat] = (catMap[cat] || 0) + (Number(e.amount) || 0);
  });
  const catEntries = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
  const catEl = document.getElementById("expenseCategoryBreakdown");
  if (catEntries.length === 0) {
    catEl.innerHTML = `<div class="text-muted">${escapeHtml(t("noData"))}</div>`;
  } else {
    catEl.innerHTML = catEntries
      .map(([cat, val]) => {
        const pct = expenseTotal > 0 ? (val / expenseTotal) * 100 : 0;
        return `
          <div class="bar-row">
            <div class="bar-meta"><span>${escapeHtml(tEnum(cat))}</span><span>${formatMoney(val)} (${pct.toFixed(0)}%)</span></div>
            <div class="bar-track"><div class="bar-fill fill-cat" style="width:${pct}%"></div></div>
          </div>
        `;
      })
      .join("");
  }

  const combined = [
    ...jobs.map((j) => ({ tab: "jobs", date: j.date, type: tEnum("Job"), badge: "badge-job", desc: j.title, party: j.customer || "-", amount: Number(j.price) || 0, cls: "" })),
    ...income.map((i) => ({ tab: "income", date: i.date, type: tEnum("Received"), badge: "badge-income", desc: i.description, party: i.customer || "-", amount: Number(i.amount) || 0, cls: "text-positive" })),
    ...expenses.map((e) => ({ tab: "expenses", date: e.date, type: tEnum("Expense"), badge: "badge-expense", desc: e.description, party: tEnum(e.category || "Other"), amount: Number(e.amount) || 0, cls: "text-negative" })),
    ...homeDeposits.map((h) => ({
      tab: "home",
      date: h.date,
      type: tEnum(h.entryType === "cashout" ? "Home Cash Out" : "Home Deposit"),
      badge: h.entryType === "cashout" ? "badge-expense" : "badge-home",
      desc: h.description,
      party: h.recipient || "-",
      amount: Number(h.amount) || 0,
      cls: "text-negative"
    }))
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 12);

  const actBody = document.getElementById("recentActivityBody");
  if (combined.length === 0) {
    actBody.innerHTML = `<tr><td colspan="5" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`;
  } else {
    actBody.innerHTML = combined
      .map(
        (r) => `
        <tr class="clickable-row" onclick="switchTab('${r.tab}')">
          <td data-label="${escapeHtml(t("colDate"))}">${escapeHtml(r.date)}</td>
          <td data-label="${escapeHtml(t("colType"))}"><span class="badge ${r.badge}">${escapeHtml(r.type)}</span></td>
          <td data-label="${escapeHtml(t("colDescription"))}">${escapeHtml(r.desc)}</td>
          <td data-label="${escapeHtml(t("colParty"))}">${escapeHtml(r.party)}</td>
          <td data-label="${escapeHtml(t("colAmount"))}" class="text-right ${r.cls}">${formatMoney(r.amount)}</td>
        </tr>
      `
      )
      .join("");
  }
}

function renderJobsTable() {
  const q = (document.getElementById("jobSearch").value || "").trim().toLowerCase();
  const statusFilter = document.getElementById("jobStatusFilter").value;

  const viewOnly = isViewOnly();
  const rows = state.jobs
    .filter((j) => !(viewOnly && isJobHiddenFromHome(j)))
    .filter((j) => (jobTodayOnly ? j.date === getTodayStr() : matchesMonth(j.date)))
    .filter((j) => (statusFilter === "all" ? true : j.status === statusFilter))
    .filter((j) => {
      if (!q) return true;
      return (
        (j.title || "").toLowerCase().includes(q) ||
        (j.customer || "").toLowerCase().includes(q) ||
        (j.notes || "").toLowerCase().includes(q)
      );
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const tbody = document.getElementById("jobsTableBody");
  const tfoot = document.getElementById("jobsTableFoot");
  const visibleIds = new Set(rows.map((r) => r.id));
  selectedJobIds.forEach((id) => {
    if (!visibleIds.has(id)) selectedJobIds.delete(id);
  });
  updateSelectedJobsToolbar();

  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="${viewOnly ? 7 : 9}" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`;
    tfoot.innerHTML = "";
    return;
  }

  let totalPrice = 0, totalPaid = 0, totalBalance = 0;

  tbody.innerHTML = rows
    .map((j) => {
      const price = Number(j.price) || 0;
      const paid = getJobPaidTotal(j.id);
      const balance = Math.max(0, price - paid);
      totalPrice += price;
      totalPaid += paid;
      totalBalance += balance;

      const isPaid = price > 0 && balance === 0;
      const isChecked = selectedJobIds.has(j.id);
      const itemsCount = Array.isArray(j.items) ? j.items.length : 0;

      return `
        <tr class="clickable-row" onclick="openJobDetailModal('${j.id}')">
          ${viewOnly ? "" : `
          <td class="col-actions-cell" data-label="Select" onclick="event.stopPropagation()">
            <input type="checkbox" class="job-row-check" ${isChecked ? "checked" : ""} onchange="toggleJobSelection('${j.id}', this.checked)" />
          </td>`}
          <td data-label="${escapeHtml(t("colDate"))}">${escapeHtml(j.date)}</td>
          <td data-label="${escapeHtml(t("colJobWork"))}">
            <div>
              <strong>${escapeHtml(j.title)}</strong>
              ${isPaid ? `<span class="badge badge-paid-tick" style="margin-left:6px;">${escapeHtml(t("paidTickBadge"))}</span>` : ""}
              ${!viewOnly && j.hideFromHome ? `<span class="badge badge-hidden-home" style="margin-left:6px;">${escapeHtml(t("hiddenOnHomeTag"))}</span>` : ""}
              ${itemsCount > 0 ? `<div class="text-muted">${itemsCount} items/parts</div>` : ""}
              ${j.notes ? `<div class="text-muted">${escapeHtml(j.notes)}</div>` : ""}
            </div>
          </td>
          <td data-label="${escapeHtml(t("colCustomer"))}">
            <div>
              <div>${escapeHtml(j.customer || "-")}</div>
              ${j.phone ? `<div class="text-muted">${escapeHtml(j.phone)}</div>` : ""}
            </div>
          </td>
          <td data-label="${escapeHtml(t("colStatus"))}">${renderJobStatusControl(j, viewOnly)}</td>
          <td data-label="${escapeHtml(t("colJobPrice"))}" class="text-right">${formatMoney(price)}</td>
          <td data-label="${escapeHtml(t("colPaid"))}" class="text-right text-positive">${formatMoney(paid)}</td>
          <td data-label="${escapeHtml(t("colBalance"))}" class="text-right ${balance > 0 ? "text-negative" : ""}">${formatMoney(balance)}</td>
          ${viewOnly ? "" : `
          <td class="text-right col-actions-cell" onclick="event.stopPropagation()">
            <div class="row-actions">
              <button type="button" class="btn btn-sm btn-success" onclick="openIncomeModalForJob('${j.id}')">+ ${escapeHtml(t("btnPay"))}</button>
              <button type="button" class="btn btn-sm btn-accent" onclick="openJobModalForCustomer('${j.id}')">${escapeHtml(t("btnSameCustJob"))}</button>
              <button type="button" class="btn btn-sm btn-primary" onclick="createInvoiceFromJobs(['${j.id}'])">${escapeHtml(t("btnInvoice"))}</button>
              <button type="button" class="btn btn-sm btn-ghost" onclick="openJobModal('${j.id}')">${escapeHtml(t("btnEdit"))}</button>
              <button type="button" class="btn btn-sm btn-danger-outline" onclick="deleteJob('${j.id}')">${escapeHtml(t("btnDel"))}</button>
            </div>
          </td>`}
        </tr>
      `;
    })
    .join("");

  tfoot.innerHTML = `
    <tr>
      <td colspan="${viewOnly ? 4 : 5}">${escapeHtml(t("totalLabel"))} (${rows.length})</td>
      <td class="text-right">${formatMoney(totalPrice)}</td>
      <td class="text-right text-positive">${formatMoney(totalPaid)}</td>
      <td class="text-right">${formatMoney(totalBalance)}</td>
      ${viewOnly ? "" : `<td class="col-actions-cell"></td>`}
    </tr>
  `;
}

function renderIncomeTable() {
  const q = (document.getElementById("incomeSearch").value || "").trim().toLowerCase();
  const jobMap = new Map(state.jobs.map((j) => [j.id, j]));

  const rows = state.income
    .filter((i) => matchesMonth(i.date))
    .filter((i) => {
      if (!q) return true;
      const linked = i.jobId && jobMap.get(i.jobId);
      return (
        (i.description || "").toLowerCase().includes(q) ||
        (i.customer || "").toLowerCase().includes(q) ||
        (linked && (linked.title || "").toLowerCase().includes(q))
      );
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const tbody = document.getElementById("incomeTableBody");
  const tfoot = document.getElementById("incomeTableFoot");

  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`;
    tfoot.innerHTML = "";
    return;
  }

  let total = 0;
  tbody.innerHTML = rows
    .map((i) => {
      const amt = Number(i.amount) || 0;
      total += amt;
      const linkedJob = i.jobId ? jobMap.get(i.jobId) : null;
      return `
        <tr>
          <td data-label="${escapeHtml(t("colDate"))}">${escapeHtml(i.date)}</td>
          <td data-label="${escapeHtml(t("colDescription"))}">
            <div>
              <strong>${escapeHtml(i.description)}</strong>
              ${linkedJob ? `<div class="text-muted">${escapeHtml(linkedJob.title)}</div>` : ""}
              ${i.notes ? `<div class="text-muted">${escapeHtml(i.notes)}</div>` : ""}
            </div>
          </td>
          <td data-label="${escapeHtml(t("colCustomer"))}">${escapeHtml(i.customer || "-")}</td>
          <td data-label="${escapeHtml(t("colMethod"))}">${escapeHtml(tEnum(i.method || "Cash"))}</td>
          <td data-label="${escapeHtml(t("colAmount"))}" class="text-right text-positive">${formatMoney(amt)}</td>
          <td class="text-right col-actions-cell">
            <div class="row-actions">
              <button type="button" class="btn btn-sm btn-ghost" onclick="openIncomeModal('${i.id}')">${escapeHtml(t("btnEdit"))}</button>
              <button type="button" class="btn btn-sm btn-danger-outline" onclick="deleteIncome('${i.id}')">${escapeHtml(t("btnDel"))}</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  tfoot.innerHTML = `
    <tr>
      <td colspan="4">${escapeHtml(t("totalLabel"))} (${rows.length})</td>
      <td class="text-right text-positive">${formatMoney(total)}</td>
      <td></td>
    </tr>
  `;
}

function renderExpensesTable() {
  const q = (document.getElementById("expenseSearch").value || "").trim().toLowerCase();
  const catFilter = document.getElementById("expenseCatFilter").value;

  const rows = state.expenses
    .filter((e) => matchesMonth(e.date))
    .filter((e) => (catFilter === "all" ? true : e.category === catFilter))
    .filter((e) => {
      if (!q) return true;
      return (
        (e.description || "").toLowerCase().includes(q) ||
        (e.category || "").toLowerCase().includes(q) ||
        (e.notes || "").toLowerCase().includes(q)
      );
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const tbody = document.getElementById("expensesTableBody");
  const tfoot = document.getElementById("expensesTableFoot");

  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`;
    tfoot.innerHTML = "";
    return;
  }

  let total = 0;
  tbody.innerHTML = rows
    .map((e) => {
      const amt = Number(e.amount) || 0;
      total += amt;
      return `
        <tr>
          <td data-label="${escapeHtml(t("colDate"))}">${escapeHtml(e.date)}</td>
          <td data-label="${escapeHtml(t("colDescription"))}">
            <div>
              <strong>${escapeHtml(e.description)}</strong>
              ${e.notes ? `<div class="text-muted">${escapeHtml(e.notes)}</div>` : ""}
            </div>
          </td>
          <td data-label="${escapeHtml(t("colCategory"))}">${escapeHtml(tEnum(e.category || "Other"))}</td>
          <td data-label="${escapeHtml(t("colMethod"))}">${escapeHtml(tEnum(e.method || "Cash"))}</td>
          <td data-label="${escapeHtml(t("colAmount"))}" class="text-right text-negative">${formatMoney(amt)}</td>
          <td class="text-right col-actions-cell">
            <div class="row-actions">
              <button type="button" class="btn btn-sm btn-ghost" onclick="openExpenseModal('${e.id}')">${escapeHtml(t("btnEdit"))}</button>
              <button type="button" class="btn btn-sm btn-danger-outline" onclick="deleteExpense('${e.id}')">${escapeHtml(t("btnDel"))}</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  tfoot.innerHTML = `
    <tr>
      <td colspan="4">${escapeHtml(t("totalLabel"))} (${rows.length})</td>
      <td class="text-right text-negative">${formatMoney(total)}</td>
      <td></td>
    </tr>
  `;
}

function renderHomeTable() {
  const q = (document.getElementById("homeSearch").value || "").trim().toLowerCase();
  const typeEl = document.getElementById("homeTypeFilter");
  const typeFilter = typeEl ? typeEl.value : "all";

  const monthRows = state.homeDeposits.filter((h) => matchesMonth(h.date));
  const summary = getHomeTotals(monthRows);
  const summaryBar = document.getElementById("homeSummaryBar");
  if (summaryBar) {
    summaryBar.innerHTML = `
      <div class="home-sum-card">
        <span>${escapeHtml(t("homeSummaryDeposit"))}</span>
        <strong class="text-positive">${formatMoney(summary.depositTotal)}</strong>
      </div>
      <div class="home-sum-card">
        <span>${escapeHtml(t("homeSummaryCashOut"))}</span>
        <strong class="text-negative">${formatMoney(summary.cashOutTotal)}</strong>
      </div>
      <div class="home-sum-card">
        <span>${escapeHtml(t("homeSummaryBalance"))}</span>
        <strong style="color:var(--home)">${formatMoney(summary.balance)}</strong>
      </div>
    `;
  }

  const rows = monthRows
    .filter((h) => {
      if (typeFilter === "all") return true;
      const isOut = h.entryType === "cashout";
      return typeFilter === "cashout" ? isOut : !isOut;
    })
    .filter((h) => {
      if (!q) return true;
      return (
        (h.description || "").toLowerCase().includes(q) ||
        (h.recipient || "").toLowerCase().includes(q) ||
        (h.notes || "").toLowerCase().includes(q)
      );
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const tbody = document.getElementById("homeTableBody");
  const tfoot = document.getElementById("homeTableFoot");
  const viewOnly = isViewOnly();

  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="${viewOnly ? 6 : 7}" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`;
    tfoot.innerHTML = "";
    return;
  }

  let depositSum = 0;
  let cashOutSum = 0;
  tbody.innerHTML = rows
    .map((h) => {
      const amt = Number(h.amount) || 0;
      const isOut = h.entryType === "cashout";
      if (isOut) cashOutSum += amt;
      else depositSum += amt;
      const typeLabel = isOut ? t("homeTypeCashOut") : t("homeTypeDeposit");
      const badgeCls = isOut ? "badge-expense" : "badge-home";
      const amtCls = isOut ? "text-negative" : "text-positive";
      const sign = isOut ? "-" : "+";
      return `
        <tr>
          <td data-label="${escapeHtml(t("colDate"))}">${escapeHtml(h.date)}</td>
          <td data-label="${escapeHtml(t("colType"))}"><span class="badge ${badgeCls}">${escapeHtml(typeLabel)}</span></td>
          <td data-label="${escapeHtml(t("colDescription"))}">
            <div>
              <strong>${escapeHtml(h.description)}</strong>
              ${h.notes ? `<div class="text-muted">${escapeHtml(h.notes)}</div>` : ""}
            </div>
          </td>
          <td data-label="${escapeHtml(t("colRecipient"))}">${escapeHtml(h.recipient || "-")}</td>
          <td data-label="${escapeHtml(t("colMethod"))}">${escapeHtml(tEnum(h.method || "Cash"))}</td>
          <td data-label="${escapeHtml(t("colAmount"))}" class="text-right ${amtCls}">${sign} ${formatMoney(amt)}</td>
          ${viewOnly ? "" : `
          <td class="text-right col-actions-cell">
            <div class="row-actions">
              <button type="button" class="btn btn-sm btn-ghost" onclick="openHomeModal('${h.id}')">${escapeHtml(t("btnEdit"))}</button>
              <button type="button" class="btn btn-sm btn-danger-outline" onclick="deleteHome('${h.id}')">${escapeHtml(t("btnDel"))}</button>
            </div>
          </td>`}
        </tr>
      `;
    })
    .join("");

  const net = depositSum - cashOutSum;
  tfoot.innerHTML = `
    <tr>
      <td colspan="5">${escapeHtml(t("homeSummaryBalance"))} (${rows.length})</td>
      <td class="text-right">${formatMoney(net)}</td>
      ${viewOnly ? "" : `<td class="col-actions-cell"></td>`}
    </tr>
  `;
}

// Quotations & Invoices
function calcDocTotals(doc) {
  const subtotal = (doc.items || []).reduce((s, it) => s + (Number(it.qty) || 0) * (Number(it.unitPrice) || 0), 0);
  const discount = Number(doc.discount) || 0;
  const grandTotal = Math.max(0, subtotal - discount);
  const paid = Number(doc.paid) || 0;
  const balance = Math.max(0, grandTotal - paid);
  return { subtotal, discount, grandTotal, paid, balance };
}

function renderDocsTable() {
  const q = (document.getElementById("docSearch").value || "").trim().toLowerCase();
  const typeFilter = document.getElementById("docTypeFilter").value;

  const rows = state.docs
    .filter((d) => matchesMonth(d.date))
    .filter((d) => (typeFilter === "all" ? true : d.type === typeFilter))
    .filter((d) => {
      if (!q) return true;
      return (
        (d.number || "").toLowerCase().includes(q) ||
        (d.customer || "").toLowerCase().includes(q)
      );
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const tbody = document.getElementById("docsTableBody");
  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`;
    return;
  }

  tbody.innerHTML = rows
    .map((d) => {
      const totals = calcDocTotals(d);
      const typeBadge = d.type === "Invoice" ? "badge-invoice" : "badge-quotation";
      return `
        <tr>
          <td data-label="${escapeHtml(t("colDocNo"))}"><strong>${escapeHtml(d.number)}</strong></td>
          <td data-label="${escapeHtml(t("colType"))}"><span class="badge ${typeBadge}">${escapeHtml(tEnum(d.type))}</span></td>
          <td data-label="${escapeHtml(t("colDate"))}">${escapeHtml(d.date)}</td>
          <td data-label="${escapeHtml(t("colCustomer"))}">
            <div>
              <div>${escapeHtml(d.customer)}</div>
              ${d.phone ? `<div class="text-muted">${escapeHtml(d.phone)}</div>` : ""}
            </div>
          </td>
          <td data-label="${escapeHtml(t("colStatus"))}"><span class="badge badge-progress">${escapeHtml(tEnum(d.status || "Draft"))}</span></td>
          <td data-label="${escapeHtml(t("colTotal"))}" class="text-right"><strong>${formatMoney(totals.grandTotal)}</strong></td>
          <td data-label="${escapeHtml(t("colBalance"))}" class="text-right ${totals.balance > 0 ? "text-negative" : "text-positive"}">${formatMoney(totals.balance)}</td>
          <td class="text-right col-actions-cell">
            <div class="row-actions">
              <button type="button" class="btn btn-sm btn-primary" onclick="renderDocPreview('${d.id}')">${escapeHtml(t("btnView"))}</button>
              ${d.type === "Quotation" ? `<button type="button" class="btn btn-sm btn-success" onclick="convertQuotationToInvoice('${d.id}')">${escapeHtml(t("btnToInvoice"))}</button>` : ""}
              <button type="button" class="btn btn-sm btn-accent" onclick="createJobFromDoc('${d.id}')">${escapeHtml(t("btnToJob"))}</button>
              <button type="button" class="btn btn-sm btn-ghost" onclick="openDocModal('${d.id}')">${escapeHtml(t("btnEdit"))}</button>
              <button type="button" class="btn btn-sm btn-danger-outline" onclick="deleteDoc('${d.id}')">${escapeHtml(t("btnDel"))}</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

function renderDocPreview(docId) {
  const doc = state.docs.find((d) => d.id === docId);
  if (!doc) {
    closeDocPreview();
    return;
  }
  activePreviewDocId = docId;
  const wrap = document.getElementById("docPreviewWrap");
  wrap.hidden = false;
  document.getElementById("docPreviewHeading").textContent = `${tEnum(doc.type)} — ${doc.number}`;

  const totals = calcDocTotals(doc);
  const heading = doc.type === "Invoice" ? t("docInvoiceHeading") : t("docQuotationHeading");
  const dueLabel = doc.type === "Invoice" ? t("docDueLabel") : t("docValidLabel");

  const itemsHtml = (doc.items || [])
    .map((it, idx) => {
      const qty = Number(it.qty) || 0;
      const unit = Number(it.unitPrice) || 0;
      return `
        <tr>
          <td>${idx + 1}</td>
          <td>${escapeHtml(it.description)}</td>
          <td class="text-right">${qty}</td>
          <td class="text-right">${formatMoney(unit)}</td>
          <td class="text-right">${formatMoney(qty * unit)}</td>
        </tr>
      `;
    })
    .join("");

  document.getElementById("printableDoc").innerHTML = `
    <div class="report-head">
      <div class="report-company">
        <h1>${escapeHtml(state.settings.companyName || "Nexora")}</h1>
        ${state.settings.tagline ? `<p>${escapeHtml(state.settings.tagline)}</p>` : ""}
        ${state.settings.address ? `<p>${escapeHtml(state.settings.address)}</p>` : ""}
        ${state.settings.phone ? `<p>${escapeHtml(t("customerPhone"))}: ${escapeHtml(state.settings.phone)}</p>` : ""}
      </div>
      <div class="report-meta">
        <h2>${escapeHtml(heading)}</h2>
        <p><strong>${escapeHtml(t("colDocNo"))}:</strong> ${escapeHtml(doc.number)}</p>
        <p><strong>${escapeHtml(t("docDateLabel"))}:</strong> ${escapeHtml(doc.date)}</p>
        ${doc.dueDate ? `<p><strong>${escapeHtml(dueLabel)}:</strong> ${escapeHtml(doc.dueDate)}</p>` : ""}
      </div>
    </div>

    <div class="report-section">
      <h3>${escapeHtml(t("docTo"))}</h3>
      <p style="margin:4px 0;"><strong>${escapeHtml(doc.customer)}</strong></p>
      ${doc.phone ? `<p style="margin:2px 0; font-size:13px;">${escapeHtml(doc.phone)}</p>` : ""}
      ${doc.address ? `<p style="margin:2px 0; font-size:13px;">${escapeHtml(doc.address)}</p>` : ""}
    </div>

    <div class="report-section">
      <table class="report-table">
        <thead>
          <tr>
            <th>#</th>
            <th>${escapeHtml(t("colDescription"))}</th>
            <th class="text-right">${escapeHtml(t("qtyPlaceholder"))}</th>
            <th class="text-right">${escapeHtml(t("unitPricePlaceholder"))}</th>
            <th class="text-right">${escapeHtml(t("colAmount"))}</th>
          </tr>
        </thead>
        <tbody>${itemsHtml}</tbody>
      </table>

      <table class="doc-totals-table">
        <tr>
          <td>${escapeHtml(t("docSubtotal"))}</td>
          <td class="text-right">${formatMoney(totals.subtotal)}</td>
        </tr>
        ${totals.discount > 0 ? `
        <tr>
          <td>${escapeHtml(t("docDiscount"))}</td>
          <td class="text-right">- ${formatMoney(totals.discount)}</td>
        </tr>` : ""}
        <tr class="grand-row">
          <td>${escapeHtml(t("colTotal"))}</td>
          <td class="text-right">${formatMoney(totals.grandTotal)}</td>
        </tr>
        ${totals.paid > 0 ? `
        <tr>
          <td>${escapeHtml(t("docAdvancePaid"))}</td>
          <td class="text-right">${formatMoney(totals.paid)}</td>
        </tr>
        <tr>
          <td><strong>${escapeHtml(t("colBalance"))}</strong></td>
          <td class="text-right"><strong>${formatMoney(totals.balance)}</strong></td>
        </tr>` : ""}
      </table>
    </div>

    ${doc.notes ? `
    <div class="report-section">
      <h3>${escapeHtml(t("docTermsLabel"))}</h3>
      <p style="margin:4px 0; font-size:12.5px; white-space:pre-line;">${escapeHtml(doc.notes)}</p>
    </div>` : ""}

    ${state.settings.bankDetails ? `
    <div class="report-section">
      <h3>${escapeHtml(t("docBankInfo"))}</h3>
      <p style="margin:4px 0; font-size:12.5px; white-space:pre-line;">${escapeHtml(state.settings.bankDetails)}</p>
    </div>` : ""}

    <div class="report-signatures">
      <div class="sig-line">${escapeHtml(t("docCustSig"))}</div>
      <div class="sig-line">${escapeHtml(t("docAuthSig"))} — ${escapeHtml(state.settings.companyName || "Nexora")}</div>
    </div>
  `;

  wrap.scrollIntoView({ behavior: "smooth", block: "start" });
}

function closeDocPreview() {
  activePreviewDocId = null;
  document.getElementById("docPreviewWrap").hidden = true;
}

function printActiveDoc() {
  if (!activePreviewDocId) return;
  document.body.classList.add("printing-doc");
  setTimeout(() => {
    window.print();
    document.body.classList.remove("printing-doc");
  }, 120);
}

async function downloadActiveDocPdf() {
  if (!activePreviewDocId) return;
  const doc = state.docs.find((d) => d.id === activePreviewDocId);
  if (!doc) return;
  if (!desktopMode) {
    printActiveDoc();
    return;
  }
  const el = document.getElementById("printableDoc");
  const fileName = `${doc.type}-${doc.number}`;
  await exportHtmlElementToPdf(el.outerHTML, fileName);
}

// Monthly A4 PDF Report (Pure Single Language)
function renderReport() {
  const jobs = state.jobs.filter((j) => matchesMonth(j.date)).sort((a, b) => a.date.localeCompare(b.date));
  const income = state.income.filter((i) => matchesMonth(i.date)).sort((a, b) => a.date.localeCompare(b.date));
  const expenses = state.expenses.filter((e) => matchesMonth(e.date)).sort((a, b) => a.date.localeCompare(b.date));
  const homeDeposits = state.homeDeposits.filter((h) => matchesMonth(h.date)).sort((a, b) => a.date.localeCompare(b.date));

  const jobsTotal = jobs.reduce((s, j) => s + (Number(j.price) || 0), 0);
  const jobsPaidTotal = jobs.reduce((s, j) => s + getJobPaidTotal(j.id), 0);
  const jobsBalanceTotal = jobs.reduce((s, j) => s + Math.max(0, (Number(j.price) || 0) - getJobPaidTotal(j.id)), 0);

  const incomeTotal = income.reduce((s, i) => s + (Number(i.amount) || 0), 0);
  const expenseTotal = expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);
  const homeTotals = getHomeTotals(homeDeposits);
  const homeTotal = homeTotals.depositTotal;
  const remainingCash = incomeTotal - expenseTotal - homeTotal;

  const jobMap = new Map(state.jobs.map((j) => [j.id, j]));
  const periodLabel = formatMonthLabel(selectedMonth);
  const generatedOn = new Date().toLocaleDateString("en-GB", { year: "numeric", month: "short", day: "2-digit" });

  const jobsRowsHtml =
    jobs.length === 0
      ? `<tr><td colspan="8" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`
      : jobs
          .map((j, idx) => {
            const price = Number(j.price) || 0;
            const paid = getJobPaidTotal(j.id);
            const bal = Math.max(0, price - paid);
            return `
              <tr>
                <td>${idx + 1}</td>
                <td>${escapeHtml(j.date)}</td>
                <td>${escapeHtml(j.title)}</td>
                <td>${escapeHtml(j.customer || "-")}</td>
                <td>${escapeHtml(tEnum(j.status))}</td>
                <td class="text-right">${formatMoney(price)}</td>
                <td class="text-right">${formatMoney(paid)}</td>
                <td class="text-right">${formatMoney(bal)}</td>
              </tr>
            `;
          })
          .join("");

  const incomeRowsHtml =
    income.length === 0
      ? `<tr><td colspan="6" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`
      : income
          .map((i, idx) => {
            const linked = i.jobId ? jobMap.get(i.jobId) : null;
            return `
              <tr>
                <td>${idx + 1}</td>
                <td>${escapeHtml(i.date)}</td>
                <td>${escapeHtml(i.description)}${linked ? ` (${escapeHtml(linked.title)})` : ""}</td>
                <td>${escapeHtml(i.customer || "-")}</td>
                <td>${escapeHtml(tEnum(i.method || "Cash"))}</td>
                <td class="text-right">${formatMoney(i.amount)}</td>
              </tr>
            `;
          })
          .join("");

  const expenseRowsHtml =
    expenses.length === 0
      ? `<tr><td colspan="6" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`
      : expenses
          .map((e, idx) => `
            <tr>
              <td>${idx + 1}</td>
              <td>${escapeHtml(e.date)}</td>
              <td>${escapeHtml(e.description)}</td>
              <td>${escapeHtml(tEnum(e.category || "Other"))}</td>
              <td>${escapeHtml(tEnum(e.method || "Cash"))}</td>
              <td class="text-right">${formatMoney(e.amount)}</td>
            </tr>
          `)
          .join("");

  const homeRowsHtml =
    homeDeposits.length === 0
      ? `<tr><td colspan="6" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`
      : homeDeposits
          .map((h, idx) => {
            const isOut = h.entryType === "cashout";
            const label = isOut ? t("homeTypeCashOut") : t("homeTypeDeposit");
            return `
            <tr>
              <td>${idx + 1}</td>
              <td>${escapeHtml(h.date)}</td>
              <td>${escapeHtml(h.description)} <span style="opacity:0.7">(${escapeHtml(label)})</span></td>
              <td>${escapeHtml(h.recipient || "-")}</td>
              <td>${escapeHtml(tEnum(h.method || "Cash"))}</td>
              <td class="text-right">${isOut ? "-" : "+"}${formatMoney(h.amount)}</td>
            </tr>
          `;
          })
          .join("");

  document.getElementById("printableReport").innerHTML = `
    <div class="report-head">
      <div class="report-company">
        <h1>${escapeHtml(state.settings.companyName || "Nexora")}</h1>
        <p>${escapeHtml(state.settings.tagline || "")}</p>
        ${state.settings.address ? `<p>${escapeHtml(state.settings.address)}</p>` : ""}
        ${state.settings.phone ? `<p>${escapeHtml(t("customerPhone"))}: ${escapeHtml(state.settings.phone)}</p>` : ""}
      </div>
      <div class="report-meta">
        <h2>${escapeHtml(t("repTitle"))}</h2>
        <p><strong>${escapeHtml(t("repPeriod"))}:</strong> ${escapeHtml(periodLabel)}</p>
        <p><strong>${escapeHtml(t("repGenerated"))}:</strong> ${escapeHtml(generatedOn)}</p>
      </div>
    </div>

    <div class="report-summary-grid" style="grid-template-columns: repeat(5, 1fr);">
      <div class="report-box">
        <span>${escapeHtml(t("kpiJobsValue"))}</span>
        <strong>${formatMoney(jobsTotal)}</strong>
      </div>
      <div class="report-box">
        <span>${escapeHtml(t("kpiIncome"))}</span>
        <strong class="text-positive">${formatMoney(incomeTotal)}</strong>
      </div>
      <div class="report-box">
        <span>${escapeHtml(t("kpiExpenses"))}</span>
        <strong class="text-negative">${formatMoney(expenseTotal)}</strong>
      </div>
      <div class="report-box">
        <span>${escapeHtml(t("kpiHomeDeposit"))}</span>
        <strong class="text-negative">${formatMoney(homeTotal)}</strong>
      </div>
      <div class="report-box">
        <span>${escapeHtml(t("kpiRemainingCash"))}</span>
        <strong class="${remainingCash >= 0 ? "text-positive" : "text-negative"}">${formatMoney(remainingCash)}</strong>
      </div>
    </div>

    <div class="report-section">
      <h3>${escapeHtml(t("repJobsSec"))}</h3>
      <table class="report-table">
        <thead>
          <tr>
            <th>#</th>
            <th>${escapeHtml(t("colDate"))}</th>
            <th>${escapeHtml(t("colJobWork"))}</th>
            <th>${escapeHtml(t("colCustomer"))}</th>
            <th>${escapeHtml(t("colStatus"))}</th>
            <th class="text-right">${escapeHtml(t("colJobPrice"))}</th>
            <th class="text-right">${escapeHtml(t("colPaid"))}</th>
            <th class="text-right">${escapeHtml(t("colBalance"))}</th>
          </tr>
        </thead>
        <tbody>${jobsRowsHtml}</tbody>
        <tfoot>
          <tr>
            <td colspan="5">${escapeHtml(t("totalLabel"))}</td>
            <td class="text-right">${formatMoney(jobsTotal)}</td>
            <td class="text-right">${formatMoney(jobsPaidTotal)}</td>
            <td class="text-right">${formatMoney(jobsBalanceTotal)}</td>
          </tr>
        </tfoot>
      </table>
    </div>

    <div class="report-section">
      <h3>${escapeHtml(t("repIncomeSec"))}</h3>
      <table class="report-table">
        <thead>
          <tr>
            <th>#</th>
            <th>${escapeHtml(t("colDate"))}</th>
            <th>${escapeHtml(t("colDescription"))}</th>
            <th>${escapeHtml(t("colCustomer"))}</th>
            <th>${escapeHtml(t("colMethod"))}</th>
            <th class="text-right">${escapeHtml(t("colAmount"))}</th>
          </tr>
        </thead>
        <tbody>${incomeRowsHtml}</tbody>
        <tfoot>
          <tr>
            <td colspan="5">${escapeHtml(t("totalLabel"))}</td>
            <td class="text-right">${formatMoney(incomeTotal)}</td>
          </tr>
        </tfoot>
      </table>
    </div>

    <div class="report-section">
      <h3>${escapeHtml(t("repExpenseSec"))}</h3>
      <table class="report-table">
        <thead>
          <tr>
            <th>#</th>
            <th>${escapeHtml(t("colDate"))}</th>
            <th>${escapeHtml(t("colDescription"))}</th>
            <th>${escapeHtml(t("colCategory"))}</th>
            <th>${escapeHtml(t("colMethod"))}</th>
            <th class="text-right">${escapeHtml(t("colAmount"))}</th>
          </tr>
        </thead>
        <tbody>${expenseRowsHtml}</tbody>
        <tfoot>
          <tr>
            <td colspan="5">${escapeHtml(t("totalLabel"))}</td>
            <td class="text-right">${formatMoney(expenseTotal)}</td>
          </tr>
        </tfoot>
      </table>
    </div>

    <div class="report-section">
      <h3>${escapeHtml(t("repHomeSec"))}</h3>
      <table class="report-table">
        <thead>
          <tr>
            <th>#</th>
            <th>${escapeHtml(t("colDate"))}</th>
            <th>${escapeHtml(t("colDescription"))}</th>
            <th>${escapeHtml(t("colRecipient"))}</th>
            <th>${escapeHtml(t("colMethod"))}</th>
            <th class="text-right">${escapeHtml(t("colAmount"))}</th>
          </tr>
        </thead>
        <tbody>${homeRowsHtml}</tbody>
        <tfoot>
          <tr>
            <td colspan="5">${escapeHtml(t("homeSummaryBalance"))} (${escapeHtml(t("homeSummaryDeposit"))}: ${formatMoney(homeTotals.depositTotal)} | ${escapeHtml(t("homeSummaryCashOut"))}: ${formatMoney(homeTotals.cashOutTotal)})</td>
            <td class="text-right">${formatMoney(homeTotals.balance)}</td>
          </tr>
        </tfoot>
      </table>
    </div>

    <div class="report-signatures">
      <div class="sig-line">${escapeHtml(t("repPreparedBy"))}</div>
      <div class="sig-line">${escapeHtml(t("repApprovedBy"))} — ${escapeHtml(state.settings.companyName || "Nexora")}</div>
    </div>
  `;
}

function renderSettingsForm() {
  const appEl = document.getElementById("settingAppName");
  if (appEl) appEl.value = state.settings.appName || "Nexora";
  document.getElementById("settingCompanyName").value = state.settings.companyName || "Nexora";
  document.getElementById("settingTagline").value = state.settings.tagline || "";
  document.getElementById("settingAddress").value = state.settings.address || "";
  document.getElementById("settingPhone").value = state.settings.phone || "";
  document.getElementById("settingCurrency").value = state.settings.currency || "Rs.";
  document.getElementById("settingBankDetails").value = state.settings.bankDetails || "";
  const hideGlobalEl = document.getElementById("settingHideJobsOnHome");
  if (hideGlobalEl) hideGlobalEl.checked = Boolean(state.settings.hideJobsOnHome);
  const autoBakEl = document.getElementById("settingAutoBackup");
  if (autoBakEl) autoBakEl.checked = state.settings.autoBackup !== false;
  const autoDlEl = document.getElementById("settingAutoBackupDownload");
  if (autoDlEl) autoDlEl.checked = Boolean(state.settings.autoBackupDownload);
  renderAutoBackupsList();

  const dbEl = document.getElementById("cloudDbUrl");
  if (dbEl) {
    dbEl.value = cloudConfig.dbUrl || "";
    document.getElementById("cloudChannel").value = cloudConfig.channel || "vh-engineering";
    document.getElementById("cloudAuth").value = cloudConfig.auth || "";
    document.getElementById("cloudWebUrl").value = cloudConfig.webUrl || "";
  }

  const fbKeyEl = document.getElementById("fbApiKey");
  if (fbKeyEl) {
    fbKeyEl.value = securityConfig.apiKey || "";
    document.getElementById("fbAuthDomain").value = securityConfig.authDomain || "";
    document.getElementById("useGoogleUidSync").checked = Boolean(securityConfig.useGoogleUidSync);
    document.getElementById("googleLoginRequired").checked = Boolean(securityConfig.googleLoginRequired);
    document.getElementById("securityPinEnabled").checked = Boolean(securityConfig.pinEnabled);
    document.getElementById("securityPinInput").value = "";
  }

  const gmailEl = document.getElementById("reportGmailEmail");
  if (gmailEl) {
    gmailEl.value = gmailConfig.email || (googleUser && googleUser.email) || "";
    document.getElementById("gmailWebhookUrl").value = gmailConfig.webhookUrl || "";
    document.getElementById("autoMonthEndPrompt").checked = gmailConfig.autoPrompt !== false;
  }
  renderGoogleAuthStatus();
}

function buildMonthlyEmailSummary(targetMonth) {
  const m = targetMonth || selectedMonth;
  const filterFn = (d) => (m === "all" ? true : typeof d === "string" && d.startsWith(m));
  const jobs = state.jobs.filter((j) => filterFn(j.date));
  const completedJobs = jobs.filter((j) => j.status === "Completed");
  const income = state.income.filter((i) => filterFn(i.date));
  const expenses = state.expenses.filter((e) => filterFn(e.date));
  const homeDeposits = state.homeDeposits.filter((h) => filterFn(h.date));

  const jobsTotal = jobs.reduce((s, j) => s + (Number(j.price) || 0), 0);
  const incomeTotal = income.reduce((s, i) => s + (Number(i.amount) || 0), 0);
  const expenseTotal = expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);
  const homeTotals = getHomeTotals(homeDeposits);
  const netProfit = incomeTotal - expenseTotal;
  const companyCash = netProfit - homeTotals.depositTotal;

  const pendingList = state.jobs
    .map((j) => {
      const price = Number(j.price) || 0;
      const paid = getJobPaidTotal(j.id);
      const bal = Math.max(0, price - paid);
      return { ...j, price, paid, bal };
    })
    .filter((j) => j.bal > 0)
    .sort((a, b) => b.bal - a.bal);

  const totalReceivable = pendingList.reduce((s, j) => s + j.bal, 0);
  const company = state.settings.companyName || "Nexora";
  const periodLabel = formatMonthLabel(m);

  const lines = [
    `${company} — Monthly Report (${periodLabel})`,
    `========================================`,
    `Total Jobs: ${jobs.length} (Completed: ${completedJobs.length})`,
    `Total Jobs Value: ${formatMoney(jobsTotal)}`,
    `Money Received: ${formatMoney(incomeTotal)}`,
    `Company Expenses: ${formatMoney(expenseTotal)}`,
    `Business Net Profit: ${formatMoney(netProfit)}`,
    `Home Deposit: ${formatMoney(homeTotals.depositTotal)} | Cash Out: ${formatMoney(homeTotals.cashOutTotal)} | Home Bal: ${formatMoney(homeTotals.balance)}`,
    `Company Cash Balance: ${formatMoney(companyCash)}`,
    ``,
    `COMPLETED JOBS (${completedJobs.length}):`,
    ...(completedJobs.length
      ? completedJobs.map((j, idx) => `${idx + 1}. ${j.date} - ${j.title} (${j.customer || "-"}) : ${formatMoney(j.price)}`)
      : ["No completed jobs in this period."]),
    ``,
    `PENDING BALANCES / CUSTOMERS OWING (${pendingList.length}) — Total: ${formatMoney(totalReceivable)}`,
    ...(pendingList.length
      ? pendingList.map(
          (j, idx) =>
            `${idx + 1}. ${j.customer || "-"} ${j.phone ? `(${j.phone})` : ""} — ${j.title} [${j.date}] | Bal: ${formatMoney(j.bal)}`
        )
      : ["All payments collected! No pending balances."])
  ];

  return {
    subject: `${company} — Monthly Summary & Balances (${periodLabel})`,
    body: lines.join("\n"),
    targetMonth: m
  };
}

function downloadMonthEndTargetPdf() {
  const prev = selectedMonth;
  if (monthEndTargetMonth && monthEndTargetMonth !== selectedMonth) {
    selectedMonth = monthEndTargetMonth;
    renderReport();
  }
  downloadMonthlyPdf();
  if (prev !== selectedMonth) {
    selectedMonth = prev;
    renderAll();
  }
}

async function sendMonthEndToGmail(fromModal = false) {
  const target = fromModal && monthEndTargetMonth ? monthEndTargetMonth : selectedMonth;
  const summary = buildMonthlyEmailSummary(target);
  const to = (gmailConfig.email || (googleUser && googleUser.email) || "").trim();

  if (gmailConfig.webhookUrl) {
    try {
      const prev = selectedMonth;
      selectedMonth = target;
      renderReport();
      const reportHtml = document.getElementById("printableReport").innerHTML;
      selectedMonth = prev;
      renderAll();

      await fetch(gmailConfig.webhookUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          to,
          subject: summary.subject,
          textBody: summary.body,
          htmlReport: reportHtml,
          month: target,
          companyName: state.settings.companyName || "Nexora"
        })
      });
      saveGmailConfig({ lastSentMonth: target });
      closeModal("monthEndModal");
      showToast("Month-end report sent to Gmail!");
      return;
    } catch {
      showToast("Webhook send failed — opening Gmail compose.");
    }
  }

  downloadMonthEndTargetPdf();
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(summary.subject)}&body=${encodeURIComponent(summary.body)}`;
  window.open(gmailUrl, "_blank");
  saveGmailConfig({ lastSentMonth: target });
  closeModal("monthEndModal");
  showToast("PDF downloaded & Gmail opened — attach PDF and Send!");
}

function markMonthEndDismissed() {
  if (monthEndTargetMonth) {
    saveGmailConfig({ lastSentMonth: monthEndTargetMonth });
  }
  closeModal("monthEndModal");
}

function checkMonthEndAutoReport() {
  if (isViewOnly() || appLocked || gmailConfig.autoPrompt === false) return;
  const now = new Date();
  const day = now.getDate();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  let target = "";
  if (day >= daysInMonth - 1) {
    target = getCurrentMonthStr();
  } else if (day <= 5) {
    const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    target = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, "0")}`;
  }
  if (!target || gmailConfig.lastSentMonth === target) return;

  const hasData =
    state.jobs.some((j) => (j.date || "").startsWith(target)) ||
    state.income.some((i) => (i.date || "").startsWith(target)) ||
    state.expenses.some((e) => (e.date || "").startsWith(target));
  if (!hasData) return;

  monthEndTargetMonth = target;
  const summary = buildMonthlyEmailSummary(target);
  const pre = document.getElementById("monthEndPreviewText");
  if (pre) pre.textContent = summary.body;
  document.getElementById("monthEndModal").hidden = false;
}

function registerServiceWorkerAndPwa() {
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = document.getElementById("installAppBtn");
    if (btn) btn.hidden = false;
  });
}

async function triggerPwaInstall() {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    try { await deferredInstallPrompt.userChoice; } catch {}
    deferredInstallPrompt = null;
    const btn = document.getElementById("installAppBtn");
    if (btn) btn.hidden = true;
    return;
  }
  openInstallGuideModal();
}

function openInstallGuideModal() {
  const box = document.getElementById("installGuideBody");
  if (box) {
    box.innerHTML = `
      <div class="guide-lang-grid">
        <div class="guide-card">
          <h4>සිංහල — PC &amp; Mobile Install උපදෙස්</h4>
          <ol>
            <li><strong>Windows PC:</strong> Folder එක extract කර <code>Nexora.exe</code> හෝ <code>Install Desktop Shortcut.bat</code> run කරන්න.</li>
            <li><strong>Android Phone:</strong> Chrome browser එකෙන් app link එක open කරලා <code>⋮ → Install app / Add to Home screen</code> click කරන්න.</li>
            <li><strong>iPhone:</strong> Safari වලින් open කරලා <code>Share (↑) → Add to Home Screen</code> click කරන්න.</li>
            <li><strong>ආරක්ෂාව (Security):</strong> <em>Settings &amp; Backup → Security &amp; Google Login</em> වලින් <strong>PIN Lock</strong> හෝ <strong>Google Sign-In</strong> (Firebase Web API Key + Auth Domain) සක්‍රීය කරන්න.</li>
            <li><strong>මාස අවසාන Gmail + PDF:</strong> <em>Settings → Month-End Gmail Report</em> වල ඔබේ Gmail එක දාන්න. මාසය අවසානයේදී Totals, Completed Jobs, අයවීමට ඇති මුදල් සහ PDF එක Gmail වෙත යැවිය හැක.</li>
          </ol>
        </div>
        <div class="guide-card">
          <h4>English — PC &amp; Mobile Install Guide</h4>
          <ol>
            <li><strong>Windows PC:</strong> Extract the folder and run <code>Nexora.exe</code> (or <code>Install Desktop Shortcut.bat</code> to add a Desktop icon).</li>
            <li><strong>Android Phone:</strong> Open the web URL in Chrome and tap <code>⋮ → Install app</code> (or <em>Add to Home screen</em>).</li>
            <li><strong>iPhone (iOS):</strong> Open in Safari and tap <code>Share (↑) → Add to Home Screen</code>.</li>
            <li><strong>Security &amp; Google Login:</strong> Open <em>Settings &amp; Backup → Security &amp; Google Login</em> to set an offline <strong>App PIN Lock</strong> or connect <strong>Google Sign-In</strong> (Firebase Web API Key + Auth Domain + Authorized Domains).</li>
            <li><strong>Month-End Gmail &amp; PDF:</strong> Enter your Gmail in <em>Settings → Month-End Gmail &amp; PDF Report</em>. Optionally add the free Google Apps Script URL (<code>MonthlyMailer.gs</code>) for automatic PDF email delivery.</li>
          </ol>
        </div>
      </div>
    `;
  }
  document.getElementById("installGuideModal").hidden = false;
}

function buildHomeWebLink(viewOnly = false) {
  const baseUrl = (cloudConfig.webUrl || "").trim() || (location.protocol.startsWith("https") ? `${location.origin}${location.pathname}` : "");
  if (!baseUrl || !cloudConfig.dbUrl) return "";
  const cfgPayload = {
    dbUrl: cloudConfig.dbUrl,
    channel: cloudConfig.channel,
    auth: cloudConfig.auth,
    webUrl: baseUrl,
    ...(viewOnly ? { viewOnly: true } : {})
  };
  const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(cfgPayload))));
  return `${baseUrl}${viewOnly ? "#view=" : "#cloud="}${encoded}`;
}

function copyHomeWebLink() {
  if (isViewOnly()) return;
  const link = buildHomeWebLink(false);
  if (!link) {
    showToast("Enter Firebase URL & Hosted Web URL first!");
    return;
  }
  copyText(link);
}

function copyViewOnlyWebLink() {
  if (isViewOnly()) return;
  const link = buildHomeWebLink(true);
  if (!link) {
    showToast("Enter Firebase URL & Hosted Web URL first!");
    return;
  }
  copyText(link);
}

function disconnectCloud() {
  if (isViewOnly()) return;
  saveCloudConfig({ dbUrl: "", channel: "vh-engineering", auth: "", webUrl: "", viewOnly: false });
  if (cloudSseSource) {
    try { cloudSseSource.close(); } catch {}
    cloudSseSource = null;
  }
  renderSettingsForm();
  showToast("Cloud sync disconnected.");
}

// Mobile Connect Modal
function openMobileAddModal() {
  if (isViewOnly()) return;
  document.getElementById("mobileAddModal").hidden = false;
}

function openMobileMoreModal() {
  document.getElementById("mobileMoreModal").hidden = false;
}

async function openMobileConnectModal() {
  if (isViewOnly()) return;
  document.getElementById("mobileModal").hidden = false;
  await refreshNetworkInfo();
}

async function refreshNetworkInfo() {
  const box = document.getElementById("mobileUrlsBox");
  const homeBox = document.getElementById("homeWebLinkBox");

  if (homeBox) {
    const link = buildHomeWebLink(false);
    const viewLink = buildHomeWebLink(true);
    if (link) {
      homeBox.innerHTML = `
        <div style="font-size:12px; font-weight:700; margin-bottom:2px;">Full Access (Edit &amp; Add):</div>
        <div class="mobile-url-row">
          <span>${escapeHtml(link)}</span>
          <button type="button" class="btn btn-sm btn-success" onclick="copyHomeWebLink()">Copy</button>
        </div>
        <div style="font-size:12px; font-weight:700; margin-top:8px; margin-bottom:2px;">View-Only (Jobs &amp; Home Deposit Only):</div>
        <div class="mobile-url-row">
          <span>${escapeHtml(viewLink)}</span>
          <button type="button" class="btn btn-sm btn-accent" onclick="copyViewOnlyWebLink()">Copy</button>
        </div>
      `;
    } else {
      homeBox.innerHTML = `<div class="text-muted">Configure <strong>Cloud Sync</strong> in Settings (Firebase URL + GitHub Pages URL) to view &amp; update from Home anywhere.</div>`;
    }
  }

  if (!desktopMode) {
    box.innerHTML = `<div class="text-muted">Launch via <strong>Nexora.exe</strong> on the PC to enable Wi-Fi connection.</div>`;
    return;
  }
  box.innerHTML = `<div class="text-muted">Loading...</div>`;
  try {
    const res = await fetch("/api/network-info");
    const info = await res.json();
    const urls = [...(info.urls || [])];
    if (info.host && info.port) {
      urls.push(`http://${info.host}:${info.port}/`);
    }
    if (urls.length === 0) {
      box.innerHTML = `<div class="text-muted">No active Wi-Fi / LAN network detected.</div>`;
      return;
    }
    box.innerHTML = urls
      .map(
        (u) => `
        <div class="mobile-url-row">
          <span>${escapeHtml(u)}</span>
          <button type="button" class="btn btn-sm btn-primary" onclick="copyText('${escapeHtml(u)}')">Copy</button>
        </div>
      `
      )
      .join("");
  } catch {
    box.innerHTML = `<div class="text-muted">Could not read network address.</div>`;
  }
}

function copyText(txt) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(() => showToast("Copied: " + txt));
  } else {
    showToast(txt);
  }
}

// Modals: Jobs
function toggleJobSelection(jobId, checked) {
  if (checked) selectedJobIds.add(jobId);
  else selectedJobIds.delete(jobId);
  updateSelectedJobsToolbar();
}

function toggleSelectAllJobs(checked) {
  document.querySelectorAll("#jobsTableBody .job-row-check").forEach((cb) => {
    cb.checked = checked;
  });
  if (checked) {
    document.querySelectorAll("#jobsTableBody .job-row-check").forEach((cb) => {
      const m = (cb.getAttribute("onchange") || "").match(/'([^']+)'/);
      if (m) selectedJobIds.add(m[1]);
    });
  } else {
    selectedJobIds.clear();
  }
  updateSelectedJobsToolbar();
}

function updateSelectedJobsToolbar() {
  const btn = document.getElementById("invoiceSelectedJobsBtn");
  const countEl = document.getElementById("selectedJobsCount");
  if (!btn || !countEl) return;
  const count = selectedJobIds.size;
  countEl.textContent = String(count);
  btn.hidden = isViewOnly() || count === 0;
}

function setJobDateOffset(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const str = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const el = document.getElementById("jobDate");
  if (el) el.value = str;
}

function populateJobCustomerList() {
  const dl = document.getElementById("jobCustomerList");
  if (!dl) return;
  const seen = new Set();
  const names = [];
  [...state.jobs, ...state.docs].forEach((rec) => {
    const c = (rec.customer || "").trim();
    if (c && !seen.has(c.toLowerCase())) {
      seen.add(c.toLowerCase());
      names.push(c);
    }
  });
  dl.innerHTML = names.map((n) => `<option value="${escapeHtml(n)}"></option>`).join("");
}

function appendLineItemRow(containerId, item, onChangeFnName) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const row = document.createElement("div");
  row.className = "doc-item-row";
  row.innerHTML = `
    <input type="text" class="di-desc" placeholder="${escapeHtml(t("itemDescPlaceholder"))}" value="${escapeHtml(item.description || "")}" required />
    <input type="number" class="di-qty" min="0.01" step="0.01" placeholder="${escapeHtml(t("qtyPlaceholder"))}" value="${item.qty ?? 1}" required />
    <input type="number" class="di-price" min="0" step="0.01" placeholder="${escapeHtml(t("unitPricePlaceholder"))}" value="${item.unitPrice ?? ""}" required />
    <div class="doc-item-total">${formatMoney((Number(item.qty) || 0) * (Number(item.unitPrice) || 0))}</div>
    <button type="button" class="btn btn-sm btn-danger-outline" onclick="this.parentElement.remove(); ${onChangeFnName}();">&times;</button>
  `;
  row.querySelectorAll("input").forEach((inp) => inp.addEventListener("input", window[onChangeFnName]));
  container.appendChild(row);
  window[onChangeFnName]();
}

function addJobItemRow(item = { description: "", qty: 1, unitPrice: "" }) {
  appendLineItemRow("jobItemsContainer", item, "updateJobPriceFromItems");
}

function updateJobPriceFromItems() {
  const rows = document.querySelectorAll("#jobItemsContainer .doc-item-row");
  const priceEl = document.getElementById("jobPrice");
  if (!priceEl) return;
  if (rows.length === 0) {
    priceEl.readOnly = false;
    return;
  }
  let total = 0;
  rows.forEach((row) => {
    const q = parseFloat(row.querySelector(".di-qty").value) || 0;
    const p = parseFloat(row.querySelector(".di-price").value) || 0;
    const lineTotal = q * p;
    row.querySelector(".doc-item-total").textContent = formatMoney(lineTotal);
    total += lineTotal;
  });
  priceEl.readOnly = true;
  priceEl.value = total.toFixed(2);
}

function collectLineItems(containerId) {
  const items = [];
  document.querySelectorAll(`#${containerId} .doc-item-row`).forEach((row) => {
    const desc = row.querySelector(".di-desc").value.trim();
    const qty = parseFloat(row.querySelector(".di-qty").value) || 0;
    const unitPrice = parseFloat(row.querySelector(".di-price").value) || 0;
    if (desc) items.push({ description: desc, qty, unitPrice });
  });
  return items;
}

function openJobDetailModal(jobId) {
  const job = state.jobs.find((j) => j.id === jobId);
  if (!job) return;
  const viewOnly = isViewOnly();
  const price = Number(job.price) || 0;
  const paid = getJobPaidTotal(job.id);
  const balance = Math.max(0, price - paid);
  const isPaid = price > 0 && balance === 0;
  const payments = state.income.filter((i) => i.jobId === job.id).sort((a, b) => b.date.localeCompare(a.date));
  const items = Array.isArray(job.items) ? job.items : [];

  const titleEl = document.getElementById("jobDetailModalTitle");
  if (titleEl) titleEl.textContent = job.title || t("jobDetailTitle");

  const itemsHtml = items.length
    ? `
      <div class="job-detail-sec">
        <strong>${escapeHtml(t("docItemsTitle"))}</strong>
        <div class="job-detail-items">
          ${items
            .map((it) => {
              const q = Number(it.qty) || 0;
              const p = Number(it.unitPrice) || 0;
              return `<div class="jd-item-row"><span>${escapeHtml(it.description)} (${q} × ${formatMoney(p)})</span><strong>${formatMoney(q * p)}</strong></div>`;
            })
            .join("")}
        </div>
      </div>`
    : "";

  const paymentsHtml = payments.length
    ? `
      <div class="job-detail-sec">
        <strong>${escapeHtml(t("navIncome"))} (${payments.length})</strong>
        <div class="job-detail-items">
          ${payments
            .map(
              (p) =>
                `<div class="jd-item-row"><span>${escapeHtml(p.date)} · ${escapeHtml(tEnum(p.method || "Cash"))}</span><strong class="text-positive">+${formatMoney(p.amount)}</strong></div>`
            )
            .join("")}
        </div>
      </div>`
    : "";

  const body = document.getElementById("jobDetailBody");
  if (!body) return;
  body.innerHTML = `
    <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
      ${renderJobStatusControl(job, viewOnly)}
      ${isPaid ? `<span class="badge badge-paid-tick">${escapeHtml(t("paidTickBadge"))}</span>` : ""}
      ${!viewOnly && job.hideFromHome ? `<span class="badge badge-hidden-home">${escapeHtml(t("hiddenOnHomeTag"))}</span>` : ""}
      <span class="today-date-pill">${escapeHtml(job.date)}</span>
    </div>

    <div class="job-detail-meta">
      <div><span class="text-muted">${escapeHtml(t("colCustomer"))}:</span> <strong>${escapeHtml(job.customer || "-")}</strong></div>
      ${job.phone ? `<div><span class="text-muted">${escapeHtml(t("customerPhone"))}:</span> <a href="tel:${escapeHtml(job.phone)}">${escapeHtml(job.phone)}</a></div>` : ""}
    </div>

    <div class="home-summary-bar" style="margin-bottom:0;">
      <div class="home-sum-card">
        <span>${escapeHtml(t("colJobPrice"))}</span>
        <strong>${formatMoney(price)}</strong>
      </div>
      <div class="home-sum-card">
        <span>${escapeHtml(t("colPaid"))}</span>
        <strong class="text-positive">${formatMoney(paid)}</strong>
      </div>
      <div class="home-sum-card">
        <span>${escapeHtml(t("colBalance"))}</span>
        <strong class="${balance > 0 ? "text-negative" : "text-positive"}">${formatMoney(balance)}</strong>
      </div>
    </div>

    ${itemsHtml}
    ${paymentsHtml}
    ${job.notes ? `<div class="job-detail-sec"><strong>${escapeHtml(t("notesLabel"))}</strong><p style="margin:4px 0 0;">${escapeHtml(job.notes)}</p></div>` : ""}

    <div class="modal-footer" style="flex-wrap:wrap;">
      ${viewOnly ? "" : `
        <button type="button" class="btn btn-success" onclick="closeModal('jobDetailModal'); openIncomeModalForJob('${job.id}');">+ ${escapeHtml(t("btnPay"))}</button>
        <button type="button" class="btn btn-accent" onclick="closeModal('jobDetailModal'); openJobModalForCustomer('${job.id}');">${escapeHtml(t("btnSameCustJob"))}</button>
        <button type="button" class="btn btn-primary" onclick="closeModal('jobDetailModal'); createInvoiceFromJobs(['${job.id}']);">${escapeHtml(t("btnInvoice"))}</button>
        <button type="button" class="btn btn-ghost" onclick="closeModal('jobDetailModal'); openJobModal('${job.id}');">${escapeHtml(t("btnEdit"))}</button>
      `}
      <button type="button" class="btn btn-ghost" onclick="closeModal('jobDetailModal')">${escapeHtml(t("closeBtn"))}</button>
    </div>
  `;
  document.getElementById("jobDetailModal").hidden = false;
}

function openJobModal(editId = null, prefillCustomer = null) {
  if (isViewOnly()) return;
  const form = document.getElementById("jobForm");
  form.reset();
  populateLocalizedSelects();
  populateJobCustomerList();
  const itemsBox = document.getElementById("jobItemsContainer");
  if (itemsBox) itemsBox.innerHTML = "";
  const paidCheckEl = document.getElementById("jobPaidNow");
  const paidMethodEl = document.getElementById("jobPaidMethod");
  const hideHomeEl = document.getElementById("jobHideFromHome");
  const sameCustBtn = document.getElementById("saveAddSameCustBtn");
  if (editId) {
    const job = state.jobs.find((j) => j.id === editId);
    if (!job) return;
    document.getElementById("jobId").value = job.id;
    document.getElementById("jobDate").value = job.date;
    document.getElementById("jobStatus").value = job.status || "Pending";
    document.getElementById("jobTitle").value = job.title || "";
    document.getElementById("jobCustomer").value = job.customer || "";
    document.getElementById("jobPhone").value = job.phone || "";
    if (Array.isArray(job.items) && job.items.length > 0) {
      job.items.forEach((it) => addJobItemRow(it));
    } else {
      updateJobPriceFromItems();
      document.getElementById("jobPrice").value = job.price;
    }
    document.getElementById("jobNotes").value = job.notes || "";
    const price = Number(job.price) || 0;
    const paid = getJobPaidTotal(job.id);
    if (paidCheckEl) paidCheckEl.checked = price > 0 && paid >= price;
    if (paidMethodEl) paidMethodEl.value = "Cash";
    if (hideHomeEl) hideHomeEl.checked = Boolean(job.hideFromHome);
    if (sameCustBtn) sameCustBtn.hidden = true;
  } else {
    document.getElementById("jobId").value = "";
    document.getElementById("jobDate").value = (prefillCustomer && prefillCustomer.date) || getTodayStr();
    document.getElementById("jobStatus").value = "Pending";
    if (prefillCustomer) {
      document.getElementById("jobCustomer").value = prefillCustomer.customer || "";
      document.getElementById("jobPhone").value = prefillCustomer.phone || "";
    }
    updateJobPriceFromItems();
    if (paidCheckEl) paidCheckEl.checked = false;
    if (paidMethodEl) paidMethodEl.value = "Cash";
    if (hideHomeEl) hideHomeEl.checked = false;
    if (sameCustBtn) sameCustBtn.hidden = false;
  }
  document.getElementById("jobModal").hidden = false;
}

function openJobModalForCustomer(jobId) {
  if (isViewOnly()) return;
  const job = state.jobs.find((j) => j.id === jobId);
  if (!job) return;
  openJobModal(null, { customer: job.customer || "", phone: job.phone || "", date: getTodayStr() });
}

function createInvoiceFromJobs(jobIds) {
  if (isViewOnly()) return;
  const jobs = (jobIds || []).map((id) => state.jobs.find((j) => j.id === id)).filter(Boolean);
  if (jobs.length === 0) return;

  const first = jobs[0];
  const multi = jobs.length > 1;
  const items = [];
  let totalPaid = 0;

  jobs.forEach((j) => {
    totalPaid += getJobPaidTotal(j.id);
    if (Array.isArray(j.items) && j.items.length > 0) {
      j.items.forEach((it) => {
        items.push({
          description: multi ? `${j.title} — ${it.description}` : it.description,
          qty: Number(it.qty) || 1,
          unitPrice: Number(it.unitPrice) || 0
        });
      });
    } else {
      items.push({
        description: j.title,
        qty: 1,
        unitPrice: Number(j.price) || 0
      });
    }
  });

  const subtotal = items.reduce((s, it) => s + it.qty * it.unitPrice, 0);
  const inv = {
    id: uid("doc"),
    type: "Invoice",
    number: nextDocNumber("Invoice"),
    date: getTodayStr(),
    dueDate: "",
    customer: first.customer || "Walk-in Customer",
    phone: first.phone || "",
    address: "",
    status: totalPaid >= subtotal && subtotal > 0 ? "Paid" : "Sent",
    discount: 0,
    paid: totalPaid,
    notes: "",
    items
  };

  state.docs.push(inv);
  selectedJobIds.clear();
  const selAll = document.getElementById("jobsSelectAll");
  if (selAll) selAll.checked = false;
  saveState();
  switchTab("docs");
  renderDocPreview(inv.id);
  showToast(`Created ${inv.number}`);
}

function createInvoiceFromSelectedJobs() {
  if (selectedJobIds.size === 0) return;
  createInvoiceFromJobs(Array.from(selectedJobIds));
}

function deleteJob(id) {
  if (isViewOnly()) return;
  if (!confirm("Delete this job?")) return;
  state.jobs = state.jobs.filter((j) => j.id !== id);
  state.income = state.income.map((i) => (i.jobId === id ? { ...i, jobId: "" } : i));
  saveState();
  renderAll();
}

// Modals: Income
function populateJobSelect(selectedJobId = "") {
  const sel = document.getElementById("incomeJobId");
  const sorted = [...state.jobs].sort((a, b) => b.date.localeCompare(a.date));
  sel.innerHTML =
    `<option value="">— ${escapeHtml(t("notLinkedOption"))} —</option>` +
    sorted
      .map((j) => {
        const bal = Math.max(0, (Number(j.price) || 0) - getJobPaidTotal(j.id));
        return `<option value="${j.id}">${escapeHtml(j.date)} | ${escapeHtml(j.title)} (${escapeHtml(j.customer || "-")}) - ${formatMoney(bal)}</option>`;
      })
      .join("");
  sel.value = selectedJobId || "";
}

function openIncomeModal(editId = null) {
  if (isViewOnly()) return;
  const form = document.getElementById("incomeForm");
  form.reset();
  populateLocalizedSelects();
  if (editId) {
    const inc = state.income.find((i) => i.id === editId);
    if (!inc) return;
    populateJobSelect(inc.jobId || "");
    document.getElementById("incomeId").value = inc.id;
    document.getElementById("incomeDate").value = inc.date;
    document.getElementById("incomeMethod").value = inc.method || "Cash";
    document.getElementById("incomeDesc").value = inc.description || "";
    document.getElementById("incomeCustomer").value = inc.customer || "";
    document.getElementById("incomeAmount").value = inc.amount;
    document.getElementById("incomeNotes").value = inc.notes || "";
  } else {
    populateJobSelect("");
    document.getElementById("incomeId").value = "";
    document.getElementById("incomeDate").value = getTodayStr();
    document.getElementById("incomeMethod").value = "Cash";
  }
  document.getElementById("incomeModal").hidden = false;
}

function openIncomeModalForJob(jobId) {
  if (isViewOnly()) return;
  const job = state.jobs.find((j) => j.id === jobId);
  if (!job) return;
  openIncomeModal();
  document.getElementById("incomeJobId").value = job.id;
  document.getElementById("incomeDesc").value = job.title;
  document.getElementById("incomeCustomer").value = job.customer || "";
  const bal = Math.max(0, (Number(job.price) || 0) - getJobPaidTotal(job.id));
  if (bal > 0) document.getElementById("incomeAmount").value = bal.toFixed(2);
}

function deleteIncome(id) {
  if (isViewOnly()) return;
  if (!confirm("Delete this payment record?")) return;
  state.income = state.income.filter((i) => i.id !== id);
  saveState();
  renderAll();
}

// Modals: Expenses
function openExpenseModal(editId = null) {
  if (isViewOnly()) return;
  const form = document.getElementById("expenseForm");
  form.reset();
  populateLocalizedSelects();
  if (editId) {
    const exp = state.expenses.find((e) => e.id === editId);
    if (!exp) return;
    document.getElementById("expenseId").value = exp.id;
    document.getElementById("expenseDate").value = exp.date;
    document.getElementById("expenseMethod").value = exp.method || "Cash";
    document.getElementById("expenseDesc").value = exp.description || "";
    document.getElementById("expenseCategory").value = exp.category || "Materials & Parts";
    document.getElementById("expenseAmount").value = exp.amount;
    document.getElementById("expenseNotes").value = exp.notes || "";
  } else {
    document.getElementById("expenseId").value = "";
    document.getElementById("expenseDate").value = getTodayStr();
    document.getElementById("expenseMethod").value = "Cash";
    document.getElementById("expenseCategory").value = "Materials & Parts";
  }
  document.getElementById("expenseModal").hidden = false;
}

function deleteExpense(id) {
  if (isViewOnly()) return;
  if (!confirm("Delete this expense record?")) return;
  state.expenses = state.expenses.filter((e) => e.id !== id);
  saveState();
  renderAll();
}

// Modals: Home Deposit / Cash Out
function openHomeModal(editId = null, defaultType = "deposit") {
  if (isViewOnly()) return;
  const form = document.getElementById("homeForm");
  form.reset();
  populateLocalizedSelects();
  const typeEl = document.getElementById("homeEntryType");
  const titleEl = document.getElementById("homeModalTitle");
  if (editId) {
    const item = state.homeDeposits.find((h) => h.id === editId);
    if (!item) return;
    const entryType = item.entryType === "cashout" ? "cashout" : "deposit";
    document.getElementById("homeId").value = item.id;
    if (typeEl) typeEl.value = entryType;
    if (titleEl) titleEl.textContent = entryType === "cashout" ? t("addHomeCashOutBtn") : t("addHomeBtn");
    document.getElementById("homeDate").value = item.date;
    document.getElementById("homeMethod").value = item.method || "Cash";
    document.getElementById("homeDesc").value = item.description || "";
    document.getElementById("homeRecipient").value = item.recipient || "";
    document.getElementById("homeAmount").value = item.amount;
    document.getElementById("homeNotes").value = item.notes || "";
  } else {
    const entryType = defaultType === "cashout" ? "cashout" : "deposit";
    document.getElementById("homeId").value = "";
    if (typeEl) typeEl.value = entryType;
    if (titleEl) titleEl.textContent = entryType === "cashout" ? t("addHomeCashOutBtn") : t("addHomeBtn");
    document.getElementById("homeDate").value = getTodayStr();
    document.getElementById("homeMethod").value = "Cash";
  }
  document.getElementById("homeModal").hidden = false;
}

function deleteHome(id) {
  if (isViewOnly()) return;
  if (!confirm("Delete this home deposit record?")) return;
  state.homeDeposits = state.homeDeposits.filter((h) => h.id !== id);
  saveState();
  renderAll();
}

// Modals: Quotation / Invoice
function nextDocNumber(type) {
  const prefix = type === "Invoice" ? "INV" : "QT";
  const year = new Date().getFullYear();
  const count = state.docs.filter((d) => d.type === type).length + 1;
  return `${prefix}-${year}-${String(count).padStart(3, "0")}`;
}

function addDocItemRow(item = { description: "", qty: 1, unitPrice: "" }) {
  appendLineItemRow("docItemsContainer", item, "updateDocTotalPreview");
}

function updateDocTotalPreview() {
  let subtotal = 0;
  document.querySelectorAll("#docItemsContainer .doc-item-row").forEach((row) => {
    const q = parseFloat(row.querySelector(".di-qty").value) || 0;
    const p = parseFloat(row.querySelector(".di-price").value) || 0;
    const lineTotal = q * p;
    row.querySelector(".doc-item-total").textContent = formatMoney(lineTotal);
    subtotal += lineTotal;
  });
  const discount = parseFloat(document.getElementById("docDiscount").value) || 0;
  const grand = Math.max(0, subtotal - discount);
  document.getElementById("docGrandTotalPreview").textContent = formatMoney(grand);
}

function openDocModal(editId = null, defaultType = "Quotation") {
  if (isViewOnly()) return;
  const form = document.getElementById("docForm");
  form.reset();
  populateLocalizedSelects();
  const container = document.getElementById("docItemsContainer");
  container.innerHTML = "";

  if (editId) {
    const doc = state.docs.find((d) => d.id === editId);
    if (!doc) return;
    document.getElementById("docId").value = doc.id;
    document.getElementById("docType").value = doc.type || "Quotation";
    document.getElementById("docNumber").value = doc.number || "";
    document.getElementById("docStatus").value = doc.status || "Draft";
    document.getElementById("docDate").value = doc.date || getTodayStr();
    document.getElementById("docDueDate").value = doc.dueDate || "";
    document.getElementById("docCustomer").value = doc.customer || "";
    document.getElementById("docPhone").value = doc.phone || "";
    document.getElementById("docAddress").value = doc.address || "";
    document.getElementById("docDiscount").value = doc.discount || 0;
    document.getElementById("docPaid").value = doc.paid || 0;
    document.getElementById("docNotes").value = doc.notes || "";
    (doc.items && doc.items.length ? doc.items : [{ description: "", qty: 1, unitPrice: "" }]).forEach((it) =>
      addDocItemRow(it)
    );
  } else {
    document.getElementById("docId").value = "";
    document.getElementById("docType").value = defaultType;
    document.getElementById("docNumber").value = nextDocNumber(defaultType);
    document.getElementById("docStatus").value = "Draft";
    document.getElementById("docDate").value = getTodayStr();
    document.getElementById("docDiscount").value = 0;
    document.getElementById("docPaid").value = 0;
    addDocItemRow();
  }
  updateDocTotalPreview();
  document.getElementById("docModal").hidden = false;
}

function convertQuotationToInvoice(docId) {
  const q = state.docs.find((d) => d.id === docId);
  if (!q) return;
  const inv = {
    ...q,
    id: uid("doc"),
    type: "Invoice",
    number: nextDocNumber("Invoice"),
    date: getTodayStr(),
    status: "Sent",
    items: (q.items || []).map((it) => ({ ...it }))
  };
  state.docs.push(inv);
  saveState();
  renderAll();
  renderDocPreview(inv.id);
  showToast(`Created ${inv.number}`);
}

function createJobFromDoc(docId) {
  const doc = state.docs.find((d) => d.id === docId);
  if (!doc) return;
  const totals = calcDocTotals(doc);
  const title = (doc.items || []).map((i) => i.description).filter(Boolean).join(", ") || doc.number;
  state.jobs.push({
    id: uid("job"),
    date: doc.date || getTodayStr(),
    title,
    customer: doc.customer || "",
    phone: doc.phone || "",
    price: totals.grandTotal,
    status: "Pending",
    notes: `${doc.type} ${doc.number}`
  });
  saveState();
  renderAll();
  showToast("Added to Jobs!");
}

function deleteDoc(id) {
  if (isViewOnly()) return;
  if (!confirm("Delete this document?")) return;
  state.docs = state.docs.filter((d) => d.id !== id);
  if (activePreviewDocId === id) closeDocPreview();
  saveState();
  renderAll();
}

function closeModal(id) {
  document.getElementById(id).hidden = true;
}

// PDF Generation helper (for Monthly Report AND Quotations/Invoices)
async function exportHtmlElementToPdf(innerHtml, fileNamePrefix) {
  const fullHtml = `<!DOCTYPE html>
<html lang="${state.settings.lang === "si" ? "si" : "en"}">
<head>
  <meta charset="UTF-8" />
  <link rel="stylesheet" href="${location.origin}/styles.css" />
  <style>
    body { background: #fff !important; margin: 0; padding: 0; }
    .a4-sheet { border: none !important; box-shadow: none !important; padding: 0 !important; max-width: none !important; }
  </style>
</head>
<body>
  ${innerHtml}
</body>
</html>`;

  showToast("Generating PDF...");
  const res = await fetch(`/api/pdf?name=${encodeURIComponent(fileNamePrefix)}`, {
    method: "POST",
    headers: { "Content-Type": "text/html; charset=utf-8" },
    body: fullHtml
  });
  if (!res.ok) throw new Error("PDF export failed");
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${fileNamePrefix}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast("PDF downloaded & saved to Reports folder!");
}

function printMonthlyReport() {
  document.body.classList.remove("printing-doc");
  switchTab("report");
  renderReport();
  const prevTitle = document.title;
  const periodSlug = selectedMonth === "all" ? "All-Time" : selectedMonth;
  document.title = `${state.settings.companyName || "VH-Engineering"}_Monthly-Report_${periodSlug}`;
  setTimeout(() => {
    window.print();
    document.title = prevTitle;
  }, 150);
}

async function downloadMonthlyPdf() {
  switchTab("report");
  renderReport();
  if (!desktopMode) {
    printMonthlyReport();
    return;
  }
  const periodSlug = selectedMonth === "all" ? "All-Time" : selectedMonth;
  const reportEl = document.getElementById("printableReport");
  try {
    await exportHtmlElementToPdf(reportEl.outerHTML, `VH-Engineering-Report-${periodSlug}`);
  } catch {
    printMonthlyReport();
  }
}

function openReportsFolder() {
  if (!desktopMode) return;
  fetch("/api/open-reports", { method: "POST" }).catch(() => {});
}

// CSV Export
function exportCsv(kind) {
  let headers = [];
  let rows = [];
  if (kind === "jobs") {
    headers = ["Date", "Work Description", "Customer", "Phone", "Status", "Job Price", "Paid", "Balance", "Notes"];
    rows = state.jobs.filter((j) => matchesMonth(j.date)).map((j) => {
      const price = Number(j.price) || 0;
      const paid = getJobPaidTotal(j.id);
      return [j.date, j.title, j.customer || "", j.phone || "", j.status, price.toFixed(2), paid.toFixed(2), Math.max(0, price - paid).toFixed(2), j.notes || ""];
    });
  } else if (kind === "income") {
    headers = ["Date", "Description", "Customer", "Method", "Amount", "Notes"];
    rows = state.income.filter((i) => matchesMonth(i.date)).map((i) => [
      i.date, i.description, i.customer || "", i.method || "Cash", (Number(i.amount) || 0).toFixed(2), i.notes || ""
    ]);
  } else if (kind === "expenses") {
    headers = ["Date", "Description", "Category", "Method", "Amount", "Notes"];
    rows = state.expenses.filter((e) => matchesMonth(e.date)).map((e) => [
      e.date, e.description, e.category || "Other", e.method || "Cash", (Number(e.amount) || 0).toFixed(2), e.notes || ""
    ]);
  } else if (kind === "home") {
    headers = ["Date", "Type", "Description", "Given To", "Method", "Amount", "Notes"];
    rows = state.homeDeposits.filter((h) => matchesMonth(h.date)).map((h) => [
      h.date,
      h.entryType === "cashout" ? "Cash Out" : "Home Deposit",
      h.description,
      h.recipient || "",
      h.method || "Cash",
      (Number(h.amount) || 0).toFixed(2),
      h.notes || ""
    ]);
  }

  const csvCell = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
  const csvContent = "\uFEFF" + [headers, ...rows].map((r) => r.map(csvCell).join(",")).join("\n");
  const safeSlug = (state.settings.companyName || "My-Business").replace(/[^a-zA-Z0-9_-]+/g, "-");
  downloadBlob(csvContent, `${safeSlug}_${kind}_${selectedMonth}.csv`, "text/csv;charset=utf-8;");
}

function downloadBlob(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

const AUTO_BACKUP_KEY = "vh_auto_backups_v1";
const AUTO_BACKUP_META_KEY = "vh_auto_backup_meta_v1";

function loadAutoBackups() {
  try {
    const raw = localStorage.getItem(AUTO_BACKUP_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function getBackupSummaryText(dataObj) {
  const j = Array.isArray(dataObj.jobs) ? dataObj.jobs.length : 0;
  const i = Array.isArray(dataObj.income) ? dataObj.income.length : 0;
  const e = Array.isArray(dataObj.expenses) ? dataObj.expenses.length : 0;
  const h = Array.isArray(dataObj.homeDeposits) ? dataObj.homeDeposits.length : 0;
  return `${j} Jobs · ${i} In · ${e} Exp · ${h} Home`;
}

function maybeAutoDownloadDailyBackup() {
  if (isViewOnly() || !state.settings || !state.settings.autoBackupDownload || !hasAnyRecords(state)) return;
  try {
    const rawMeta = localStorage.getItem(AUTO_BACKUP_META_KEY);
    const meta = rawMeta ? JSON.parse(rawMeta) : {};
    const today = getTodayStr();
    if (meta.lastDownloadDate === today) return;
    meta.lastDownloadDate = today;
    localStorage.setItem(AUTO_BACKUP_META_KEY, JSON.stringify(meta));
    exportBackupJson();
  } catch {}
}

function saveAutoBackupSnapshot(force = false, reason = "Auto") {
  if (isViewOnly() || !hasAnyRecords(state)) return false;
  if (!force && state.settings && state.settings.autoBackup === false) return false;
  const list = loadAutoBackups();
  const now = Date.now();
  const today = getTodayStr();
  const summary = getBackupSummaryText(state);
  const latest = list[0];

  if (!force && latest) {
    const elapsed = now - (Number(latest.ts) || 0);
    if (elapsed < 300000 && latest.date === today) {
      maybeAutoDownloadDailyBackup();
      return false;
    }
    if (latest.summary === summary && latest.date === today && elapsed < 3600000) {
      maybeAutoDownloadDailyBackup();
      return false;
    }
  }

  const snap = {
    ts: now,
    date: today,
    timeLabel: new Date(now).toLocaleString(),
    reason,
    summary,
    data: JSON.parse(JSON.stringify(state))
  };
  const next = [snap, ...list].slice(0, 10);
  while (next.length > 0) {
    try {
      localStorage.setItem(AUTO_BACKUP_KEY, JSON.stringify(next));
      break;
    } catch {
      next.pop();
    }
  }
  renderAutoBackupsList();
  maybeAutoDownloadDailyBackup();
  return true;
}

async function saveAutoBackupNow() {
  if (isViewOnly()) return;
  saveAutoBackupSnapshot(true, "Manual");
  if (desktopMode) {
    try { await fetch("/api/backup-now", { method: "POST" }); } catch {}
  }
  showToast("Auto-Backup saved!");
}

function restoreAutoBackup(idx) {
  if (isViewOnly()) return;
  const list = loadAutoBackups();
  const snap = list[idx];
  if (!snap || !snap.data) return;
  if (!confirm(`Restore backup from ${snap.timeLabel || snap.date} (${snap.summary})?`)) return;
  saveAutoBackupSnapshot(true, "Before Restore");
  state = normalizeState(snap.data);
  saveState();
  applyLanguage();
  applyViewOnlyMode();
  renderAll();
  showToast("Auto-Backup restored!");
}

function downloadAutoBackup(idx) {
  const list = loadAutoBackups();
  const snap = list[idx];
  if (!snap || !snap.data) return;
  const safeSlug = ((snap.data.settings && snap.data.settings.companyName) || "My-Business").replace(/[^a-zA-Z0-9_-]+/g, "-");
  downloadBlob(JSON.stringify(snap.data, null, 2), `${safeSlug}-AutoBackup-${snap.date || getTodayStr()}.json`, "application/json");
}

async function openBackupsFolder() {
  if (!desktopMode) return;
  try { await fetch("/api/open-backups", { method: "POST" }); } catch {}
}

function renderAutoBackupsList() {
  const box = document.getElementById("autoBackupList");
  if (!box) return;
  const list = loadAutoBackups();
  if (list.length === 0) {
    box.innerHTML = `<div class="muted-text" style="padding:4px 0;">${escapeHtml(t("noAutoBackups"))}</div>`;
    return;
  }
  box.innerHTML = list
    .map(
      (s, idx) => `
        <div class="ab-row">
          <div class="ab-info">
            <strong>${escapeHtml(s.timeLabel || s.date)} · ${escapeHtml(s.reason || "Auto")}</strong>
            <span class="text-muted">${escapeHtml(s.summary || "")}</span>
          </div>
          <div class="ab-actions">
            <button type="button" class="btn btn-sm btn-primary" onclick="restoreAutoBackup(${idx})">${escapeHtml(t("btnRestore"))}</button>
            <button type="button" class="btn btn-sm btn-ghost" onclick="downloadAutoBackup(${idx})">.json</button>
          </div>
        </div>
      `
    )
    .join("");
}

function exportBackupJson() {
  const json = JSON.stringify(state, null, 2);
  const safeSlug = (state.settings.companyName || "My-Business").replace(/[^a-zA-Z0-9_-]+/g, "-");
  downloadBlob(json, `${safeSlug}-Backup-${getTodayStr()}.json`, "application/json");
  showToast("Backup downloaded.");
}

function loadSampleData() {
  if (isViewOnly()) return;
  if ((state.jobs.length || state.income.length || state.expenses.length || state.homeDeposits.length) &&
      !confirm("Add sample data to your current records?")) {
    return;
  }
  const m = selectedMonth === "all" ? getCurrentMonthStr() : selectedMonth;
  const j1 = uid("job");
  const j2 = uid("job");

  state.jobs.push(
    { id: j1, date: `${m}-03`, title: "Box Bar Main Gate Fabrication", customer: "Mr. Kamal Perera", phone: "077 245 8890", price: 145000, status: "Completed", notes: "16ft sliding gate" },
    { id: j2, date: `${m}-10`, title: "3-Phase Motor Rewinding", customer: "Lanka Rice Mill", phone: "071 554 1122", price: 38500, status: "Completed", notes: "" }
  );
  state.income.push(
    { id: uid("inc"), date: `${m}-03`, jobId: j1, description: "Advance — Main Gate", customer: "Mr. Kamal Perera", method: "Cash", amount: 75000, notes: "" },
    { id: uid("inc"), date: `${m}-08`, jobId: j1, description: "Final payment — Main Gate", customer: "Mr. Kamal Perera", method: "Bank Transfer", amount: 70000, notes: "" },
    { id: uid("inc"), date: `${m}-11`, jobId: j2, description: "Motor rewinding payment", customer: "Lanka Rice Mill", method: "Cash", amount: 38500, notes: "" }
  );
  state.expenses.push(
    { id: uid("exp"), date: `${m}-02`, description: "Steel Box Bars & Welding Rods", category: "Materials & Parts", method: "Cash", amount: 64200, notes: "" },
    { id: uid("exp"), date: `${m}-12`, description: "Worker Wages", category: "Labor / Salaries", method: "Cash", amount: 32000, notes: "" }
  );
  state.homeDeposits.push(
    { id: uid("home"), date: `${m}-15`, description: "Home Monthly Deposit", recipient: "Home", method: "Cash", amount: 35000, notes: "" }
  );
  state.docs.push({
    id: uid("doc"),
    type: "Quotation",
    number: nextDocNumber("Quotation"),
    date: `${m}-16`,
    dueDate: `${m}-30`,
    customer: "Sunil Hardware",
    phone: "076 882 3401",
    address: "Kandy Road",
    status: "Sent",
    discount: 2000,
    paid: 0,
    notes: "50% advance required to begin work.",
    items: [
      { description: "Factory Roof Truss Fabrication", qty: 1, unitPrice: 75000 },
      { description: "Site Welding & Installation", qty: 1, unitPrice: 19000 }
    ]
  });

  saveState();
  renderAll();
  showToast("Sample data loaded.");
}

function clearAllData() {
  if (isViewOnly()) return;
  if (!confirm("Delete ALL records?")) return;
  saveAutoBackupSnapshot(true, "Before Clear");
  const keepSettings = { ...state.settings };
  state = getDefaultData();
  state.settings = keepSettings;
  saveState();
  renderAll();
  showToast("All records cleared.");
}

function saveJobFromForm(keepSameCustomer = false) {
  const form = document.getElementById("jobForm");
  if (!form.reportValidity()) return;

  const id = document.getElementById("jobId").value;
  const items = collectLineItems("jobItemsContainer");
  const hideHomeEl = document.getElementById("jobHideFromHome");
  const payload = {
    id: id || uid("job"),
    date: document.getElementById("jobDate").value,
    status: document.getElementById("jobStatus").value,
    title: document.getElementById("jobTitle").value.trim(),
    customer: document.getElementById("jobCustomer").value.trim(),
    phone: document.getElementById("jobPhone").value.trim(),
    price: parseFloat(document.getElementById("jobPrice").value) || 0,
    notes: document.getElementById("jobNotes").value.trim(),
    hideFromHome: Boolean(hideHomeEl && hideHomeEl.checked),
    items
  };
  state.jobs = id ? state.jobs.map((j) => (j.id === id ? payload : j)) : [...state.jobs, payload];

  const paidNowEl = document.getElementById("jobPaidNow");
  if (paidNowEl && paidNowEl.checked && payload.price > 0) {
    const alreadyPaid = getJobPaidTotal(payload.id);
    const due = Math.max(0, payload.price - alreadyPaid);
    if (due > 0) {
      const methodEl = document.getElementById("jobPaidMethod");
      state.income = [
        ...state.income,
        {
          id: uid("inc"),
          date: payload.date,
          jobId: payload.id,
          description: payload.title,
          customer: payload.customer,
          method: (methodEl && methodEl.value) || "Cash",
          amount: due,
          notes: "Paid on job entry"
        }
      ];
    }
  }

  if (selectedMonth !== "all" && payload.date && !matchesMonth(payload.date)) {
    selectedMonth = payload.date.slice(0, 7);
    const mf = document.getElementById("monthFilter");
    if (mf) mf.value = selectedMonth;
  }
  if (jobTodayOnly && payload.date !== getTodayStr()) {
    jobTodayOnly = false;
    const btn = document.getElementById("jobTodayOnlyBtn");
    if (btn) btn.classList.remove("active-filter");
  }

  saveState();
  renderAll();

  if (keepSameCustomer) {
    openJobModal(null, { customer: payload.customer, phone: payload.phone, date: payload.date });
    showToast("Saved! Add next job for same customer.");
  } else {
    closeModal("jobModal");
    showToast("Saved!");
  }
}

function saveJobAndAddSameCustomer() {
  saveJobFromForm(true);
}
document.addEventListener("DOMContentLoaded", () => {
  const monthInput = document.getElementById("monthFilter");
  monthInput.value = selectedMonth;
  monthInput.addEventListener("change", () => {
    if (monthInput.value) {
      selectedMonth = monthInput.value;
      renderAll();
    }
  });

  document.getElementById("allMonthsBtn").addEventListener("click", () => {
    selectedMonth = selectedMonth === "all" ? (monthInput.value || getCurrentMonthStr()) : "all";
    renderAll();
  });

  document.getElementById("quickPdfBtn").addEventListener("click", downloadMonthlyPdf);

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.getElementById("langEnBtn").addEventListener("click", () => {
    state.settings.lang = "en";
    saveState();
    applyLanguage();
    renderAll();
  });
  document.getElementById("langSiBtn").addEventListener("click", () => {
    state.settings.lang = "si";
    saveState();
    applyLanguage();
    renderAll();
  });

  document.getElementById("jobSearch").addEventListener("input", renderJobsTable);
  document.getElementById("jobStatusFilter").addEventListener("change", renderJobsTable);
  document.getElementById("incomeSearch").addEventListener("input", renderIncomeTable);
  document.getElementById("expenseSearch").addEventListener("input", renderExpensesTable);
  document.getElementById("expenseCatFilter").addEventListener("change", renderExpensesTable);
  document.getElementById("homeSearch").addEventListener("input", renderHomeTable);
  const homeTypeFilterEl = document.getElementById("homeTypeFilter");
  if (homeTypeFilterEl) homeTypeFilterEl.addEventListener("change", renderHomeTable);
  document.getElementById("docSearch").addEventListener("input", renderDocsTable);
  document.getElementById("docTypeFilter").addEventListener("change", renderDocsTable);

  document.getElementById("docType").addEventListener("change", (e) => {
    if (!document.getElementById("docId").value) {
      document.getElementById("docNumber").value = nextDocNumber(e.target.value);
    }
  });
  document.getElementById("docDiscount").addEventListener("input", updateDocTotalPreview);

  document.getElementById("incomeJobId").addEventListener("change", (e) => {
    const j = state.jobs.find((item) => item.id === e.target.value);
    if (j) {
      if (!document.getElementById("incomeCustomer").value) document.getElementById("incomeCustomer").value = j.customer || "";
      if (!document.getElementById("incomeDesc").value) document.getElementById("incomeDesc").value = j.title;
    }
  });

  document.getElementById("jobCustomer").addEventListener("change", (e) => {
    const val = (e.target.value || "").trim().toLowerCase();
    const phoneEl = document.getElementById("jobPhone");
    if (!val || (phoneEl && phoneEl.value.trim())) return;
    const match = state.jobs.find((j) => (j.customer || "").trim().toLowerCase() === val && j.phone);
    if (match && phoneEl) phoneEl.value = match.phone;
  });

  document.getElementById("jobForm").addEventListener("submit", (e) => {
    e.preventDefault();
    saveJobFromForm(false);
  });

  document.getElementById("incomeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("incomeId").value;
    const payload = {
      id: id || uid("inc"),
      date: document.getElementById("incomeDate").value,
      method: document.getElementById("incomeMethod").value,
      jobId: document.getElementById("incomeJobId").value,
      description: document.getElementById("incomeDesc").value.trim(),
      customer: document.getElementById("incomeCustomer").value.trim(),
      amount: parseFloat(document.getElementById("incomeAmount").value) || 0,
      notes: document.getElementById("incomeNotes").value.trim()
    };
    state.income = id ? state.income.map((i) => (i.id === id ? payload : i)) : [...state.income, payload];
    saveState();
    closeModal("incomeModal");
    renderAll();
    showToast("Saved!");
  });

  document.getElementById("expenseForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("expenseId").value;
    const payload = {
      id: id || uid("exp"),
      date: document.getElementById("expenseDate").value,
      method: document.getElementById("expenseMethod").value,
      description: document.getElementById("expenseDesc").value.trim(),
      category: document.getElementById("expenseCategory").value,
      amount: parseFloat(document.getElementById("expenseAmount").value) || 0,
      notes: document.getElementById("expenseNotes").value.trim()
    };
    state.expenses = id ? state.expenses.map((x) => (x.id === id ? payload : x)) : [...state.expenses, payload];
    saveState();
    closeModal("expenseModal");
    renderAll();
    showToast("Saved!");
  });

  document.getElementById("homeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("homeId").value;
    const typeEl = document.getElementById("homeEntryType");
    const payload = {
      id: id || uid("home"),
      entryType: typeEl && typeEl.value === "cashout" ? "cashout" : "deposit",
      date: document.getElementById("homeDate").value,
      method: document.getElementById("homeMethod").value,
      description: document.getElementById("homeDesc").value.trim(),
      recipient: document.getElementById("homeRecipient").value.trim(),
      amount: parseFloat(document.getElementById("homeAmount").value) || 0,
      notes: document.getElementById("homeNotes").value.trim()
    };
    state.homeDeposits = id ? state.homeDeposits.map((h) => (h.id === id ? payload : h)) : [...state.homeDeposits, payload];
    saveState();
    closeModal("homeModal");
    renderAll();
    showToast("Saved!");
  });

  document.getElementById("docForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("docId").value;
    const items = [];
    document.querySelectorAll("#docItemsContainer .doc-item-row").forEach((row) => {
      const desc = row.querySelector(".di-desc").value.trim();
      const qty = parseFloat(row.querySelector(".di-qty").value) || 0;
      const unitPrice = parseFloat(row.querySelector(".di-price").value) || 0;
      if (desc) items.push({ description: desc, qty, unitPrice });
    });

    const payload = {
      id: id || uid("doc"),
      type: document.getElementById("docType").value,
      number: document.getElementById("docNumber").value.trim(),
      status: document.getElementById("docStatus").value,
      date: document.getElementById("docDate").value,
      dueDate: document.getElementById("docDueDate").value,
      customer: document.getElementById("docCustomer").value.trim(),
      phone: document.getElementById("docPhone").value.trim(),
      address: document.getElementById("docAddress").value.trim(),
      discount: parseFloat(document.getElementById("docDiscount").value) || 0,
      paid: parseFloat(document.getElementById("docPaid").value) || 0,
      notes: document.getElementById("docNotes").value.trim(),
      items
    };
    state.docs = id ? state.docs.map((d) => (d.id === id ? payload : d)) : [...state.docs, payload];
    saveState();
    closeModal("docModal");
    switchTab("docs");
    renderDocPreview(payload.id);
    showToast("Saved!");
  });

  document.getElementById("settingsForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const appEl = document.getElementById("settingAppName");
    if (appEl) state.settings.appName = appEl.value.trim() || "Nexora";
    state.settings.companyName = document.getElementById("settingCompanyName").value.trim() || "Nexora";
    state.settings.tagline = document.getElementById("settingTagline").value.trim();
    state.settings.address = document.getElementById("settingAddress").value.trim();
    state.settings.phone = document.getElementById("settingPhone").value.trim();
    state.settings.currency = document.getElementById("settingCurrency").value.trim() || "Rs.";
    state.settings.bankDetails = document.getElementById("settingBankDetails").value.trim();
    const hideGlobalEl = document.getElementById("settingHideJobsOnHome");
    if (hideGlobalEl) state.settings.hideJobsOnHome = Boolean(hideGlobalEl.checked);
    saveState();
    applyViewOnlyMode();
    renderAll();
    showToast("Saved!");
  });

  document.getElementById("cloudForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    saveCloudConfig({
      dbUrl: document.getElementById("cloudDbUrl").value,
      channel: document.getElementById("cloudChannel").value,
      auth: document.getElementById("cloudAuth").value,
      webUrl: document.getElementById("cloudWebUrl").value
    });
    if (cloudConfig.dbUrl) {
      const ok = await pullFromCloud(true);
      connectCloudSse();
      if (ok) showToast("Cloud sync connected!");
    } else {
      showToast("Saved!");
    }
  });

  const secForm = document.getElementById("securityForm");
  if (secForm) {
    secForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const pinVal = document.getElementById("securityPinInput").value.trim();
      const pinEnabled = document.getElementById("securityPinEnabled").checked;
      let nextHash = securityConfig.pinHash;
      if (pinVal) {
        if (pinVal.length < 4) {
          showToast("PIN must be at least 4 digits.");
          return;
        }
        nextHash = simpleHashStr(pinVal);
      }
      if (pinEnabled && !nextHash) {
        showToast("Enter a 4-8 digit PIN first.");
        return;
      }
      saveSecurityConfig({
        apiKey: document.getElementById("fbApiKey").value,
        authDomain: document.getElementById("fbAuthDomain").value,
        useGoogleUidSync: document.getElementById("useGoogleUidSync").checked,
        googleLoginRequired: document.getElementById("googleLoginRequired").checked,
        pinEnabled,
        pinHash: nextHash
      });
      document.getElementById("securityPinInput").value = "";
      initFirebaseGoogleAuth();
      renderGoogleAuthStatus();
      showToast("Security settings saved!");
    });
  }

  const gmailForm = document.getElementById("gmailReportForm");
  if (gmailForm) {
    gmailForm.addEventListener("submit", (e) => {
      e.preventDefault();
      saveGmailConfig({
        email: document.getElementById("reportGmailEmail").value,
        webhookUrl: document.getElementById("gmailWebhookUrl").value,
        autoPrompt: document.getElementById("autoMonthEndPrompt").checked
      });
      showToast("Gmail settings saved!");
    });
  }

  const unlockPinEl = document.getElementById("unlockPinInput");
  if (unlockPinEl) {
    unlockPinEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") unlockWithPin();
    });
  }

  const autoBakEl = document.getElementById("settingAutoBackup");
  if (autoBakEl) {
    autoBakEl.addEventListener("change", () => {
      state.settings.autoBackup = autoBakEl.checked;
      saveState();
      showToast("Saved!");
    });
  }
  const autoDlEl = document.getElementById("settingAutoBackupDownload");
  if (autoDlEl) {
    autoDlEl.addEventListener("change", () => {
      state.settings.autoBackupDownload = autoDlEl.checked;
      saveState();
      if (autoDlEl.checked) maybeAutoDownloadDailyBackup();
      showToast("Saved!");
    });
  }

  document.getElementById("restoreFileInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!Array.isArray(parsed.jobs) || !Array.isArray(parsed.income) || !Array.isArray(parsed.expenses)) {
          throw new Error("Invalid backup format");
        }
        saveAutoBackupSnapshot(true, "Before Restore");
        state = normalizeState(parsed);
        saveState();
        applyLanguage();
        renderAll();
        showToast("Backup restored!");
      } catch {
        alert("Invalid backup JSON file.");
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.hidden = true;
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop").forEach((m) => (m.hidden = true));
    }
  });

  parseCloudHashFromUrl();
  applyLanguage();
  applyViewOnlyMode();
  renderAll();
  updateLiveBadge();
  registerServiceWorkerAndPwa();
  initFirebaseGoogleAuth();
  evaluateSecurityLock();
  setTimeout(checkMonthEndAutoReport, 900);
  syncFromServer(false).then(async () => {
    if (cloudConfig && cloudConfig.dbUrl) {
      await pullFromCloud(false);
      connectCloudSse();
    }
  });

  const triggerWakeupSync = () => {
    const anyModalOpen = Array.from(document.querySelectorAll(".modal-backdrop")).some((m) => !m.hidden);
    if (anyModalOpen) return;
    if (desktopMode) syncFromServer(false);
    if (cloudConfig && cloudConfig.dbUrl) {
      pullFromCloud(false);
      if (!cloudSseSource) connectCloudSse();
    }
  };

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) triggerWakeupSync();
  });
  window.addEventListener("focus", triggerWakeupSync);
  window.addEventListener("online", triggerWakeupSync);

  // Fallback polling every 5 seconds (SSE handles instant updates)
  setInterval(triggerWakeupSync, 5000);
});
