export interface Product {
  slug: string;
  icon: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  /** The three number boxes at the top of the product's page. */
  stats?: { num: string; label: string }[];
  privacy: string;
  privacyUrl?: string;
  supportEmail: string;
  deck?: string[];
  deckNote?: string; // a line under the slides
  deckPerLanguage?: boolean; // the other languages' slides are in <deck folder>/<lang>/
  githubUrl?: string;
  /** Direct downloads (e.g. desktop app zips served from R2 via /downloads/). */
  downloads?: { label: string; sublabel: string; href: string }[];
  downloadNote?: string;
  /** Per-platform first-launch steps shown under the download buttons. */
  installNotes?: { title: string; steps: string[] }[];
  pastVersions?: string;   // the versions.json the release workflow keeps (Past versions list)
  appStoreUrl?: string;
  appStoreId?: string;
  knownIssuesUrl?: string;
  /** "Calculation Details": a white paper on how every figure is worked out. */
  whitePaperUrl?: string;
  setupGuide?: { url: string; label: string }; // a how-to page linked under the downloads
}

export const PRODUCTS: Record<string, Product> = {
  geonap: {
    slug: "geonap",
    icon: "/icons/geonap-icon.png",
    name: "GeoNap",
    tagline:
      "Location alarms that wake you before your stop and tell your people you're on the way.",
    description:
      "GeoNap is a location-based alarm for iPhone, iPhone Duo, iPad, and Apple Watch. Set an alarm on a place — your train stop, the hotel, a friend's house — and GeoNap goes off when you arrive or leave, even if you're asleep, reading, or somewhere you've never been. Transit alarms follow your bus, train, or tram route, and Auto-Notify can text family the moment you head out or get close.",
    features: [
      "Arrival and departure alarms for any place",
      "Transit alarms for your stop on public transport",
      "Auto-Notify: message contacts when an alarm fires",
      "Apple Watch alerts, and alarms shown on CarPlay",
      "No account, no ads, no tracking — location stays on your device",
    ],
    stats: [
      { num: "13", label: "Languages" },
      { num: "4", label: "Platforms: iPhone, iPhone Duo, iPad & Apple Watch" },
      { num: "0", label: "Ads or trackers" },
    ],
    appStoreUrl: "https://apps.apple.com/app/id6775063913",
    appStoreId: "6775063913",
    privacyUrl:
      "https://raw.githubusercontent.com/rmbartis/GeoNap/main/docs/privacy.html",
    privacy: `
      <p class="privacy-updated">Last updated: July 12, 2026</p>
      <p class="privacy-note">This policy is also available online at <a href="#pv-sec-privacy">mba-labs.com/products/geonap</a>.</p>
      <p>GeoNap is designed with a simple principle: your location and alarm data belong to you. This document explains exactly what information the app uses, where it stays, and what it never does.</p>
      <hr>
      <h3>Location Data</h3>
      <p>GeoNap uses your device's location exclusively to monitor geofenced regions. Location data is processed entirely on your device — it is never transmitted to any server, stored in a database, or shared with third parties.</p>
      <p>When you create an alarm, the latitude, longitude, and radius are saved locally. This data never leaves your device unless you explicitly use the Share button, which generates a standard Apple Maps link.</p>
      <p>The app requests "Always On" location permission so that iOS can wake the app in the background when you enter or exit a monitored region. You can revoke this permission at any time in Settings → Privacy &amp; Security → Location Services → GeoNap.</p>
      <hr>
      <h3>On-Device Storage</h3>
      <p>All alarm data — including names, coordinates, radii, time windows, active days, and trigger history — is stored locally using SwiftData in the app's private container. This data is included in standard iOS backups (iCloud Backup or iTunes/Finder) if backups are enabled.</p>
      <p>No account, login, or network connection is required to use GeoNap.</p>
      <hr>
      <h3>iCloud Sync</h3>
      <p>GeoNap is designed to support iCloud sync via CloudKit so that your alarms can appear on all your Apple devices signed into the same Apple ID. When iCloud sync is active, alarm records are stored in your personal iCloud container and governed by Apple's privacy policy. Apple does not use CloudKit data for advertising.</p>
      <p>If iCloud sync is unavailable or disabled, the app falls back to local-only storage automatically — no data is lost. You can disable iCloud sync at any time in Settings → [Your Name] → iCloud → GeoNap.</p>
      <hr>
      <h3>Auto-Notify Contacts</h3>
      <p>If you use the optional Auto-Notify feature, you can pick contacts to automatically message when an alarm fires. Picking a contact uses Apple's system contact picker — GeoNap never gets bulk or ongoing access to your address book, only the specific contact(s) you choose.</p>
      <p>For each contact you add, GeoNap stores that contact's name and phone number or email address — nothing else from their contact card. This is saved using SwiftData and, like your alarms, is optionally synced via iCloud so your Auto-Notify contacts carry over to your other devices signed into the same Apple ID.</p>
      <p>Contact info is never transmitted to any server I operate. It's only used to address the message you configure, sent through Messages or a Shortcuts automation you control. You can remove a contact from an alarm or from Auto-Notify Defaults at any time in Settings.</p>
      <hr>
      <h3>Apple Watch</h3>
      <p>If you use GeoNap with a paired Apple Watch, the iPhone app shares your active alarms — name, location-derived region, radius, and status — with the Watch app so it can show and alert on them.</p>
      <p>This data is sent device-to-device using Apple's WatchConnectivity framework; it never passes through any server I operate. On the Watch, it's stored in a shared App Group container local to that device so both the Watch app and its complication can read it — it is not synced to iCloud from the Watch.</p>
      <p>If you enable the optional debug log, it may record when a Watch is paired or unpaired, or when the GeoNap Watch app is installed or removed, to help diagnose sync issues. It does not record your alarm data itself. Uninstalling GeoNap from your Watch, or unpairing the Watch, removes this shared copy.</p>
      <hr>
      <h3>Transit Feed Downloads</h3>
      <p>The Transit Alarm feature downloads GTFS data directly from public transit agency servers. These feeds contain stop names, coordinates, and route information — no personal data is included.</p>
      <p>Downloaded GTFS data is cached in the app's caches directory on your device. Cached files may be deleted by iOS when storage is low; the app will re-download on demand.</p>
      <p>No custom GTFS URL you enter is stored beyond the current session, and no information about which agencies you browsed is transmitted anywhere.</p>
      <hr>
      <h3>Notifications</h3>
      <p>GeoNap delivers local notifications entirely on-device using iOS's UNUserNotificationCenter. Notifications are generated by the app itself when a geofence event fires — they are not sent through any push notification server or remote service. No notification content is transmitted off your device.</p>
      <p>You can manage notification permissions in Settings → Notifications → GeoNap.</p>
      <hr>
      <h3>Analytics &amp; Crash Reporting</h3>
      <p>GeoNap does not include any third-party analytics SDKs, advertising networks, or crash reporting services. The app does not track how you use it and does not collect diagnostic information beyond what iOS provides natively in Settings → Privacy &amp; Security → Analytics &amp; Improvements.</p>
      <hr>
      <h3>Deleting Your Data</h3>
      <p>You can delete individual alarms by swiping left on any alarm row, or delete all data by removing the app from your device. Uninstalling GeoNap removes all locally stored alarm records. If iCloud sync was enabled, you can also delete the app's CloudKit data in Settings → [Your Name] → iCloud → Manage Account Storage → GeoNap.</p>
      <hr>
      <h3>Calendar Access</h3>
      <p>If you turn on Calendar Scanning in Settings, GeoNap reads events from the calendars you choose to look for upcoming trips with a location — for example a flight, train, or meeting. This happens entirely on your device: calendar data is never uploaded, stored outside the app, or shared with third parties. Only the location text of a candidate event is sent to Apple's geocoding service to convert it into map coordinates, the same way manually dropping a pin already works in GeoNap. Calendar Scanning is off by default; you can turn it off at any time in Settings → Calendar Scanning, and revoke calendar access entirely in iOS Settings → Privacy &amp; Security → Calendars → GeoNap.</p>
      <hr>
      <h3>Questions</h3>
      <p>If you have questions about privacy or data handling, you can reach the developer through the App Store support link on GeoNap's product page.</p>
      <p class="privacy-footer">&copy; 2026 MBA Labs. All rights reserved.</p>
    `,
    supportEmail: "geonap@mba-labs.com",
    deck: Array.from({ length: 19 }, (_, i) => `/deck/geonap/slide-${String(i + 1).padStart(2, "0")}.jpg`),
    deckPerLanguage: true,
    deckNote: "GeoNap itself comes in 13 languages. Download the free version to use it in yours.",
    knownIssuesUrl: "/products/geonap/known-issues",
  },
  budget: {
    slug: "budget",
    icon: "/icons/budget-icon.png",
    name: "Chapters Budget",
    tagline:
      "Your life has chapters: time at home, months on the road, a season somewhere else, the year you built a house. See what each one really costs, predict your spending from how you actually live, and find out whether your savings will last.",
    description:
      "Chapters Budget is a free app for Mac, Windows and Android tablets that brings your budget, your investments and your retirement plan together, privately, on your own computer. It turns your bank and credit-card transactions into a clear, categorized budget, and predicts your spending more accurately when your life doesn't follow one routine. Mark the chapters of your life by date range: traveling, living in more than one place through the year, or a long one-off event such as building a home. Each chapter gets its own per-category budget, calculated from what you actually spent during it and fully editable; your yearly projection weighs each chapter by the months you plan to spend in it, every month is compared with the budget for the chapter you were actually in, and a confidence rating shows, in dollars, how far to trust the forecast. The Investments workspace shows what you own across all your accounts: value over time, your mix against your target, every holding with its gain, dividends and fees, and contributions against the IRS limits. The Retirement workspace runs your savings, Social Security, pensions, assets and budget through 10,000 possible markets, estimates each year's federal tax, takes required minimum distributions, compares Roth conversion strategies and checks itself against your last tax return, so you see the chance your money lasts and where every year's money comes from. Connect your banks once through Plaid, or import the CSV statements and position files your bank and broker already provide; your own rules sort everything into your categories, and one Update brings in what's new and tells you what changed since you last looked. Every report and table has a download button for the figures behind it, so you, your accountant or your advisor can check the conclusions. Couples and partners can put all their accounts into one app: taxes, the budget and the retirement plan are the household's, and every spending report also shows each of you on your own. Each budget can be kept in its own profile, encrypted on disk with its own password and unlocked with Touch ID, and backed up to one encrypted file. Everything runs in your web browser, no Excel needed, and an optional AI assistant answers questions about your spending and the app; it stays off until you choose an AI.",
    features: [
      "Chapters: mark periods of your life by date range (travel, living in more than one place, building a home) and every transaction in them is allocated to that chapter",
      "Per-category budgets for Home and each chapter, calculated from your real spending and fully editable, with bills paid quarterly or yearly expected in the month they're due",
      "Yearly spending projection weighted by the months you plan in each chapter, with a confidence rating in dollars",
      "Budget vs. actual and monthly pace, each month measured against the chapter you were actually in",
      "Planned future expenses: what-ifs like a new roof or a car (one-time, monthly, quarterly or yearly), in this year's budget or only in your retirement plan",
      "Plan next year: a short wizard for next year's months in each place, budget changes and known big costs, previewed against this year before anything changes",
      "Split / note: split a charge across categories (a Costco trip that was part groceries, part household) or add a note; every report and projection uses the parts",
      "Interactive reports: cash flow, where the money went and which months ran short, spending explorer, trends, Home vs. each chapter, a top-15 heat map, subscriptions, anomalies and more; click any chart for the transactions behind it",
      "Bill calendar that finds your recurring bills and shows what's paid, due and overdue",
      "Investments: value over time, asset mix against your target with drift alerts, asset types under the names your advisor uses, every holding with its gain, your personal and portfolio returns, dividends, interest and fees, and contributions against the IRS limits",
      "Accounts: every balance in one place, each account's change over any period, and a cash safety net that says how many months of spending your cash covers",
      "Net worth month by month: cash, investments, your home and car, and debts; click any month for it account by account",
      "Every account in one table, bank and investment, including ones you type in, with one owner each",
      "529 and custodial accounts kept apart: a 529 counts in net worth but not as retirement money, and a child's custodial account counts in neither",
      "College plan for each child: what college will cost, what's saved and what each 529 or savings account adds, the chance it's enough across 2,000 possible markets, and recommendations you can accept",
      "Savings goals: a target and date for each goal, funded from one or more savings accounts, with an honest read on your progress",
      "Retirement projection: 10,000 possible markets show the chance your money lasts, how much you could spend and what a bad first year would do",
      "Scenarios: your plan beside up to three what-ifs, changing markets, spending, claiming ages, any setting or the household itself, with Add to plan when one wins",
      "Retirement choices, answered: what matters most to your plan, every pair of Social Security claiming ages, which account to draw from first, and what happens if one of you dies early",
      "Guardrails: the savings level where it's time to cut back and the one where you can spend more, with an alert when you cross either",
      "What changed in your plan: why today's chance differs from last month's, reason by reason",
      "Year-by-year cash flow: click any year to see where its money comes from (Social Security, pensions, required minimum distributions, each account) and where it goes",
      "Household: each person's Social Security under their name (own, spousal or survivor, with a compare-claiming-ages tool), children's costs until their support ends, and spending after the first death",
      "Income: pensions with their survivor share, paychecks until retirement, other income and distributions, and your personal inflation rate beside the official CPI-U",
      "Taxes built in: federal tax estimated every year from the IRS tables, required minimum distributions, a state rate, property tax from the homes and vehicles you own, Medicare surcharges, and Roth conversion strategies compared",
      "Tax map: what's left to use in your tax bracket before December 31, and every year of the plan against the bracket tops, so you can see which years have room",
      "Your last tax return, checked: read Form 1040 and Schedule D from a PDF and see the model's tax next to what you paid; a capital-loss carryover is used in the plan",
      "A download button on every report and table: a CSV with the figures, the inputs and what each column means, or a formatted Excel copy to share; and every table sorts by any column",
      "Automatic download from your banks via Plaid, or CSV statements from any bank; brokerage positions from Plaid or your broker's file, and the months before you connected rebuilt from past prices",
      "One Update: sync your banks and merge in one click, then a What changed panel lists price rises, possible duplicate charges, new or stopped subscriptions and anything over pace",
      "One alert indicator that counts what needs your attention, worst first, and a Setup checklist that ticks itself as you get going",
      "Your own categorization rules, in a Table editor or a Graphic editor, with a rule conflict wizard that counts what each rule catches and an Uncategorized report that fixes misses with one-click Add rule, or one rule for several at once",
      "Shareable snapshots: one file that opens in any browser. The one to share shows spending in dollars and savings in percentages, names no store, bank or person, and is checked before it's saved; the one for your records holds everything",
      "Compare two snapshots: what changed in spending, savings goals and the chance your money lasts, in the app or inside a snapshot you were sent, with no app needed",
      "Optional AI assistant: ask where your spending went up or how to set something up. Off until you turn it on, and you choose what's shared: free Groq (private), free Google Gemini (totals only) or paid Claude. It can only read your data, never change it",
      "For couples and partners: both of you in one app, with taxes, the budget and retirement planned for the household and a Showing switch for each person's own spending; each of you can bring your own Plaid keys",
      "Profiles: completely separate budgets (say, a parent's), each with its own data, folders and keys, started empty, from your settings or from a backup",
      "Encryption at rest, if you want it: each profile encrypted on disk with its own password, unlocked with your password manager, Touch ID, Windows Hello or the tablet's fingerprint",
      "Always ready: the app keeps running; after a time of no use the page locks (an encrypted profile asks for its password) and you carry on where you left off",
      "Backup/Restore: one file with everything, encrypted with a password you choose; restore all of it or only the parts you pick (rules, budget, chapters…), compared first, checked byte for byte, and undone from the app's own safety copies",
      "Data out of the way: kept in the app's own folder on your computer; only the folders you use, Statements, Backups and Exports, sit in Chapters Budget in your home folder",
      "Checks what you type: every box knows its range, so an extra zero, a month 13 or a typo is caught before it's saved",
      "Training guide: learn the app on a sample household, with your own data untouched",
      "In your language: English, Spanish, Canadian French, Simplified Chinese, Vietnamese or Tagalog, with Help and the Training guide; your own names stay as you wrote them",
      "Banks in the United States or Canada through Plaid, one country's currency at a time",
      "Four workspaces (Budget, Investments, Retirement and Data), in your web browser on a Mac or PC or as an app on an Android tablet; no Excel required, and an optional Excel workbook is kept up to date",
    ],
    privacy:
      "<p class=\"privacy-updated\">Last updated: December 22, 2026</p>" +
      "<p>Chapters Budget runs on your own computer, or on your Android tablet. Your transactions, categories, plans and reports are stored in files on that device. MBA-Labs has no servers that receive or store your financial data, and the app contains no ads, trackers, analytics or crash reporting. Nothing leaves your device unless you turn on one of the optional features below (bank download or the AI assistant) or share a file yourself.</p>" +
      "<h3>Where your data lives</h3>" +
      "<p>On a Mac or PC, the app keeps its data in its own folder, out of the way (Mac: Library › Application Support; Windows: AppData). The folders you use yourself, Statements, Backups and Exports, are in <em>Chapters Budget</em> in your home folder. Neither is in Documents, so iCloud or OneDrive doesn't copy them to the cloud, and both folders and their files are readable only by your account. The app's screens are served only to your own computer, and only to the browser window the app opens itself with a one-time link: other devices on your network, other programs on your computer, other apps on your tablet and web pages can't reach them. On an Android tablet, your data is in the app's private storage, which other apps can't read; nothing is synced, and uninstalling the app removes it.</p>" +
      "<p>Statement files you import are read once into the app's own store (duplicates removed), and the app then offers to remove the originals, so copies don't pile up in your Downloads.</p>" +
      "<h3>Encryption, profiles and backups</h3>" +
      "<p>Each profile (a separate budget) has its own folder and its own keychain items; nothing of one profile is read while another is open. You can encrypt a profile with a password (AES-256-GCM): its files are then encrypted on disk at all times and decrypted only in memory while it's open. The password is never stored; only a key wrapped with it (PBKDF2, 600,000 rounds). If you turn on Touch ID (Windows Hello on Windows, fingerprint on an Android tablet), the profile's key is kept in your system keychain and read only after the system confirms it's you. A profile can lock itself after a time of no use. Backups are one file encrypted in your browser with a password you choose, which is never sent or stored. Nobody, MBA-Labs included, can open an encrypted profile or a backup without its password.</p>" +
      "<p>Nothing about you is built into the app: a new install starts empty. The Training guide uses a sample household that is kept apart from your own data and never changes it.</p>" +
      "<h3>Tax returns, statements and account numbers</h3>" +
      "<p>A tax return you read into the app is read in memory and never kept: only the line amounts you save are stored, never names, Social Security numbers or account numbers. Statements and brokerage position files keep only the last four digits of each account number with the amounts, and a downloaded file that contains full account numbers is deleted after import. When you pick files on a computer, the app only looks inside your home folder.</p>" +
      "<h3>Downloads and snapshots</h3>" +
      "<p>CSV downloads are saved in an Exports folder inside your Chapters Budget folder, readable only by you. On a tablet they go to Downloads and the Share sheet, so you choose where they go.</p>" +
      "<p>Snapshots you share contain totals only (charts, summaries and tables by month and category) unless you choose otherwise. They name no store, bank, account or person, and the app checks for that before saving. Files with transaction details are clearly marked. You can protect a snapshot with a password: it is encrypted (AES-256) in your browser before it is saved, and the password is never sent or stored, so nobody, MBA-Labs included, can recover a forgotten one. A snapshot opens in any browser with no internet connection.</p>" +
      "<h3>Bank download (optional)</h3>" +
      "<p>Automatic bank download uses <a href=\"https://plaid.com/legal/\" target=\"_blank\" rel=\"noopener\">Plaid</a> with your own Plaid account. You sign in to your bank in Plaid's secure window, so the app never sees your bank password, and transactions go from Plaid directly to your device. Your Plaid keys (each set, if you add more than one) and bank connection tokens are kept in your system's secure keychain (macOS Keychain or Windows Credential Manager; on a tablet, encrypted with a key held in the Android Keystore). You can disconnect a bank or delete your data at any time.</p>" +
      "<h3>AI assistant (optional)</h3>" +
      "<p>The AI assistant is off until you turn it on. When you ask a question, your question and the figures the app looks up to answer it are sent to the AI company you chose, using your own API key: Groq or Anthropic (Claude), which don't train on it, or Google Gemini's free tier, which may keep and review it, so with Gemini the app sends only totals by category and month, never transaction descriptions, merchants, accounts or rules. The assistant can only read your transactions, rules and budget; it can't see your settings, bank or API keys, and can't change anything. Your API keys are kept in the same secure keychain, conversations aren't saved, and removing a key turns the assistant off.</p>" +
      "<h3>Market, tax and price figures</h3>" +
      "<p>The figures the app uses for markets, taxes, Social Security and inflation (published IRS tables, SSA rules, the BLS CPI-U, historical returns and published forecasts) are built into it, so no market data service is contacted. Past prices for your investments come from your own transactions and from price files you download yourself.</p>" +
      "<h3>Questions</h3>" +
      "<p>Questions about privacy or data handling: <a href=\"mailto:locationbudget@mba-labs.com\">locationbudget@mba-labs.com</a>.</p>",
    stats: [
      { num: "6", label: "Languages, from English and Spanish to Chinese and Tagalog" },
      { num: "3", label: "Platforms: Mac, Windows & Android tablet" },
      { num: "0", label: "Ads or trackers" },
    ],
    supportEmail: "locationbudget@mba-labs.com",
    whitePaperUrl: "/products/budget/white-paper",
    setupGuide: { url: "/products/budget/plaid-setup", label: "Set up free bank downloads with Plaid, step by step" },
    deck: Array.from({ length: 63 }, (_, i) => `/deck/budget/slide-${String(i + 1).padStart(2, "0")}.jpg`),
    deckPerLanguage: true,
    pastVersions: "/downloads/budget/versions.json",
    downloads: [
      { label: "macOS", sublabel: "Download for", href: "/downloads/budget/Budget-macOS.zip" },
      { label: "Windows", sublabel: "Download for", href: "/downloads/budget/Budget-Setup.exe" },
      { label: "Android tablet", sublabel: "Download for", href: "/downloads/budget/Budget-Android.apk" },
    ],
    downloadNote:
      "Free. The app runs on your computer and opens in your web browser; on an Android tablet (Android 10 or later) it's an app with the same screens, and the tablet keeps its own copy of your data. The macOS build is for Apple silicon Macs. Plaid auto-sync needs your own free Plaid account, and the optional AI assistant your own API key (see Help inside the app).",
    installNotes: [
      {
        title: "Warnings - what do I do?",
        steps: [
          "Your browser, Windows or Android may warn that the file “might be harmful”, is “unverified” or “isn't commonly downloaded”. This is expected for apps that don't come from the system's own app store (Microsoft Store or Google Play). The file comes straight from this site and hence warnings are normal. The Mac version is signed by Apple, so it doesn't show these warnings.",
          "You'll see these warnings only while you download and install, not each time you open the app. To carry on, choose Keep, Download anyway, Install anyway, or More info → Run anyway.",
          "If a warning gives you no way to carry on (Windows 11's Smart App Control, for example), or your antivirus quarantines the app, contact us at the support address below.",
        ],
      },
      {
        title: "First launch on a Mac",
        steps: [
          "Double-click Budget-macOS.zip to unzip it, then drag Budget to your Applications folder.",
          "Open Budget. It's signed and notarized by Apple, so it opens like any other app; your web browser shows the Budget page.",
          "If you use Plaid auto-sync, macOS asks once to let Budget use its keychain item. Enter your Mac login password and click Always Allow.",
          "The first time you click its Dock icon while it's already open, macOS asks whether the app may control your browser. Click Allow, so the icon returns to the tab you have open. If a second tab opens instead, turn it on in System Settings → Privacy & Security → Automation.",
        ],
      },
      {
        title: "First launch on Windows",
        steps: [
          "Run Budget-Setup.exe. If “Windows protected your PC” appears, click More info, then Run anyway.",
          "Follow the installer: it installs for you only, with no administrator password, and adds Chapters Budget to the Start menu (and, if you like, the desktop). Your web browser shows the Budget page.",
          "While it runs, a Chapters Budget icon sits by the clock: click it to bring the page back, or right-click it to quit. To remove the app, use Settings → Apps; your budget data in your Chapters Budget folder is kept.",
        ],
      },
      {
        title: "First launch on an Android tablet",
        steps: [
          "On the tablet, tap Download for Android tablet. When it finishes, open Budget-Android.apk from the notification or your Downloads.",
          "Android asks once to allow installs from your browser (Settings → Install unknown apps): allow it, go back and tap Install. The app isn't from Google Play, so Play Protect may ask you to confirm; tap Install anyway.",
          "Open Chapters Budget. Your data stays on the tablet, separate from your computer's. Add statements with Data → Statement files → Add files… (Downloads, Drive), or connect Plaid. Downloads and snapshots go to Downloads/Chapters Budget and the Share sheet; Print opens Android's print dialog (a printer or Save as PDF).",
          "To update, download and install the new version over the old one: your data is kept.",
        ],
      },
    ],
  },
};
