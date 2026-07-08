import type {
  BranchRecord,
  ChartDatum,
  DashboardMetric,
  InsightRecord,
  PersonRecord,
  TimelineEventRecord,
} from "@/types/demo";

const imageBase =
  "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?image_size=portrait_4_3&prompt=";

const buildPortrait = (prompt: string) =>
  `${imageBase}${encodeURIComponent(prompt)}`;

export const branchOptions = ["All Branches", "Al Haddad", "Al Attas", "Al Jufri"];
export const stateOptions = ["All States", "Johor", "Selangor", "Perlis", "Pulau Pinang", "Kedah"];
export const verificationOptions = ["all", "verified", "pending", "review"] as const;

export const branches: BranchRecord[] = [
  {
    id: "al-haddad",
    name: "Al Haddad",
    founder: "Sheikh Ahmad bin Abdullah",
    origin: "Hadhramaut",
    states: ["Johor", "Perlis", "Selangor"],
    population: 4120,
    generations: 14,
    verifiedRate: "94%",
    summary:
      "A major lineage with strong educational and community leadership roots, now represented across southern and northern Malaysia.",
  },
  {
    id: "al-attas",
    name: "Al Attas",
    founder: "Sayyid Umar Al Attas",
    origin: "Hadhramaut",
    states: ["Johor", "Pulau Pinang", "Kedah"],
    population: 2930,
    generations: 13,
    verifiedRate: "91%",
    summary:
      "Known for scholarship, trade links, and strong archival records connecting migration routes through Singapore and Penang.",
  },
  {
    id: "al-jufri",
    name: "Al Jufri",
    founder: "Habib Abdullah Al Jufri",
    origin: "Hadhramaut",
    states: ["Selangor", "Johor", "Kedah"],
    population: 2350,
    generations: 12,
    verifiedRate: "88%",
    summary:
      "A growing branch with strong urban concentration and valuable opportunities for verification and digital archive enrichment.",
  },
];

