
window.__AV={"eva": {"po": "/Healtheon_Website/assets/img/a481e7346247.jpg"}, "ari": {"po": "/Healtheon_Website/assets/img/5667a1f3f244.jpg"}, "cody": {"po": "/Healtheon_Website/assets/img/a4e4cd0ead37.jpg"}, "clara": {"po": "/Healtheon_Website/assets/img/02077d88ff4f.jpg"}, "remy": {"po": "/Healtheon_Website/assets/img/96b353c8e10f.jpg"}, "victor": {"po": "/Healtheon_Website/assets/img/1ca74e90fc05.jpg"}};
(() => {
  /* ================= CONFIG ================= */
  const CONFIG = {
    GA_ID: "",                  // Google Analytics 4 ID (G-XXXXXXX). While empty: no analytics, no cookie banner.
    FORM_ENDPOINT: "",          // demo requests: JSON POST
    CASE_STUDY_ENDPOINT: "",    // case study PDF requests: JSON POST
    ARIA_URL: "https://ariax.ai/",
    BASE: "/Healtheon_Website/",
    LINKEDIN_URL: "https://www.linkedin.com/company/healtheonai/",
    X_URL: "https://x.com/healtheonai"
  };
  const none = () => { const d = document.createElement('canvas'); d.play = () => Promise.resolve(); d.pause = () => {}; return d; };
  const $ = (s, c = document) => c.querySelector(s) || none();
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const AV = window.__AV || {};
  $('#yr').textContent = new Date().getFullYear();

  /* ================= ICONS ================= */
  const I = {
    search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.4 3-5.4 6-5.4s5.4 2 6 5.4"/><circle cx="17.5" cy="9" r="2.4"/><path d="M16 14.7c2.6.2 4.4 2 5 4.8"/>',
    cursor:'<path d="M5 3l14 7-6 2-2 6z"/><path d="M13 13l5 5"/>',
    layers:'<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
    grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    hospital:'<path d="M4 21V8l8-5 8 5v13"/><path d="M10 21v-5h4v5M12 8v4M10 10h4"/>',
    file:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/>',
    handshake:'<path d="M3 12l4-4 5 3 5-3 4 4"/><path d="M7 8l5 7 5-7"/><path d="M3 12l6 6M21 12l-6 6"/>',
    shield:'<path d="M12 3l7 3v6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6l7-3z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 010 10h-3"/>',
    route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3.5 3.5 0 000-7H9a3.5 3.5 0 010-7h7"/>',
    eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    link:'<path d="M10 14a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1"/><path d="M14 10a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
    server:'<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
    check:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
    cpu:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',
    lock:'<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>',
    gauge:'<path d="M4 18a8 8 0 1116 0"/><path d="M12 18l4-6"/>',
    inbox:'<path d="M3 13l3-8h12l3 8v6H3z"/><path d="M3 13h5l1 3h6l1-3h5"/>',
    chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    stethoscope:'<path d="M6 3v6a4 4 0 008 0V3"/><path d="M10 13v3a5 5 0 0010 0v-2"/><circle cx="20" cy="12" r="2"/>',
    coins:'<circle cx="9" cy="9" r="5"/><path d="M15 6.5a5 5 0 11-6 8"/>',
    receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    badge:'<path d="M12 3l2.5 2 3.2-.3.8 3.1 2.6 1.9-1.3 3 1.3 3-2.6 1.9-.8 3.1-3.2-.3L12 21l-2.5-2-3.2.3-.8-3.1L2.9 14.3l1.3-3-1.3-3 2.6-1.9.8-3.1 3.2.3z"/><path d="M9 12l2 2 4-4"/>',
    scale:'<path d="M12 3v18M5 21h14M6 7h12"/><path d="M6 7l-3 7a3 3 0 006 0zM18 7l-3 7a3 3 0 006 0z"/>',
    filecheck:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M9.5 14.5l2 2 3.5-4"/>',
    usercheck:'<circle cx="10" cy="8" r="4"/><path d="M3 21c1-4 3.5-6 7-6 1.5 0 2.8.3 3.9 1"/><path d="M15 19l2 2 4-4"/>',
    arrow:'<path d="M3 8h10M9 4l4 4-4 4"/>',
    login:'<path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4"/><path d="M10 17l5-5-5-5M15 12H3"/>',
    filesearch:'<path d="M14 3H7v18h6"/><path d="M14 3l5 5v3"/><circle cx="16.5" cy="16.5" r="3"/><path d="M21 21l-2.3-2.3"/>',
    upload:'<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 002 2h12a2 2 0 002-2v-3"/>',
    scroll:'<path d="M8 21h11a2 2 0 002-2v-2H10v2a2 2 0 01-4 0V5a2 2 0 00-2-2h12a2 2 0 012 2v12"/><path d="M10 8h6M10 12h6"/>'
  };
  const icon = (n, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || ''}</svg>`;
  const arrow = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';

  /* ================= DATA (from healtheon-site-v2) ================= */
  const STAGES = [
    { id: "patient", name: "Patient visit", tm: null },
    { id: "eligibility", name: "Eligibility", tm: "eva" },
    { id: "auth", name: "Prior auth", tm: "ari" },
    { id: "coding", name: "Coding", tm: "cody" },
    { id: "claims", name: "Claims", tm: "clara" },
    { id: "payments", name: "Payments", tm: "remy" },
    { id: "denials", name: "Denials", tm: "victor" }
  ];
  const TM = [
    { id: "eva", name: "Eva", role: "Eligibility and verification", c: ["#2E66F6","#7FA2FF"],
      summary: "Checks coverage, benefits and payer details before the patient arrives, so the bill makes sense afterwards.",
      problem: "Coverage checked by hand, or checked too late, leaves staff working payer portals and patients surprised by their bill.",
      does: ["Verifies active coverage, benefits, copays and deductibles ahead of the visit", "Confirms payer information and searches for coverage the patient did not report", "Re-checks eligibility when a visit is rescheduled or a plan changes"],
      human: "Your front-end team decides how to proceed whenever coverage is unclear.",
      impact: "Fewer eligibility-related denials, and clearer financial conversations before care.",
      handoff: "Flags services that need authorization to Ari." },
    { id: "ari", name: "Ari", role: "Prior authorization", c: ["#0E5C6E","#2FA3B5"],
      summary: "Works out which services need authorization, prepares each request with clinical support, and tracks it to a decision.",
      problem: "Authorizations tracked in spreadsheets and phone calls slip through, and care is delivered before approval is in place.",
      does: ["Identifies which services need prior authorization for each payer", "Prepares requests with the supporting clinical information, and submits them once your team approves", "Tracks every request until it is approved, denied or needs more information"],
      human: "Your authorization team handles peer-to-peer reviews and any request that needs clinical judgment.",
      impact: "Fewer authorization-related denials, and fewer delayed or rescheduled procedures.",
      handoff: "Confirms approval so care can proceed and Cody can code the encounter." },
    { id: "cody", name: "Cody", role: "Clinical coding", c: ["#5A47D6","#9C8CFF"],
      summary: "Reads the clinical note and suggests ICD-10, CPT and HCPCS codes, with the supporting text beside each one.",
      problem: "Coders spend hours on routine encounters while complex charts wait in the queue.",
      does: ["Reads clinical notes and suggests ICD-10, CPT and HCPCS codes", "Shows the documentation that supports each code, including medical necessity", "Flags documentation gaps for follow-up with the provider"],
      human: "Certified coders review and approve suggestions, and own every complex or uncertain chart.",
      impact: "Coders spend their time where judgment matters, with the evidence already in front of them.",
      handoff: "Sends coded encounters to Clara to build the claim." },
    { id: "clara", name: "Clara", role: "Claims management", c: ["#163250","#4C6E92"],
      summary: "Checks every claim against payer rules before it leaves, then watches it all the way to payment.",
      problem: "A missing modifier or a payer-specific rule can send a claim back weeks later, after the work has moved on.",
      does: ["Checks each claim against payer and compliance rules before submission", "Prepares claims for your team's approval, routing any that need attention with the reason attached", "Monitors claim status all the way to payment"],
      human: "Billing staff correct flagged claims and set the rules Clara applies.",
      impact: "More claims right the first time, and early warning when one stalls.",
      handoff: "Passes payer responses to Remy for posting." },
    { id: "remy", name: "Remy", role: "Payment reconciliation", c: ["#5E8F1E","#A7D65A"],
      summary: "Reads remittances line by line, matches payments to what was owed, and flags anything paid short.",
      problem: "Manual posting is slow, and underpayments are easy to miss when remittances arrive in volume.",
      does: ["Reads remittances and explanations of benefits line by line", "Matches payments to claims and bank deposits", "Flags underpayments and variances against expected amounts"],
      human: "Finance staff review discrepancies and decide which to pursue.",
      impact: "Faster reconciliation, and a clearer view of what was paid against what was owed.",
      handoff: "Sends denied lines to Victor." },
    { id: "victor", name: "Victor", role: "Denials and appeals", c: ["#B4521A","#F09A5A"],
      summary: "Traces each denial to its root cause, drafts the appeal with evidence attached, and sends the lesson upstream.",
      problem: "Denials pile up in work queues, and the reason they happened rarely reaches the step that caused them.",
      does: ["Sorts denials by root cause, payer and recoverable value", "Drafts appeals with the supporting documentation attached, ready for review", "Shares denial patterns upstream so the same denial is prevented next time"],
      human: "Your denial specialists approve every appeal before it is sent and handle payer escalations.",
      impact: "Faster denial follow-up, and fewer of the same denials coming back.",
      handoff: "Hands overturned claims back to Clara to resubmit." }
  ];
  const tmById = Object.fromEntries(TM.map(t => [t.id, t]));
  const GROUPS = [["front", "Front end"], ["mid", "Mid-cycle"], ["back", "Back end"], ["across", "Across the cycle"]];
  const GL = Object.fromEntries(GROUPS);
  const PROBLEMS = [
    { g: "front", title: "Eligibility and registration errors", impact: "Inaccurate or incomplete patient data at intake is one of the most cited causes of denials.", src: "Inaccurate intake data is one of the three most common causes of denials: Experian Health, State of Claims 2025", fix: "Eva verifies coverage and benefits before the visit, and browser agents check payer portals when data is missing.", tms: ["eva"] },
    { g: "front", title: "Coverage nobody knew about", impact: "Patients registered as self-pay, or with an expired plan, often have active coverage that is never found. Those visits end up in patient balances or bad debt.", fix: "Eva searches for coverage the patient did not report, and browser agents confirm it in payer portals before the claim is billed.", tms: ["eva"] },
    { g: "front", title: "Prior authorization backlog", impact: "Authorizations chased by phone and portal delay care and lead to avoidable denials.", src: "39 per physician each week: AMA Prior Authorization Physician Survey, 2024", fix: "Ari identifies what needs authorization, submits requests with clinical support, and tracks every one to a decision.", tms: ["ari"] },
    { g: "mid", title: "Coding backlog", impact: "Routine encounters crowd out complex charts, and every day in the queue delays the claim.", fix: "Cody suggests codes with the supporting note text, so certified coders review instead of starting from scratch.", tms: ["cody"] },
    { g: "mid", title: "Missed and unsupported charges", impact: "Services delivered but never charged reduce revenue, and the gap is rarely found afterwards.", fix: "Cody checks every charge against the documentation before the claim is built.", tms: ["cody"] },
    { g: "mid", title: "Medical necessity that isn't documented", impact: "Care that was clinically right is still denied when the note doesn't show why it was needed. The fix after the fact is a slow appeal.", fix: "Cody checks documentation against payer coverage criteria before billing, and Ari attaches the right clinical evidence to authorization requests.", tms: ["cody", "ari"] },
    { g: "mid", title: "Claim edits and rejections", impact: "Payer-specific rules change constantly, and small errors send claims back weeks later.", src: "68% of providers say submitting clean claims got harder over the past year: Experian Health, State of Claims 2025", fix: "Clara validates each claim against payer and compliance rules before submission.", tms: ["clara"] },
    { g: "back", title: "Rising denials", impact: "Denials pile up in work queues, and appeal windows close before they are worked.", src: "40% of providers say at least 10% of their claims are denied: Experian Health, State of Claims 2026", fix: "Victor finds the root cause, drafts the appeal with evidence, and feeds the pattern back upstream.", tms: ["clara", "victor"] },
    { g: "back", title: "Hidden underpayments", impact: "When remittances arrive in volume, payments below the contracted amount are easy to miss.", fix: "Remy matches every payment line to the expected amount and flags variances for finance.", tms: ["remy"] },
    { g: "back", title: "High-value claims stuck in limbo", impact: "A small number of large or complicated accounts, such as high-dollar inpatient stays, can hold a big share of outstanding revenue for months.", fix: "Victor puts the highest-value accounts first, gathers the full history, and routes them to your most experienced specialists early.", tms: ["victor"] },
    { g: "back", title: "Aging A/R and pending claims", impact: "Unpaid claims age unnoticed until they pass timely filing and can no longer be collected.", fix: "Clara prioritizes follow-up by value and filing risk, and browser agents check claim status in payer portals.", tms: ["clara"] },
    { g: "across", title: "Cost to collect that keeps rising", impact: "Every manual check, rework and portal login adds labor to each dollar collected, and adding staff raises the cost further.", fix: "The AI teammates take on the repetitive volume across every stage, so your cost per dollar collected can fall while your team focuses on exceptions.", tms: ["eva", "clara", "remy"] }
  ];
  const CASES = [
    { id: "pa-knee", cost: "Staff time on each payer's criteria and portal, and a surgery date at risk if the request comes back.", human: "Your team approves the request before it is submitted.", measure: "Approvals on first submission, and days from order to decision.", g: "front", icon: "badge", tag: "Prior authorization", title: "A total knee replacement, submitted complete the first time", problem: "Every joint replacement needs prior authorization, with different criteria and a different portal for each payer. Ari matches the record to every criterion before the request goes to your team for approval.", steps: ["eva", "ari", "browser", "clara"] },
    { id: "pa-shoulder", g: "front", icon: "badge", tag: "Prior authorization", title: "A missing record, found before the payer asks", problem: "A shoulder surgery request is missing outside therapy notes. Ari catches the gap before submission, so the request goes in complete and the surgery date holds.", steps: ["eva", "ari", "browser", "clara"] },
    { id: "eligibility", g: "front", icon: "usercheck", tag: "Eligibility verification", title: "A coverage change, caught before the visit", problem: "A patient's employer changed insurers and nobody told the clinic. Eva finds the new plan and confirms benefits days before the visit.", steps: ["eva", "browser", "clara", "remy"] },
    { id: "claims-outpatient", g: "mid", icon: "filecheck", tag: "Claims management", title: "An outpatient surgery claim, right the first time", problem: "A bundled code and a missing authorization number would send this claim back. Clara catches both before it leaves, and your billing team approves the corrected claim.", steps: ["cody", "clara", "remy"] },
    { id: "claims-inpatient", g: "back", icon: "filecheck", tag: "Claims management", title: "A pended inpatient claim, answered in a day", problem: "A payer pends a high-value inpatient claim for records without telling anyone. Clara spots the request, and a browser agent uploads the records the next day.", steps: ["clara", "browser", "remy"] },
    { id: "denials-mri", cost: "Payment for the scan, plus the hours it takes to gather records and write an appeal.", human: "A denial specialist edits and approves the appeal before it goes out.", measure: "Appeal turnaround, overturn rate, and repeat denials for the same reason.", g: "back", icon: "scale", tag: "Denials and appeals", title: "A denied MRI, appealed with the evidence attached", problem: "An MRI is denied as not medically necessary. Victor matches each policy criterion to the record, drafts the appeal for approval, and sends the root cause upstream to Cody.", steps: ["remy", "victor", "browser", "clara"] },
    { id: "denials-auth", g: "back", icon: "scale", tag: "Denials and appeals", title: "Approved for one surgery, billed for the one performed", problem: "A knee surgery changes in the operating room, and the claim is denied as unauthorized. Victor resolves it with an authorization update instead of a full appeal.", steps: ["remy", "victor", "ari", "browser", "clara"] },
    { id: "ar-missing-claim", cost: "The whole claim, if the filing deadline passes before anyone notices.", human: "Your billing team approves the resubmission.", measure: "Claims with no payer response, and write-offs for timely filing.", g: "back", icon: "coins", tag: "A/R and pending claims", title: "A missing claim, found before the deadline", problem: "A claim sits silent for 45 days because the payer never received it. Clara proves it was filed on time and resubmits it weeks before the filing deadline.", steps: ["clara", "browser", "remy"] },
    { id: "secondary-insurance", g: "back", icon: "receipt", tag: "Billing", title: "A bill held back and sent to the right payer", problem: "A Medicare claim never crosses over to the patient's supplement plan. Remy holds the patient statement and Clara bills the supplement instead.", steps: ["remy", "clara"] }
  ];
  const AUD = [
    { id: "hospitals", tab: "Hospitals and health systems", img: "assets/photo-31499386.webp", pos: "50% 52%", alt: "Two clinicians talking in a quiet hospital corridor",
      title: "The same standard of work at every site.", lead: "Many facilities, many payers, and more encounters every year than staffing can keep up with. Healtheon applies the same checks at every location and gives leaders one view across all of them.",
      pains: ["Volume that grows faster than the team", "Different workflows at each facility", "Revenue leakage spread across disconnected systems", "Heavy workload on experienced staff", "No single view of performance across sites"],
      helps: [[["eva","ari"], "Consistent eligibility and authorization checks at every site, before care begins."], [["cody"], "Coding held to one standard, so every charge matches the documentation."], [["clara","victor"], "Claims and denials worked the same way everywhere, with patterns shared across facilities."], ["eye", "One view of work, exceptions and bottlenecks by site, payer and stage."]] },
    { id: "groups", tab: "Physician groups", img: "assets/photo-8460095.webp", pos: "50% 88%", alt: "A physician meeting a patient in a bright clinic office",
      title: "Less administrative load on a lean team.", lead: "Front-desk and billing staff cover many roles at once. Healtheon takes on the repetitive work so they can spend their time with patients and on the claims that need attention.",
      pains: ["Hours spent on eligibility checks and payer portals", "Authorizations chased by phone", "Claims returned for avoidable errors", "Denials nobody has time to work", "Pending claims that age unnoticed"],
      helps: [[["eva"], "Coverage and benefits verified ahead of every visit."], [["ari"], "Prior authorizations prepared, approved by your team, submitted and tracked to a decision."], [["clara","victor"], "Clean claims submitted, and denials sorted with appeals drafted for approval."], [["clara"], "Pending claims followed up before they age."]] },
    { id: "rcm", tab: "RCM teams", img: "assets/photo-8117476.webp", pos: "50% 48%", alt: "A small team reviewing documents together around a table",
      title: "Clear queues and fewer repeat problems.", lead: "Your specialists do their best work on the hard cases. Healtheon handles the routine volume and sends the rest to the right person with the evidence already attached.",
      pains: ["Manual work queues that never empty", "Denial backlogs and missed appeal windows", "High-volume payment posting", "Exceptions that arrive without context", "No clear view of where work is stuck"],
      helps: [["inbox", "Routine items completed by teammates; exceptions routed with a reason and evidence."], [["victor"], "Denials prioritized by cause and value, with root causes fed back upstream."], [["remy"], "Remittances reconciled line by line, with discrepancies flagged for review."], [["clara"], "Pending claims prioritized by value and timely-filing risk."]] },
    { id: "leaders", tab: "CFO and leadership", img: "assets/photo-6248959.webp", pos: "50% 50%", alt: "Hands on a laptop showing financial charts",
      title: "Visibility you can act on.", lead: "You need to know where revenue is moving, where it is stuck, and what it costs to collect. Healtheon gives you that view, and a practical path to lower administrative cost.",
      pains: ["Limited visibility into where revenue is stuck", "Cost to collect that rises with volume", "Leakage discovered months after the fact", "Performance that is hard to compare across teams and payers"],
      helps: [["eye", "One view across the cycle: activity, exceptions, denials, payments and A/R."], ["users", "A path to a lower cost to collect, as routine work across every stage moves to AI teammates."], ["shield", "Issues flagged at the stage where they start, before they become write-offs."], ["gauge", "Performance by stage, payer and team, measured against your own baseline."]] }
  ];
  const MATRIX = [
    ["Manual eligibility workflows", "eva", "Fewer portal lookups by hand"],
    ["Unreported insurance coverage", "eva", "More visits billed to the right payer"],
    ["Prior authorization delays", "ari", "Every request tracked to a decision"],
    ["Coding workload", "cody", "Coders review evidence instead of hunting for it"],
    ["Medical necessity documentation", "cody", "Gaps flagged before billing"],
    ["Missed charges", "cody", "Charges checked against documentation"],
    ["Claims complexity", "clara", "Payer rules checked before submission"],
    ["Payment posting", "remy", "Underpayments flagged line by line"],
    ["Denials", "victor", "Appeals drafted, root causes sent upstream"],
    ["Aging A/R", "clara", "Follow-up ranked by value and filing risk"]
  ];
  const ROUTES = {
    "home": { title: "Healtheon.ai | Revenue Intelligence and AI teammates for hospital revenue cycle", desc: "Healtheon finds the patterns behind your denials and puts AI teammates and browser agents to work on them, within limits your team sets and approves.", cta: "See where your revenue is stuck, and which teammate would start on it.", btn: "Book a demo" },
    "case-studies": { title: "Revenue cycle scenarios | Healtheon.ai", desc: "How Healtheon approaches prior authorization backlogs, front-end denials, coding and charge capture, rising denials, underpayments and aging A/R.", cta: "Pick the scenario closest to yours. We'll walk it through on your data.", btn: "Talk to Healtheon", nav: "solutions" },
    "revenue-intelligence": { title: "Revenue Intelligence: denial root causes by payer, code and department | Healtheon.ai", desc: "Healtheon groups every denial by payer, reason code, procedure code and department and puts a dollar figure on each root cause.", cta: "See your own denial patterns in 45 minutes.", btn: "Book a demo", nav: "platform" },
    "browser-agents": { title: "Browser Agents for payer portals and web apps | Healtheon.ai", desc: "Browser agents that work inside payer portals and web apps in Assist Mode or Managed Automation, with your team approving every submission.", cta: "Watch a browser agent work on your payers' portals.", btn: "Book a demo", nav: "platform" },
    "trust": { title: "Trust and control: how Healtheon keeps AI accountable | Healtheon.ai", desc: "A decision record for every action, limits your team sets, and approval before anything is submitted.", cta: "Walk your security team through how it works.", btn: "Book a demo", nav: "trust" },
    "founding-partners": { title: "Founding health system partner program | Healtheon.ai", desc: "Early access, roadmap input and a named executive sponsor for a small group of founding hospital partners.", cta: "Shape Healtheon on your own denials and payers.", btn: "Apply to be a founding partner", nav: "solutions" },
    "solutions": { title: "Our solution: agentic AI teammates for revenue cycle management | Healtheon.ai", desc: "AI Teammates and Browser Agents that take on eligibility, prior authorization, coding, claims, payments, denials and A/R work, with people in control.", cta: "Tell us where revenue slips first. We'll show you which teammate starts there.", btn: "Talk to Healtheon", nav: "solutions" },
    "ai-teammates": { title: "AI teammates for revenue cycle management | Healtheon.ai", desc: "Meet Healtheon's six AI teammates for eligibility, prior authorization, coding, claims, payment reconciliation, and denials and appeals.", cta: "Six teammates, one case, 45 minutes. Book the walkthrough.", btn: "See Healtheon in action", hide2: true, nav: "platform" },
    "contact": { title: "About Healtheon and book a demo | Healtheon.ai", desc: "Learn about Healtheon's approach to agentic AI in healthcare revenue cycle management, and request a demo.", noCta: true, nav: "contact" },
    "aria": { title: "ARIA, the platform behind Healtheon | Healtheon.ai", desc: "Healtheon's AI teammates run on ARIA: AI suggests, rules decide, people approve, and everything is recorded.", cta: "Find the pattern. Put a teammate on it.", btn: "Book a demo", nav: "platform" },
    "eligibility-verification": { title: "Eligibility verification automation | Healtheon.ai", desc: "Eva, Healtheon's eligibility and verification AI teammate: checks coverage, benefits and payer details before the patient arrives, so the bill makes sense afterwards.", cta: "Find the pattern. Put a teammate on it.", btn: "Book a demo", nav: "solutions" },
    "prior-authorization": { title: "AI prior authorization | Healtheon.ai", desc: "Ari, Healtheon's prior authorization AI teammate: works out which services need authorization, prepares each request with clinical support, and tracks it to a decision.", cta: "Find the pattern. Put a teammate on it.", btn: "Book a demo", nav: "solutions" },
    "medical-coding": { title: "Medical coding assistance | Healtheon.ai", desc: "Cody, Healtheon's clinical coding AI teammate: reads the clinical note and suggests ICD-10, CPT and HCPCS codes, with the supporting text beside each one.", cta: "Find the pattern. Put a teammate on it.", btn: "Book a demo", nav: "solutions" },
    "claim-scrubbing": { title: "Claim scrubbing and claims management | Healtheon.ai", desc: "Clara, Healtheon's claims management AI teammate: checks every claim against payer rules before it leaves, then watches it all the way to payment.", cta: "Find the pattern. Put a teammate on it.", btn: "Book a demo", nav: "solutions" },
    "payment-posting": { title: "Payment posting and reconciliation | Healtheon.ai", desc: "Remy, Healtheon's payment reconciliation AI teammate: reads remittances line by line, matches payments to what was owed, and flags anything paid short.", cta: "Find the pattern. Put a teammate on it.", btn: "Book a demo", nav: "solutions" },
    "denial-management": { title: "Denial management and appeals | Healtheon.ai", desc: "Victor, Healtheon's denials and appeals AI teammate: traces each denial to its root cause, drafts the appeal with evidence attached, and sends the lesson upstream.", cta: "Find the pattern. Put a teammate on it.", btn: "Book a demo", nav: "solutions" },
    "blog": { title: "Blog: notes from the team | Healtheon.ai", desc: "Short pieces on how Healtheon's AI teammates are built and why: rules you can check, responsibility earned in steps, and setup that fits how your revenue cycle really runs.", cta: "Find the pattern. Put a teammate on it.", btn: "Book a demo", nav: "resources" },
    "articles": { title: "Articles for revenue cycle leaders | Healtheon.ai", desc: "Longer reads for the people who run revenue cycle operations and have to sign off on what an AI system does.", cta: "Find the pattern. Put a teammate on it.", btn: "Book a demo", nav: "resources" },
    "security": { title: "Security and governance | Healtheon.ai", desc: "Where Healtheon keeps your data, how patient information is handled, how every action is recorded, and the hosting options for your deployment.", cta: "Find the pattern. Put a teammate on it.", btn: "Book a demo", nav: "resources" },
    "blog-payer-rules-in-code": { title: "Payer rules belong in code, not in a prompt | Healtheon.ai", desc: "Why every action a Healtheon teammate proposes is checked against a cited rule before your team sees it.", cta: "Find the pattern. Put a teammate on it.", btn: "Book a demo", nav: "resources" },
    "blog-assist-mode-first": { title: "Why every deployment starts in Assist Mode | Healtheon.ai", desc: "Trust is earned in steps, and the steps are worth designing.", cta: "Find the pattern. Put a teammate on it.", btn: "Book a demo", nav: "resources" },
    "blog-no-specialty-dropdowns": { title: "We don't ask you to pick your specialty from a list | Healtheon.ai", desc: "A small product decision that shapes how we set up each organization.", cta: "Find the pattern. Put a teammate on it.", btn: "Book a demo", nav: "resources" },
    "article-neuro-symbolic-ai-rcm": { title: "Neuro-symbolic AI, explained for revenue cycle leaders | Healtheon.ai", desc: "What the term means, and why it matters when a payer or auditor asks how a decision was made.", cta: "Find the pattern. Put a teammate on it.", btn: "Book a demo", nav: "resources" },
    "article-denial-specialists": { title: "Learning why your best denial specialists decide the way they do | Healtheon.ai", desc: "Process mining and inverse reinforcement learning, in plain terms.", cta: "Find the pattern. Put a teammate on it.", btn: "Book a demo", nav: "resources" },
    "article-data-stays-in-your-ehr": { title: "Your patient data stays where it already lives | Healtheon.ai", desc: "How Healtheon reads your EHR, practice management and billing systems without copying them.", cta: "Find the pattern. Put a teammate on it.", btn: "Book a demo", nav: "resources" },
    "cookies": { title: "Cookie policy | Healtheon.ai", desc: "How the Healtheon.ai website uses cookies and browser storage, and how to change your choices.", noCta: true },
    "privacy": { title: "Privacy policy | Healtheon.ai", desc: "What personal information the Healtheon website collects, how it is used, and your choices.", noCta: true },
    "terms": { title: "Terms of use | Healtheon.ai", desc: "The terms that apply to your use of the Healtheon website.", noCta: true }
  };

  /* ================= HELPERS ================= */
  const avSpan = (id, cls = '') => `<span class="av av-${id} ${cls}" role="img" aria-label="${tmById[id] ? tmById[id].name : ''}"></span>`;
  const who = id => id === 'browser' ? `<span class="ba-chip"><i>${icon('cursor', 14)}</i>Browser agent</span>` : `<span class="who">${avSpan(id)}${tmById[id].name}</span>`;
  const hydrate = (scope = document) => {
    $$('[data-i]', scope).forEach(el => { el.innerHTML = icon(el.dataset.i, 20); });
    $$('[data-av]', scope).forEach(el => { el.classList.add('av-' + el.dataset.av); });
    $$('[data-avs]', scope).forEach(el => { el.innerHTML = el.dataset.avs.split(',').map(id => avSpan(id)).join(''); });
  };

  /* Light mode only */
  root.dataset.theme = 'light';
  try { localStorage.removeItem('hx-theme'); } catch (e) {}

  /* ================= RENDER DATA-DRIVEN SECTIONS ================= */
  hydrate();

  // Orbit of avatars (AI teammates + About heroes)
  ['orbit', 'orbit2'].forEach(idn => {
    const o = document.getElementById(idn); if (!o) return;
    TM.forEach((t, i) => {
      const a = (i / TM.length) * Math.PI * 2, r = 118;
      const s = document.createElement('span');
      s.className = 'av av-' + t.id;
      s.style.setProperty('--p', `translate(${Math.cos(a) * r}px, ${Math.sin(a) * r}px)`);
      s.style.transform = `var(--p)`;
      o.appendChild(s);
    });
  });

  // Teammate list + detail
  const tmList = $('#tmList');
  tmList.innerHTML = TM.map((t, i) => `<button class="tm-btn${i ? '' : ' active'}" role="tab" aria-selected="${!i}" aria-controls="tp${i}" id="tb${i}" tabindex="${i ? -1 : 0}">${avSpan(t.id)}<div><b>${t.name}</b><span>${t.role}</span></div></button>`).join('');
  $$('.tm-panel').forEach((p, i) => {
    const t = TM[i];
    const tilt = $('.tilt', p);
    tilt.insertAdjacentHTML('afterbegin', `<div class="portrait"><img src="${AV[t.id] ? AV[t.id].po : ''}" alt="Portrait of ${t.name}, the ${t.role.toLowerCase()} AI teammate" loading="lazy"><span>${t.name}</span></div>`);
  });
  const tmDetail = $('#tmDetail'), tmCaption = $('#tmCaption');
  const renderDetail = i => {
    const t = TM[i];
    tmCaption.innerHTML = `<span><strong>${t.name}</strong> ${t.summary.charAt(0).toLowerCase() + t.summary.slice(1)}</span>`;
    tmDetail.innerHTML = `<div class="swap"><b>The problem</b><p>${t.problem}</p></div><div class="swap"><b>What ${t.name} does</b><ul>${t.does.map(d => `<li>${d}</li>`).join('')}</ul></div><div class="swap"><b>Where your people step in</b><p>${t.human}</p></div><div class="swap"><b>What changes</b><p>${t.impact}</p><p style="margin-top:10px;color:var(--fg-2);font-size:14px">Hand-off: ${t.handoff}</p></div>`;
  };

  // Problems
  const probTabs = $('#probTabs'), probGrid = $('#probGrid');
  probTabs.innerHTML = GROUPS.map((g, i) => `<button role="tab" type="button" aria-selected="${i === 0}" data-g="${g[0]}">${g[1]}</button>`).join('');
  const showProb = g => {
    $$('button', probTabs).forEach(b => b.setAttribute('aria-selected', String(b.dataset.g === g)));
    probGrid.classList.remove('swap'); void probGrid.offsetWidth; probGrid.classList.add('swap');
    probGrid.innerHTML = PROBLEMS.filter(p => p.g === g).map(p => `<article class="prob${p.g === 'across' ? ' wide' : ''}"><p class="g">${GL[p.g]}</p><h3>${p.title}</h3><p class="i">${p.impact}</p>${p.src ? `<p class="src">${p.src}</p>` : ''}<div class="fix"><b>How we solve it</b><p>${p.fix}</p></div><div class="foot"><span class="avs">${p.tms.map(id => avSpan(id)).join('')}</span><a href="/Healtheon_Website/contact#demo">Book a demo →</a></div></article>`).join('');
  };
  $$('button', probTabs).forEach(b => b.addEventListener('click', () => showProb(b.dataset.g)));
  probTabs.addEventListener('keydown', e => {
    const bs = $$('button', probTabs), i = bs.indexOf(document.activeElement);
    if (i < 0) return; let n = null;
    if (e.key === 'ArrowRight') n = (i + 1) % bs.length; if (e.key === 'ArrowLeft') n = (i - 1 + bs.length) % bs.length;
    if (n !== null) { e.preventDefault(); bs[n].focus(); bs[n].click(); }
  });
  showProb('front');

  // Cases
  const talk = c => `<a class="get" href="/Healtheon_Website/contact#demo" data-case-title="${c.title}">Talk through this scenario ${arrow}</a>`;
  $('#cases').innerHTML = `<div class="feat">${CASES.filter(c => c.cost).map(c => `<article class="case fcase reveal"><div><div class="case-top"><span class="ic">${icon(c.icon, 20)}</span><span class="pill">${c.tag}</span></div><h2>${c.title}</h2><p>${c.problem}</p><div class="flow-chips">${c.steps.map(who).join('<span class="sep">→</span>')}</div></div><dl><div><dt>What it costs you</dt><dd>${c.cost}</dd></div><div><dt>Where your people decide</dt><dd>${c.human}</dd></div><div><dt>How the result is measured</dt><dd>${c.measure}</dd></div></dl>${talk(c)}</article>`).join('')}</div>
    <h2 class="h-m reveal" style="margin-top:clamp(64px,8vw,104px)">More scenarios</h2><div class="more">${CASES.filter(c => !c.cost).map(c => `<article class="reveal"><span class="pill">${c.tag}</span><div><h3>${c.title}</h3><p>${c.problem}</p></div>${talk(c)}</article>`).join('')}</div>`;

  $$('#cases .get').forEach(a => { const t = 'Scenario: ' + a.dataset.caseTitle; a.dataset.topic = t; if (CONFIG.BASE) a.href = CONFIG.BASE + 'contact?topic=' + encodeURIComponent(t) + '#demo'; });

  // Audiences
  const audTabs = $('#audTabs'), audPanels = $('#audPanels');
  audTabs.innerHTML = AUD.map((a, i) => `<button class="sol-tab" role="tab" aria-selected="${!i}" aria-controls="ap${i}" id="at${i}" tabindex="${i ? -1 : 0}">${a.tab}</button>`).join('');
  audPanels.innerHTML = AUD.map((a, i) => `<div class="sol-panel${i ? '' : ' on'}" role="tabpanel" id="ap${i}" aria-labelledby="at${i}"${i ? ' hidden' : ''}>
      <div class="sol-img photo-text"><img loading="lazy" src="${a.img}" alt="${a.alt}" style="object-position:${a.pos}"><div class="pt-copy"><h3>${a.title}</h3><p>${a.lead}</p></div></div>
      <div class="sol-body aud-body">
        <ul class="pains">${a.pains.map(p => `<li><svg class="ptr" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3.5 L21 12 L9.5 12 Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9.5 12 L21 12 L4 20.5 Z" fill="currentColor"/></svg><span>${p}</span></li>`).join('')}</ul>
        <ul class="aud-helps">${a.helps.map(h => `<li>${Array.isArray(h[0]) ? `<span class="avs">${h[0].map(id => avSpan(id)).join('')}</span>` : `<span class="gi">${icon(h[0], 16)}</span>`}<span>${h[1]}</span></li>`).join('')}</ul>
        <a href="/Healtheon_Website/contact#demo" class="btn btn-primary" style="margin-top:28px">Book a demo ${arrow}</a></div></div>`).join('');
  const audT = $$('.sol-tab', audTabs), audP = $$('.sol-panel', audPanels);
  const showAud = (i, f) => { audT.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; }); audP.forEach((p, j) => { p.classList.toggle('on', j === i); p.hidden = j !== i; }); if (f) audT[i].focus(); };
  // Links such as solutions#groups open that tab
  const audFromHash = () => { const i = AUD.findIndex(a => location.hash === '#' + a.id); if (i < 0 || !audT.length) return; showAud(i); requestAnimationFrame(() => $('#audiences').scrollIntoView()); };
  audFromHash(); addEventListener('hashchange', audFromHash);
  audT.forEach((t, i) => { t.addEventListener('click', () => showAud(i)); t.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); showAud((i + 1) % audT.length, true); } if (e.key === 'ArrowLeft') { e.preventDefault(); showAud((i - 1 + audT.length) % audT.length, true); } }); });

  // Matrix
  $('#matrix').innerHTML = MATRIX.map(r => `<tr><td>${r[0]}</td><td>${who(r[1])} <span style="color:var(--fg-2);font-size:13.5px">· ${tmById[r[1]].role}</span></td><td>${r[2]}</td></tr>`).join('');

  // Stage picker (solutions)
  const stagePick = $('#stagePick'), stageOut = $('#stageOut');
  stagePick.innerHTML = STAGES.map((s, i) => `<button role="tab" aria-selected="${i === 1}" data-i="${i}">${s.tm ? avSpan(s.tm) : `<span class="pt">${icon('user', 16)}</span>`}${s.name}</button>`).join('');
  $$('[data-i]', stagePick).forEach(el => el.removeAttribute('data-i')); // avoid icon hydration collision
  const stageBtns = $$('button', stagePick);
  const showStage = i => {
    stageBtns.forEach((b, j) => b.setAttribute('aria-selected', String(j === i)));
    const s = STAGES[i];
    if (!s.tm) { stageOut.innerHTML = `<span class="pt" style="width:84px;height:84px;border-radius:22px;background:var(--blue-soft);color:var(--blue);display:grid;place-items:center">${icon('user', 32)}</span><div><p class="r">Patient visit</p><h3>Where every account starts</h3><p>A visit is scheduled. From here, one shared record follows the account through every stage, so context moves with the work.</p></div><div class="ho"><b>Goes next to</b>${who('eva')}<p style="margin-top:8px">Coverage and benefits are verified before the patient arrives.</p></div>`; return; }
    const t = tmById[s.tm];
    stageOut.innerHTML = `${avSpan(t.id)}<div><p class="r">${s.name} stage</p><h3>${t.name} · ${t.role}</h3><p>${t.summary}</p><p style="font-size:14.5px"><b style="color:var(--fg)">Your people:</b> ${t.human}</p></div><div class="ho"><b>Where the work goes next</b>${t.handoff}</div>`;
    stageOut.classList.remove('swapin'); void stageOut.offsetWidth;
  };
  stageBtns.forEach((b, i) => b.addEventListener('click', () => showStage(i)));
  showStage(1);

  /* ================= NAV ================= */
  const nav = $('#nav'), items = $$('.nav-item');
  const closeAll = except => items.forEach(i => { if (i !== except) { i.classList.remove('open'); $('.nav-link', i).setAttribute('aria-expanded', 'false'); } });
  items.forEach(item => {
    const btn = $('.nav-link', item); let t;
    const open = () => { clearTimeout(t); closeAll(item); item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); };
    const close = () => { t = setTimeout(() => { item.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }, 120); };
    item.addEventListener('mouseenter', () => matchMedia('(hover:hover)').matches && open());
    item.addEventListener('mouseleave', () => matchMedia('(hover:hover)').matches && close());
    btn.addEventListener('click', () => item.classList.contains('open') ? (item.classList.remove('open'), btn.setAttribute('aria-expanded', 'false')) : open());
    item.addEventListener('keydown', e => { if (e.key === 'Escape') { item.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.focus(); } });
    item.addEventListener('focusout', e => { if (!item.contains(e.relatedTarget)) { item.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); } });
    $$('.dd a', item).forEach(a => a.addEventListener('click', () => closeAll()));
  });
  document.addEventListener('click', e => { if (!e.target.closest('.nav-item')) closeAll(); });

  const burger = $('#burger'), mmenu = $('#mmenu');
  const setMenu = open => {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.style.color = open ? '#fff' : ''; document.body.style.overflow = open ? 'hidden' : '';
    if (open) nav.classList.remove('hide');
  };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('a', mmenu).forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') { setMenu(false); closeModals(); } });

  let lastY = 0;
  const onScrollNav = () => {
    const y = scrollY;
    const zones = $$('.page.is-active [data-nav="dark"], footer[data-nav="dark"]');
    const overDark = zones.some(z => { const r = z.getBoundingClientRect(); return r.top <= 38 && r.bottom >= 38; });
    nav.classList.toggle('scrolled', y > 40 || !overDark);
    nav.classList.toggle('on-dark', overDark);
    nav.style.color = (!nav.classList.contains('scrolled') && overDark) || document.body.classList.contains('menu-open') ? '#fff' : '';
    if (!document.body.classList.contains('menu-open')) nav.classList.toggle('hide', y > lastY && y > 600 && !nav.matches(':focus-within'));
    lastY = y;
  };

  /* ================= REVEAL / COUNTERS ================= */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  const observeAll = scope => $$('.reveal:not(.in), .path:not(.in), .steps4:not(.in), .spark, .tl, .panel, .acct', scope).forEach(el => io.observe(el));
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '', pre = el.dataset.prefix || '', dec = +(el.dataset.dec || 0);
    const fmt = v => pre + v.toFixed(dec) + suf;
    if (reduce) { el.textContent = fmt(end); return; }
    const t0 = performance.now(), d = 1400;
    const step = t => { const p = Math.min(1, (t - t0) / d); el.textContent = fmt(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => cio.observe(el));
  $$('.split-words').forEach(el => { el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' '); });
  const words = $$('.split-words .w');

  /* ================= TEAMMATE EXPLORER ================= */
  const tmBtns = $$('.tm-btn'), tmPanels = $$('.tm-panel');
  let tmIdx = 0, tmTimer, tmUserPicked = false;
  const showTm = (i, focus) => {
    tmIdx = i;
    tmBtns.forEach((b, j) => { const on = j === i; b.classList.toggle('active', on); b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    tmPanels.forEach((p, j) => { const on = j === i; p.classList.toggle('active', on); p.hidden = !on; });
    renderDetail(i);
    if (focus) tmBtns[i].focus();
    if (innerWidth <= 600 && tmBtns[i]) tmBtns[i].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
  };
  tmBtns.forEach((b, i) => {
    b.addEventListener('click', () => { tmUserPicked = true; clearInterval(tmTimer); showTm(i); });
    b.addEventListener('keydown', e => {
      let n = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = (i + 1) % tmBtns.length;
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = (i - 1 + tmBtns.length) % tmBtns.length;
      if (n !== null) { e.preventDefault(); tmUserPicked = true; clearInterval(tmTimer); showTm(n, true); }
    });
  });
  showTm(0);
  const tmStage = $('#tmStage');
  new IntersectionObserver(([e]) => {
    clearInterval(tmTimer);
    if (e.isIntersecting && !tmUserPicked && !reduce) tmTimer = setInterval(() => showTm((tmIdx + 1) % tmBtns.length), 6000);
  }, { threshold: .5 }).observe(tmStage);
  if (!reduce && matchMedia('(hover:hover)').matches) {
    tmStage.addEventListener('mousemove', e => {
      const r = tmStage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      $$('.tilt', tmStage).forEach(t => t.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 12}deg)`);
    });
    tmStage.addEventListener('mouseleave', () => $$('.tilt', tmStage).forEach(t => t.style.transform = ''));
  }

  /* ================= WATCH A CASE MOVE ================= */
  const strip = $('#strip'), runCard = $('#runCard'), runLog = $('#runLog'), runPause = $('#runPause');
  strip.innerHTML = STAGES.map(s => `<li><i></i><span>${s.name}</span></li>`).join('');
  const RUN = [
    { s: 0, who: null, title: "Patient visit", work: "Visit scheduled for a synthetic patient, encounter A-20417.", done: "Visit scheduled", appr: false },
    { s: 1, who: "eva", work: "Verifying coverage and benefits", done: "Coverage verified · prior auth needed", appr: false },
    { s: 2, who: "ari", work: "Preparing the authorization with clinical support", done: "Authorization approved by payer", appr: "Your authorization team approved the submission." },
    { s: 3, who: "cody", work: "Suggesting codes with supporting note text", done: "Coder approved", appr: "A certified coder approved the codes." },
    { s: 4, who: "clara", work: "Checking the claim against payer rules", done: "Submitted clean", appr: "Your billing team approved the claim." },
    { s: 5, who: "remy", work: "Matching the remittance line by line", done: "Payment posted", appr: false },
    { s: 6, who: "victor", work: "Watching for a denial", done: "No denial raised · account closed", appr: false }
  ];
  let runI = 0, runPhase = 0, runTimer = null, runPaused = false, runVisible = false;
  const stamp = () => { const d = new Date(2026, 10, 14, 9, 0); d.setMinutes(runI * 7 + runPhase * 3); return d.toTimeString().slice(0, 5); };
  const drawRun = () => {
    const r = RUN[runI];
    $$('li', strip).forEach((li, j) => { li.classList.toggle('on', j === r.s); li.classList.toggle('done', j < r.s || (j === r.s && runPhase === 1)); });
    const t = r.who ? tmById[r.who] : null;
    runCard.innerHTML = `<div class="run-head">${t ? avSpan(t.id) : `<span class="av" style="background:rgba(255,255,255,.1);display:grid;place-items:center;color:#fff">${icon('user', 22)}</span>`}<div><b>${t ? t.name : 'Patient visit'}</b><span>${t ? t.role : 'Encounter A-20417 · synthetic patient'}</span></div></div>
      <div class="run-status${runPhase ? ' ok' : ''}">${runPhase ? r.done : r.work}</div>
      <div class="bar" style="background:rgba(255,255,255,.1)"><i style="--w:${runPhase ? 100 : 45}%;width:${runPhase ? 100 : 45}%"></i></div>
      <div class="run-approve${runPhase && r.appr ? ' show' : ''}">✓ ${r.appr || ''}</div>`;
    const line = document.createElement('div');
    line.innerHTML = `<b>${stamp()}</b> · ${t ? t.name : 'Scheduler'} · ${runPhase ? r.done : r.work}`;
    runLog.prepend(line); while (runLog.children.length > 9) runLog.lastChild.remove();
  };
  const tickRun = () => {
    if (runPhase === 0) runPhase = 1; else { runPhase = 0; runI = (runI + 1) % RUN.length; if (runI === 0) runLog.innerHTML = ''; }
    drawRun();
  };
  const startRun = () => { clearInterval(runTimer); if (!runPaused && runVisible && !reduce) runTimer = setInterval(tickRun, 1900); };
  runPause.addEventListener('click', () => { runPaused = !runPaused; runPause.textContent = runPaused ? 'Play' : 'Pause'; startRun(); });
  if (reduce) { runPaused = true; runPause.textContent = 'Next step'; runPause.onclick = tickRun; }
  new IntersectionObserver(([e]) => { runVisible = e.isIntersecting; startRun(); }, { threshold: .3 }).observe(runCard);
  drawRun();

  /* ================= BROWSER AGENT DEMO (iframe) ================= */
  (function () {
    const af = $('#agentFrame'); if (!af) return;
    addEventListener('message', e => { if (e.source === af.contentWindow && e.data && e.data.hxAgentH) af.style.height = Math.ceil(e.data.hxAgentH) + 'px'; });
    const send = v => { try { af.contentWindow.postMessage({ hxAgentVisible: v }, '*'); } catch (err) {} };
    let vis = false;
    new IntersectionObserver(([en]) => { vis = en.isIntersecting; send(vis); }, { threshold: .15 }).observe(af);
    af.addEventListener('load', () => send(vis));
  })();

  /* ================= FOOTER WORDMARK: scale to fill the container exactly ================= */
  (function () {
    const box = $('.foot-word'), word = box && $('span', box); if (!word) return;
    const tag = $('.foot-tag'), tagText = tag && $('span', tag);
    const fit = () => {
      box.style.fontSize = '100px';
      const w = word.getBoundingClientRect().width, avail = box.clientWidth;
      if (w && avail) box.style.fontSize = Math.floor(100 * avail / w * 100) / 100 + 'px';
      if (!tagText) return;
      // Span the tagline from the left edge of the "e" (2nd letter) to the right edge of the "o" (8th letter)
      const node = word.firstChild, r = document.createRange();
      r.setStart(node, 1); r.setEnd(node, 2); const eL = r.getBoundingClientRect().left;
      r.setStart(node, 7); r.setEnd(node, 8); const oR = r.getBoundingClientRect().right;
      const bL = box.getBoundingClientRect().left, span = oR - eL;
      if (!(span > 0)) return;
      tag.style.marginLeft = (eL - bL) + 'px';
      tag.style.width = span + 'px';
      // Type at about a sixth of the wordmark size, then open the letter spacing until it fills about 90% of the e-to-o width
      const wordFont = parseFloat(box.style.fontSize) || 100;
      tag.style.fontSize = Math.max(15, wordFont * 0.16).toFixed(2) + 'px'; // never below 15px on phones
      tag.style.marginTop = (-wordFont * 0.07).toFixed(2) + 'px'; // sit close under the wordmark, as in the reference
      tag.style.letterSpacing = '0px'; tagText.style.paddingLeft = '0px';
      const n = tagText.textContent.length, natural = tagText.getBoundingClientRect().width;
      const ls = Math.max(0, (span * 0.9 - natural) / n);
      tag.style.letterSpacing = ls.toFixed(2) + 'px';
      tagText.style.paddingLeft = ls.toFixed(2) + 'px'; // balance the space after the last letter so the words sit centred
    };
    fit(); addEventListener('resize', fit);
    if (document.fonts) document.fonts.ready.then(fit);
  })();

  /* ================= FAQ ================= */
  $$('.faq-item').forEach(it => { const q = $('.faq-q', it); q.addEventListener('click', () => { const o = !it.classList.contains('open'); it.classList.toggle('open', o); q.setAttribute('aria-expanded', o); }); });

  /* ================= ARCHITECTURE (home) ================= */
  const arch = $('#architecture'), stack = $('#stack');
  const layers = $$('.layer', stack), steps = $$('.arch-step'), labels = $$('.arch-label');
  const N = layers.length; let archActive = -1, archP = 0;
  const layerZ = (i, p) => { const m = innerWidth <= 900; return (i - (N - 1) / 2) * (m ? 40 + p * 12 : 84 + p * 30); };
  const archBar = $('#archBar');
  const setArch = p => {
    archP = p; if (archBar) archBar.style.transform = `scaleX(${Math.max(0, Math.min(1, p))})`; const idx = Math.min(N - 1, Math.floor(p * N * 0.999));
    layers.forEach((l, i) => { l.style.transform = `translateZ(${layerZ(i, p) + (i === idx ? (innerWidth <= 900 ? 18 : 30) : 0)}px)`; l.classList.toggle('on', i === idx); l.classList.toggle('seen', i < idx); });
    stack.style.transform = `rotateX(${58 - p * 4}deg) rotateZ(${-42 + p * 14}deg)`;
    if (idx !== archActive) {
      archActive = idx;
      steps.forEach((s, i) => s.classList.toggle('on', i === idx));
      labels.forEach((l, i) => { l.classList.toggle('on', i === idx); l.classList.toggle('seen', i < idx); });
    }
  };
  const placeLabels = () => {
    if (innerWidth <= 900) return;
    const sr = $('#archScene').getBoundingClientRect();
    layers.forEach((l, i) => { const r = l.getBoundingClientRect(); labels[i].style.top = (r.top + r.height / 2 - sr.top) + 'px'; });
  };
  const pc = $('#archParticles'), pctx = pc.getContext('2d');
  let parts = [], pw = 0, ph = 0, archVisible = false;
  const sizeP = () => { const r = pc.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1); pw = r.width; ph = r.height; pc.width = pw * dpr; pc.height = ph * dpr; pctx.setTransform(dpr, 0, 0, dpr, 0, 0); parts = Array.from({ length: innerWidth <= 900 ? 28 : 60 }, () => ({ x: Math.random(), y: Math.random(), s: .3 + Math.random() * .9, r: .6 + Math.random() * 1.8 })); };
  const drawP = () => {
    if (!archVisible) return;
    pctx.clearRect(0, 0, pw, ph);
    const sr = stack.getBoundingClientRect(), cr = pc.getBoundingClientRect();
    const cx = sr.left + sr.width / 2 - cr.left, top = sr.top - cr.top, bot = sr.bottom - cr.top, spread = sr.width * .32;
    const cols = ['91,139,255', '47,163,181', '182,227,90'];
    parts.forEach((q, k) => {
      q.y -= .0016 * q.s * (1 + archP); if (q.y < 0) { q.y = 1; q.x = Math.random(); }
      const y = top + (bot - top) * q.y, x = cx + (q.x - .5) * 2 * spread * (0.4 + q.y * .6);
      pctx.beginPath(); pctx.fillStyle = `rgba(${cols[k % 3]},${Math.sin(q.y * Math.PI) * .8})`; pctx.arc(x, y, q.r, 0, Math.PI * 2); pctx.fill();
    });
    const g = pctx.createLinearGradient(0, top, 0, bot); g.addColorStop(0, 'rgba(91,139,255,0)'); g.addColorStop(.5, 'rgba(91,139,255,.35)'); g.addColorStop(1, 'rgba(91,139,255,0)');
    pctx.fillStyle = g; pctx.fillRect(cx - .75, top, 1.5, bot - top);
    requestAnimationFrame(drawP);
  };
  if (!reduce) { new IntersectionObserver(([e]) => { const was = archVisible; archVisible = e.isIntersecting; if (archVisible && !was) { sizeP(); drawP(); } }).observe(arch); addEventListener('resize', () => archVisible && sizeP()); }

  /* ================= CTA BAND CANVAS ================= */
  const bc = $('#bandCanvas'), bx = bc.getContext('2d'); let bw, bh, bandVisible = false, bt = 0;
  const sizeB = () => { const r = bc.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); bw = r.width; bh = r.height; bc.width = bw * d; bc.height = bh * d; bx.setTransform(d, 0, 0, d, 0, 0); };
  const drawB = () => {
    if (!bandVisible) return; bx.clearRect(0, 0, bw, bh); bt += .004;
    for (let k = 0; k < 14; k++) { bx.beginPath(); for (let x = 0; x <= bw; x += 12) { const y = bh * .55 + Math.sin(x * .004 + bt * 2 + k * .35) * (30 + k * 6) + Math.cos(x * .002 - bt + k) * 20 + (k - 7) * 10; x ? bx.lineTo(x, y) : bx.moveTo(x, y); } bx.strokeStyle = `rgba(${k % 3 ? '91,139,255' : '182,227,90'},${.05 + k * .012})`; bx.lineWidth = 1; bx.stroke(); }
    if (!reduce) requestAnimationFrame(drawB);
  };
  new IntersectionObserver(([e]) => { const was = bandVisible; bandVisible = e.isIntersecting; if (bandVisible && !was) { sizeB(); drawB(); } }).observe(bc);
  addEventListener('resize', () => bandVisible && sizeB());

  /* ================= MODALS ================= */
  let lastFocus = null;
  const openModal = m => { lastFocus = document.activeElement; m.classList.add('open'); document.body.style.overflow = 'hidden'; setTimeout(() => { const f = $('input:not([type=hidden]):not([tabindex="-1"]), button', m); f && f.focus(); }, 50); };
  const closeModals = () => { $$('.modal.open').forEach(m => m.classList.remove('open')); if (!document.body.classList.contains('menu-open')) document.body.style.overflow = ''; lastFocus && lastFocus.focus && lastFocus.focus(); };
  $$('.modal').forEach(m => { m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) closeModals(); }); m.addEventListener('keydown', e => { if (e.key !== 'Tab') return; const f = $$('a,button,input,select,textarea', m).filter(x => !x.disabled && x.offsetParent && x.tabIndex !== -1); if (!f.length) return; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }); });

  /* ================= FORMS ================= */
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const checkField = el => {
    const f = el.closest('.f'); if (!f) return true; let ok = true; const v = el.value.trim();
    if (el.required && !v) ok = false;
    if (ok && el.type === 'email' && v) ok = emailRe.test(v);
    if (ok && el.name === 'size' && v) ok = /^\d[\d,]*$/.test(v);
    if (ok && el.maxLength > 0 && el.value.length > el.maxLength) ok = false;
    f.classList.toggle('err', !ok); el.setAttribute('aria-invalid', !ok);
    const em = $('.em', f); if (em) { if (!em.id) em.id = (el.id || el.name) + '-err'; em.setAttribute('aria-live', 'polite'); if (ok) el.removeAttribute('aria-describedby'); else el.setAttribute('aria-describedby', em.id); }
    return ok;
  };
  const wireLive = form => $$('input,select,textarea', form).forEach(el => {
    if (el.type === 'checkbox' || el.closest('.hp')) return;
    el.addEventListener('blur', () => { if (el.value) checkField(el); });
    ['input', 'change'].forEach(ev => el.addEventListener(ev, () => { if (el.closest('.f.err')) checkField(el); }));
  });
  const post = async (url, data) => { const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) }); if (!r.ok) throw new Error('Request failed'); };

  const mailto = (subject, data) => { const body = Object.entries(data).filter(([k, v]) => v !== '' && v != null).map(([k, v]) => k + ': ' + v).join('\n'); location.href = 'mailto:contact@healtheon.ai?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body); };
  const form = $('#demoForm'), alertBox = $('#formAlert'), submitBtn = $('#submitBtn');
  const submitLabel = () => /^(A demo|Scenario)/.test($('#tp').value) ? 'Request a demo' : 'Send request';
  wireLive(form);
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const bad = $$('input,select,textarea', form).filter(el => !el.closest('.hp') && !checkField(el));
    alertBox.textContent = 'Please fix the highlighted fields.'; alertBox.classList.toggle('show', bad.length > 0);
    if (bad.length) { bad[0].focus(); return; }
    const data = Object.fromEntries(new FormData(form)); if (data.website) return; delete data.website;
    data.submittedAt = new Date().toISOString(); data.source = location.hash;
    submitBtn.disabled = true; $('span', submitBtn).textContent = 'Sending…';
    try {
      if (CONFIG.FORM_ENDPOINT) { await post(CONFIG.FORM_ENDPOINT, data); $('#reviewNote').hidden = true; }
      else { mailto((data.topic === 'A demo' ? 'Demo request: ' : data.topic + ': ') + data.company, data); $('#reviewNote').hidden = false; }
      const okMsg = $('#okMsg'); okMsg.textContent = `Thanks, ${data.name.trim()}. We'll reply to `; const okB = document.createElement('b'); okB.textContent = data.email.trim(); okMsg.append(okB, data.topic === 'A demo' ? ' to find a time.' : '.');
      if (!CONFIG.FORM_ENDPOINT) okMsg.textContent = 'Your request is ready in your email app. Press send there, and it will reach us.';
      $('#okTitle').textContent = CONFIG.FORM_ENDPOINT ? 'Request received' : 'One more step: press send';
      form.classList.add('done'); $('.form-success', form).focus();
    } catch (err) { alertBox.textContent = 'Something went wrong while sending. Please try again, or email contact@healtheon.ai.'; alertBox.classList.add('show'); }
    finally { submitBtn.disabled = false; $('span', submitBtn).textContent = submitLabel(); }
  });
  $('#formReset').addEventListener('click', () => { form.reset(); form.classList.remove('done'); alertBox.classList.remove('show'); $('#nm').focus(); });
  // Every form collects the same three fields. The topic comes from the button the visitor clicked.
  const TOPICS = { founding: 'Founding partner program', security: 'A security question' };
  const setTopic = t => {
    if (!t) return;
    const line = $('#formTopic'), sc = CASES.find(c => t === 'Scenario: ' + c.title), k = Object.keys(TOPICS).find(k => t.toLowerCase().includes(k));
    const v = sc ? t : k ? TOPICS[k] : 'A demo';
    $('#tp').value = v; line.hidden = v === 'A demo';
    line.textContent = sc ? t : 'About: ' + v.replace(/^A /, '').replace(/^./, c => c.toUpperCase());
    $('span', submitBtn).textContent = submitLabel();
  };
  $$('[data-topic]').forEach(a => a.addEventListener('click', () => setTopic(a.dataset.topic)));
  try { setTopic(new URLSearchParams(location.search).get('topic')); } catch (e) {}

  // Case study gate
  const gate = $('#gateModal'), gateForm = $('#gateForm'); let gateCase = null;
  wireLive(gateForm);
  const openGate = id => {
    gateCase = CASES.find(c => c.id === id); if (!gateCase) return;
    $('[data-step="form"]', gateForm).hidden = false; $('[data-step="done"]', gateForm).hidden = true;
    $('#gateCase').textContent = `"${gateCase.title}". Enter your details and we'll email you the full case study as a PDF.`;
    openModal(gate);
  };
  document.addEventListener('click', e => { const c = e.target.closest('[data-case]'); if (c) openGate(c.dataset.case); });
  gateForm.addEventListener('submit', async e => {
    e.preventDefault();
    const bad = $$('input', gateForm).filter(el => el.type !== 'checkbox' && !el.closest('.hp') && !checkField(el));
    if (bad.length) { bad[0].focus(); return; }
    const data = Object.fromEntries(new FormData(gateForm)); if (data.website) return; delete data.website;
    data.caseStudy = gateCase.id;
    const btn = $('button[type=submit]', gateForm); btn.disabled = true;
    try {
      if (CONFIG.CASE_STUDY_ENDPOINT) { await post(CONFIG.CASE_STUDY_ENDPOINT, data); $('#gateNote').hidden = true; }
      else { mailto('Case study request: ' + gateCase.title, data); $('#gateNote').hidden = false; }
      $('#gateHead').textContent = CONFIG.CASE_STUDY_ENDPOINT ? 'Check your inbox' : 'One more step: press send';
      $('#gateDone').textContent = CONFIG.CASE_STUDY_ENDPOINT ? `We've sent "${gateCase.title}" to ${data.email}.` : `We'll email "${gateCase.title}" to ${data.email} once your request reaches us.`;
      $('[data-step="form"]', gateForm).hidden = true; $('[data-step="done"]', gateForm).hidden = false; gateForm.reset();
    } catch (err) { alert('Something went wrong. Please try again, or email contact@healtheon.ai.'); }
    finally { btn.disabled = false; }
  });

  /* ================= COOKIES ================= */
  const cookieBar = $('#cookieBar'), cookieModal = $('#cookieModal');
  const readCk = () => { try { return JSON.parse(localStorage.getItem('hx-consent') || 'null'); } catch (e) { return null; } };
  const saveCk = c => { try { localStorage.setItem('hx-consent', JSON.stringify({ ...c, at: new Date().toISOString() })); } catch (e) {} cookieBar.classList.remove('show'); closeModals(); startGa(); };
  const syncSw = () => { const c = readCk() || {}; $$('[data-cat]', cookieModal).forEach(i => i.checked = !!c[i.dataset.cat]); };
  // Analytics loads only when GA_ID is set and the visitor allows it. With no GA_ID there is nothing to ask consent for.
  let gaOn = false;
  const startGa = () => {
    if (gaOn || !CONFIG.GA_ID || !(readCk() || {}).analytics) return; gaOn = true;
    const t = document.createElement('script'); t.async = true; t.src = 'https://www.googletagmanager.com/gtag/js?id=' + CONFIG.GA_ID; document.head.append(t);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', CONFIG.GA_ID);
  };
  if (CONFIG.GA_ID) { $$('[data-cookie-settings]').forEach(e => e.hidden = false); startGa(); if (!readCk()) setTimeout(() => cookieBar.classList.add('show'), 1200); }
  document.addEventListener('click', e => {
    const s = e.target.closest('[data-cookie-settings]'); if (s) { e.preventDefault(); syncSw(); openModal(cookieModal); return; }
    const b = e.target.closest('[data-ck]'); if (!b) return;
    const k = b.dataset.ck;
    if (k === 'accept') saveCk({ preferences: true, analytics: true, marketing: true });
    if (k === 'reject') saveCk({ preferences: false, analytics: false, marketing: false });
    if (k === 'save') { const c = {}; $$('[data-cat]', cookieModal).forEach(i => c[i.dataset.cat] = i.checked); saveCk(c); }
  });

  /* ================= HERO VIDEO ================= */
  const vid = $('#heroVideo') || document.createElement('video');
  const noAuto = reduce || !!(navigator.connection && navigator.connection.saveData);
  let vidPaused = noAuto;
  if (noAuto) { vid.removeAttribute('autoplay'); vid.pause(); }

  /* ================= PAGE ================= */
  const pages = $$('.page');
  let current = pages.length ? pages[0].dataset.page : 'home', firstRoute = true;
  // Old #/ links (bookmarks, shared links) go to the matching page
  if (location.hash.startsWith('#/')) { const [p, sub] = location.hash.slice(2).split('/'); location.replace(CONFIG.BASE + (p && p !== 'home' ? p : '') + (sub ? '#' + sub : '')); }
  const route = () => {
    const cfg = ROUTES[current] || ROUTES.home;
    const cs = $('#ctaSec'); cs.hidden = !!cfg.noCta;
    if (current === 'home') { if (!vidPaused) vid.play().catch(() => {}); } else vid.pause();
    observeAll($('.page.is-active')); observeAll(cs);
    requestAnimationFrame(() => { onScroll(); firstRoute = false; });
  };

  /* ================= SCROLL LOOP ================= */
  const heroMedia = $('.hero-media video') || document.createElement('i');
  let ticking = false;
  const onScroll = () => {
    ticking = false; onScrollNav();
    const vh = innerHeight;
    if (current === 'home') {
      if (!reduce && scrollY < vh * 1.2) heroMedia.style.transform = `scale(1.06) translateY(${scrollY * .18}px)`;
      if (words.length) { const r = words[0].parentElement.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .35))); const n = Math.round(p * words.length); words.forEach((w, i) => w.classList.toggle('on', i < n || reduce)); }
      const ar = arch.getBoundingClientRect(), range = arch.offsetHeight - vh;
      setArch(Math.min(1, Math.max(0, -ar.top / range))); placeLabels();
    }
    if (!reduce) $$('.page.is-active .about-img.par img').forEach(img => { const r = img.parentElement.getBoundingClientRect(); if (r.bottom > 0 && r.top < vh) img.style.transform = `translateY(${(r.top + r.height / 2 - vh / 2) * -.08}px)`; });
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);

  route();
  requestAnimationFrame(() => document.body.classList.add('loaded'));
})();