export const people: PersonRecord[] = [
  {
    id: "p1",
    fullName: "Sheikh Ahmad bin Abdullah",
    arabicName: "الشيخ أحمد بن عبدالله",
    branchId: "al-haddad",
    state: "Johor",
    generation: 10,
    birthYear: 1932,
    verified: "verified",
    roleLabel: "Closest Common Ancestor",
    summary: "A respected religious teacher whose descendants established several verified branches in Johor and Perlis.",
    biography:
      "Documented family records connect Sheikh Ahmad's household to a major period of branch consolidation after migration from Singapore into Johor.",
    avatar: buildPortrait(
      "formal portrait of a distinguished Malay Arab elder scholar in white jubah and songkok, heritage institution photography, warm white background, realistic, refined lighting"
    ),
    parentIds: [],
    spouseIds: ["p2"],
    childIds: ["p3", "p4"],
    siblingIds: [],
    documentCount: 18,
  },
  {
    id: "p2",
    fullName: "Hajah Maryam binti Hassan",
    arabicName: "الحاجة مريم بنت حسن",
    branchId: "al-haddad",
    state: "Johor",
    generation: 10,
    birthYear: 1936,
    verified: "verified",
    roleLabel: "Family Matriarch",
    summary: "A central family figure remembered for preserving oral history and supporting branch reunions.",
    biography:
      "Her preserved photographs and handwritten family notes form part of the branch archive and strengthen lineage verification.",
    avatar: buildPortrait(
      "formal portrait of a dignified Malay Arab elderly woman in elegant cream hijab, heritage archive photography, realistic, soft lighting, warm background"
    ),
    parentIds: [],
    spouseIds: ["p1"],
    childIds: ["p3", "p4"],
    siblingIds: [],
    documentCount: 12,
  },
  {
    id: "p3",
    fullName: "Abdullah bin Ahmad",
    arabicName: "عبدالله بن أحمد",
    branchId: "al-haddad",
    state: "Johor",
    generation: 11,
    birthYear: 1960,
    verified: "verified",
    roleLabel: "Johor Branch Lead",
    summary: "Leads the Johor branch records and coordinates document submissions for younger generations.",
    biography:
      "Abdullah expanded the branch presence in Batu Pahat and has become a key reference point for family verification workflows.",
    avatar: buildPortrait(
      "professional portrait of a middle aged Malay Arab man in dark green baju melayu with blazer, modern heritage platform style, realistic, premium lighting"
    ),
    parentIds: ["p1", "p2"],
    spouseIds: ["p5"],
    childIds: ["p6", "p7"],
    siblingIds: ["p4"],
    documentCount: 9,
  },
  {
    id: "p4",
    fullName: "Ibrahim bin Ahmad",
    arabicName: "إبراهيم بن أحمد",
    branchId: "al-haddad",
    state: "Perlis",
    generation: 11,
    birthYear: 1965,
    verified: "verified",
    roleLabel: "Perlis Migration Link",
    summary: "Represents the line that relocated north and became a key connector for the Perlis branch.",
    biography:
      "His household demonstrates the later spread of descendants into Perlis, where verification completeness is especially high.",
    avatar: buildPortrait(
      "formal portrait of a middle aged Malay Arab man in white shirt and dark blazer, professional heritage institution style, realistic, calm background"
    ),
    parentIds: ["p1", "p2"],
    spouseIds: ["p8"],
    childIds: ["p9"],
    siblingIds: ["p3"],
    documentCount: 7,
  },
  {
    id: "p5",
    fullName: "Zainab binti Omar",
    arabicName: "زينب بنت عمر",
    branchId: "al-attas",
    state: "Johor",
    generation: 11,
    birthYear: 1962,
    verified: "verified",
    roleLabel: "Marriage Link",
    summary: "Links two influential branches and expands archival relevance across multiple family lines.",
    biography:
      "Marriage records involving Zainab provide a clear bridge between the Al Haddad and Al Attas narratives in Johor.",
    avatar: buildPortrait(
      "formal portrait of a middle aged Malay Arab woman in emerald hijab and elegant attire, premium portrait photography, realistic"
    ),
    parentIds: [],
    spouseIds: ["p3"],
    childIds: ["p6", "p7"],
    siblingIds: [],
    documentCount: 6,
  },
  {
    id: "p6",
    fullName: "Muhammad bin Abdullah",
    arabicName: "محمد بن عبدالله",
    branchId: "al-haddad",
    state: "Johor",
    generation: 12,
    birthYear: 1988,
    verified: "verified",
    roleLabel: "Featured Profile",
    summary: "A fully verified descendant highlighted for search, profile, and family tree exploration.",
    biography:
      "Muhammad represents the modern branch generation with complete identity records, linked documents, and clear ancestral connections.",
    avatar: buildPortrait(
      "professional portrait of a young Malay Arab man in modern formal attire, warm white backdrop, realistic, refined institutional style"
    ),
    parentIds: ["p3", "p5"],
    spouseIds: ["p10"],
    childIds: ["p11"],
    siblingIds: ["p7"],
    documentCount: 5,
  },
  {
    id: "p7",
    fullName: "Fatimah binti Abdullah",
    arabicName: "فاطمة بنت عبدالله",
    branchId: "al-haddad",
    state: "Johor",
    generation: 12,
    birthYear: 1991,
    verified: "verified",
    roleLabel: "Relationship Finder Pair",
    summary: "Used in the relationship storytelling flow to show how lineage can be explained elegantly to ordinary users.",
    biography:
      "Fatimah's profile includes family, migration, and branch metadata that illustrates the platform's proposed narrative depth.",
    avatar: buildPortrait(
      "professional portrait of a young Malay Arab woman in cream and gold hijab, premium editorial portrait, realistic, soft lighting"
    ),
    parentIds: ["p3", "p5"],
    spouseIds: [],
    childIds: [],
    siblingIds: ["p6"],
    documentCount: 4,
  },
  {
    id: "p8",
    fullName: "Aisyah binti Musa",
    arabicName: "عائشة بنت موسى",
    branchId: "al-attas",
    state: "Perlis",
    generation: 11,
    birthYear: 1968,
    verified: "review",
    roleLabel: "Perlis Archive Link",
    summary: "Her profile includes partially linked documents that showcase the verification workflow opportunity.",
    biography:
      "Aisyah illustrates how the platform surfaces records that are rich in heritage material but still require review.",
    avatar: buildPortrait(
      "portrait of a mature Malay Arab woman in olive hijab, documentary photography, realistic, minimal background"
    ),
    parentIds: [],
    spouseIds: ["p4"],
    childIds: ["p9"],
    siblingIds: [],
    documentCount: 8,
  },
  {
    id: "p9",
    fullName: "Hassan bin Ibrahim",
    arabicName: "حسن بن إبراهيم",
    branchId: "al-haddad",
    state: "Perlis",
    generation: 12,
    birthYear: 1994,
    verified: "verified",
    roleLabel: "Perlis Descendant",
    summary: "Represents the northern branch growth seen in the analytics story and migration flow.",
    biography:
      "Hassan's records reflect a later generation born after the major Johor-to-Perlis migration trend peaked.",
    avatar: buildPortrait(
      "portrait of a young Malay Arab man in forest green blazer, heritage organization profile photo, realistic"
    ),
    parentIds: ["p4", "p8"],
    spouseIds: [],
    childIds: [],
    siblingIds: [],
    documentCount: 3,
  },
  {
    id: "p10",
    fullName: "Nurain binti Saad",
    arabicName: "نورين بنت سعد",
    branchId: "al-jufri",
    state: "Selangor",
    generation: 12,
    birthYear: 1990,
    verified: "pending",
    roleLabel: "Cross-Branch Marriage",
    summary: "A pending verification profile illustrating governance, reviewer assignment, and document requests.",
    biography:
      "Nurain's profile provides a realistic example of how the system will surface records that are complete enough for viewing but not yet fully verified.",
    avatar: buildPortrait(
      "portrait of a young Malay Arab woman in dark green business attire and hijab, modern professional photography, realistic"
    ),
    parentIds: [],
    spouseIds: ["p6"],
    childIds: ["p11"],
    siblingIds: [],
    documentCount: 2,
  },
  {
    id: "p11",
    fullName: "Yusuf bin Muhammad",
    arabicName: "يوسف بن محمد",
    branchId: "al-haddad",
    state: "Selangor",
    generation: 13,
    birthYear: 2020,
    verified: "pending",
    roleLabel: "Next Generation",
    summary: "Conveys continuity, next-generation records, and future family growth across the registry.",
    biography:
      "Yusuf appears as part of the next-generation view to show how the platform can extend across time while remaining easy to navigate.",
    avatar: buildPortrait(
      "portrait of a young Malay Arab child in clean editorial family photography style, realistic, warm white background"
    ),
    parentIds: ["p6", "p10"],
    spouseIds: [],
    childIds: [],
    siblingIds: [],
    documentCount: 1,
  },
];

export const timelineEvents: TimelineEventRecord[] = [
  {
    id: "t1",
    year: 1852,
    title: "Migration from Hadhramaut to Singapore",
    category: "Migration",
    location: "Hadhramaut → Singapore",
    description:
      "The early lineage journey established commercial and scholarly links that later supported settlement in the Malay world.",
    historicalContext:
      "Regional trade routes and expanding Muslim merchant communities shaped mobility across the Indian Ocean.",
    relatedPersonIds: ["p1"],
  },
  {
    id: "t2",
    year: 1918,
    title: "Johor branch consolidation",
    category: "Organization Formation",
    location: "Johor",
    description:
      "Family records indicate a period of local consolidation, mosque participation, and clearer branch organization in Johor.",
    historicalContext:
      "Urban growth and religious institutions created stronger community networks and more durable local records.",
    relatedPersonIds: ["p1", "p2"],
  },
  {
    id: "t3",
    year: 1974,
    title: "Migration wave to Perlis",
    category: "Migration",
    location: "Johor → Perlis",
    description:
      "A later branch movement created the Perlis line highlighted in the verification and analytics modules.",
    historicalContext:
      "Economic mobility and education opportunities influenced domestic migration patterns within Malaysia.",
    relatedPersonIds: ["p4", "p8"],
  },
  {
    id: "t4",
    year: 1988,
    title: "Marriage linking Al Haddad and Al Attas",
    category: "Marriage",
    location: "Johor",
    description:
      "Marriage records form a key bridge between branch narratives and strengthen relationship intelligence.",
    historicalContext:
      "Family alliances through marriage often accelerated the spread of social and archival connections across regions.",
    relatedPersonIds: ["p3", "p5"],
  },
  {
    id: "t5",
    year: 2008,
    title: "Digitization of branch records begins",
    category: "Historical Event",
    location: "Johor",
    description:
      "Committee-led efforts to organize photos, family notes, and certificates created the basis for a future digital platform.",
    historicalContext:
      "Community institutions increasingly turned to digital preservation to reduce document loss and improve accessibility.",
    relatedPersonIds: ["p3", "p6"],
  },
  {
    id: "t6",
    year: 2026,
    title: "Rabithah digital heritage platform vision presented",
    category: "Organization Formation",
    location: "Malaysia",
    description:
      "A connected heritage platform combining search, lineage, archive, storytelling, and analytics is introduced to the community.",
    historicalContext:
      "Contemporary heritage institutions are expected to blend cultural preservation with accessible digital experience design.",
    relatedPersonIds: ["p6", "p7", "p9"],
  },
];

export const metrics: DashboardMetric[] = [
  {
    id: "m1",
    label: "Total Registered Members",
    value: "18,365",
    delta: "+320 this year",
    trend: "up",
    caption: "Centralized lineage records with a growth-oriented view.",
  },
  {
    id: "m2",
    label: "Verified Members",
    value: "16,910",
    delta: "92% verified",
    trend: "up",
    caption: "Strong verification maturity across established branches.",
  },
  {
    id: "m3",
    label: "Family Branches",
    value: "915",
    delta: "14 major states",
    trend: "steady",
    caption: "Multi-state lineage coverage with clear branch hierarchy.",
  },
  {
    id: "m4",
    label: "Historical Documents",
    value: "5,421",
    delta: "23 awaiting linkage",
    trend: "steady",
    caption: "Documents, photos, and manuscripts ready for archive workflows.",
  },
];

export const generationData: ChartDatum[] = [
  { label: "Gen 10", value: 420 },
  { label: "Gen 11", value: 980 },
  { label: "Gen 12", value: 1730, accent: "primary" },
  { label: "Gen 13", value: 1480 },
  { label: "Gen 14", value: 1240 },
];

export const stateDistribution: ChartDatum[] = [
  { label: "Johor", value: 3200, accent: "primary" },
  { label: "Selangor", value: 2850 },
  { label: "Perlis", value: 845 },
  { label: "Pulau Pinang", value: 1140 },
  { label: "Kedah", value: 960 },
];

export const branchRanking: ChartDatum[] = [
  { label: "Al Haddad", value: 4120, accent: "primary" },
  { label: "Al Attas", value: 2930 },
  { label: "Al Jufri", value: 2350 },
];

export const growthSeries: ChartDatum[] = [
  { label: "1850", value: 30 },
  { label: "1900", value: 120 },
  { label: "1950", value: 420 },
  { label: "2000", value: 2800 },
  { label: "2025", value: 18300, accent: "primary" },
];

export const verificationBreakdown: ChartDatum[] = [
  { label: "Verified", value: 16910, accent: "primary" },
  { label: "Pending", value: 1020 },
  { label: "Review", value: 435 },
];

export const aiInsights: InsightRecord[] = [
  {
    id: "i1",
    title: "Johor remains the anchor state",
    summary:
      "Johor continues to hold the strongest concentration of recorded descendants and the most mature branch documentation.",
  },
  {
    id: "i2",
    title: "Generation 12 is the largest verified cohort",
    summary:
      "This generation carries the highest volume of verified descendants and is ideal for search, profile, and family tree exploration.",
  },
  {
    id: "i3",
    title: "Perlis verification is highly promising",
    summary:
      "More than 92% of Perlis-linked records appear ready for confident institutional reporting once review items are resolved.",
  },
  {
    id: "i4",
    title: "Migration storytelling creates stakeholder value",
    summary:
      "The Johor-to-Perlis movement provides a compelling narrative thread for both historical preservation and branch analytics.",
  },
];

export const portalMission = {
  title: "Preserving heritage. Connecting generations.",
  description:
    "A centralized digital platform to manage, preserve, verify, and explore Alawiyyin genealogy records across Malaysia through a dignified and trustworthy experience.",
};

export const portalMissionPoints = [
  "Centralized registry for genealogy data (nasab / salasilah).",
  "Secure verification workflow supported by documents and committee governance.",
  "Branch-based navigation across Malaysian states and generations.",
  "Heritage storytelling through migration history and historical timeline.",
];

export const portalAnnouncements = [
  {
    id: "a1",
    dateLabel: "Latest Update",
    title: "Genealogy records verification is now open for submissions",
    summary:
      "Members are encouraged to upload supporting documents to strengthen lineage confidence and preserve family history for future generations.",
    ctaLabel: "Open Family Search",
    href: "/search",
  },
  {
    id: "a2",
    dateLabel: "Community Notice",
    title: "Branch coordinators are invited to review incomplete profiles",
    summary:
      "Committee reviewers can prioritize duplicates, missing documents, and conflict cases to maintain a high-integrity registry.",
    ctaLabel: "View Analytics",
    href: "/analytics",
  },
  {
    id: "a3",
    dateLabel: "Heritage Archive",
    title: "Historical documents can be linked to individuals and events",
    summary:
      "Link manuscripts, certificates, and photographs to profiles so the family timeline becomes a living archive rather than a static database.",
    ctaLabel: "Open Timeline",
    href: "/timeline",
  },
];

export const roadmapPhases = [
  {
    label: "Phase 1",
    title: "Public Platform Launch",
    description:
      "Launch a polished public experience with search, profile, family tree, timeline, and analytics modules.",
  },
  {
    label: "Phase 2",
    title: "Operational Genealogy Core",
    description:
      "Implement real member records, branch management, governance flows, and document-linked profile management.",
  },
  {
    label: "Phase 3",
    title: "Intelligence Features",
    description:
      "Add relationship finder, executive reporting, migration intelligence, and AI-ready insights architecture.",
  },
];

export const documentHighlights = [
  "Birth certificate collection with reviewer assignment",
  "Marriage record verification across branches",
  "Historical manuscript linkage to key descendants",
  "Migration notes and branch registry mapping",
];

export const featuredPersonId = "p6";

export const personMap = new Map(people.map((person) => [person.id, person]));

export const getBranchById = (branchId: string) =>
  branches.find((branch) => branch.id === branchId);

export const getPersonById = (personId: string) => personMap.get(personId);

export const getRelatedPeople = (personIds: string[]) =>
  personIds
    .map((personId) => getPersonById(personId))
    .filter((person): person is PersonRecord => Boolean(person));
