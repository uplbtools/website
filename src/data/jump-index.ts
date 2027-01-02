export type JumpCategory = "course" | "building" | "program" | "wiki";

export interface JumpItem {
  id: string;
  label: string;
  sublabel: string;
  category: JumpCategory;
  destination: "Room TBA" | "Elbi GradeSim" | "Wiki";
  href: string;
  external: boolean;
  keywords: string;
}

export const QUICK_JUMP_CHIPS = [
  "CMSC 21",
  "PSLH",
  "PhySci",
  "BSCS",
  "BSABME",
  "Latin honors",
  "4.0 removal",
] as const;

const COURSES: Array<[string, string]> = [
  ["CMSC 12", "Foundations of Computer Science"],
  ["CMSC 21", "Fundamentals of Programming"],
  ["CMSC 22", "Object-Oriented Programming"],
  ["CMSC 23", "Mobile Computing"],
  ["CMSC 56", "Discrete Mathematical Structures in CS I"],
  ["CMSC 123", "Data Structures"],
  ["MATH 27", "Analytic Geometry and Calculus I"],
  ["MATH 28", "Analytic Geometry and Calculus II"],
  ["STAT 1", "Elementary Statistics"],
  ["CHEM 18", "University Chemistry"],
  ["PHYS 51", "General Physics I"],
  ["BIO 11", "Fundamentals of Biology"],
  ["STS 1", "Science, Technology, and Society"],
  ["ETHICS 1", "Ethics and Moral Reasoning in Everyday Life"],
  ["KAS 1", "Kasaysayan ng Pilipinas"],
  ["COMM 10", "Critical Perspectives in Communication"],
  ["WIKA 1", "Wika, Kultura, at Lipunan"],
  ["ARTS 1", "Critical Perspectives in the Arts"],
  ["PI 10", "The Life and Works of Jose Rizal"],
  ["HK 11", "Wellness and Physical Fitness"],
  ["NSTP 1", "National Service Training Program I"],
];

const BUILDINGS: Array<[string, string, string]> = [
  ["PSLH", "Physical Sciences Lecture Hall", "pslh physci lecture hall cas"],
  ["PhySci", "Physical Sciences Building", "physci ps wing a b c cas ics"],
  ["NCAS", "New College of Arts and Sciences Building", "ncas auditorium cas"],
  ["HUM / CAS", "Humanities Building", "hum humanities cas building"],
  ["CEAT", "College of Engineering and Agro-Industrial Technology", "ceat engineering"],
  ["CEM", "College of Economics and Management", "cem economics management"],
  ["CFNR", "College of Forestry and Natural Resources", "cfnr forestry upper campus"],
  ["CHE", "College of Human Ecology", "che human ecology nutrition"],
  ["CVM", "College of Veterinary Medicine", "cvm vetmed"],
  ["CDC", "College of Development Communication", "cdc devcom"],
  ["CAFS", "College of Agriculture and Food Science", "cafs agri agronomy"],
  ["IC", "Institute of Chemistry Building", "ic chemistry wing"],
  ["IBS", "Institute of Biological Sciences", "ibs biology"],
  ["ICS", "Institute of Computer Science", "ics cmsc physci"],
  ["Baker Hall", "Baker Memorial Hall", "baker hall pe hk"],
  ["Main Library", "UPLB Main Library", "mainlib library study"],
  ["SU", "Student Union Building", "su student union canteen"],
  ["DL Umali Hall", "Dioscoro L. Umali Auditorium", "dl umali hall auditorium"],
];

// Real UPLB undergraduate degree programs matching gradesim-website/src/lib/data/programs.json
const PROGRAMS: Array<[string, string, string, string?]> = [
  ["BSCS", "BS Computer Science", "CAS"],
  ["BSMATH", "BS Mathematics", "CAS"],
  ["BSAPMATH", "BS Applied Mathematics", "CAS"],
  ["BSSTAT", "BS Statistics", "CAS"],
  ["BSMST", "BS Mathematics and Science Teaching", "CAS"],
  ["BSBIO", "BS Biology", "CAS"],
  ["BSCHEM", "BS Chemistry", "CAS"],
  ["BSAPPHY", "BS Applied Physics", "CAS"],
  ["BACOMM", "BA Communication Arts", "CAS"],
  ["BASOCIO", "BA Sociology", "CAS"],
  ["BAPHILO", "BA Philosophy", "CAS"],
  ["AASS", "Associate in Arts (Sports Studies)", "CAS", "AA-Sports-Studies"],
  ["BSAGRI", "BS Agriculture", "CAFS"],
  ["BSABIO", "BS Agricultural Biotechnology", "CAFS"],
  ["BSFST", "BS Food Science and Technology", "CAFS"],
  ["BSACHEM", "BS Agricultural Chemistry", "CAFS"],
  ["BSABE", "BS Agricultural and Biosystems Engineering", "CEAT"],
  ["BSCHE", "BS Chemical Engineering", "CEAT"],
  ["BSCE", "BS Civil Engineering", "CEAT"],
  ["BSEE", "BS Electrical Engineering", "CEAT"],
  ["BSIE", "BS Industrial Engineering", "CEAT"],
  ["BSME", "BS Mechanical Engineering", "CEAT"],
  ["BSMATE", "BS Materials Engineering", "CEAT"],
  ["BSECON", "BS Economics", "CEM"],
  ["BSAAE", "BS Agricultural and Applied Economics", "CEM"],
  ["BSABME", "BS Agribusiness Management and Entrepreneurship", "CEM", "BS-Agribusiness-Management-Entrepreneurship"],
  ["AAENTREP", "Associate in Arts in Entrepreneurship", "CEM", "AA-Entrepreneurship"],
  ["BSACCT", "BS Accountancy", "CEM"],
  ["BSFOR", "BS Forestry", "CFNR"],
  ["AAFOR", "Associate of Science in Forestry", "CFNR", "Associate-in-Forestry"],
  ["BSHE", "BS Human Ecology", "CHE"],
  ["BSNUTRI", "BS Nutrition", "CHE"],
  ["BSDC", "BS Development Communication", "CDC"],
  ["ASDC", "Associate of Science in Development Communication", "CDC", "AS-Development-Communication"],
  ["DVM", "Doctor of Veterinary Medicine", "CVM"],
];

const WIKI_ITEMS: Array<[string, string, string, string]> = [
  ["gwa", "How UPLB computes your GWA", "Formula, excluded HK/PE & NSTP, INC/DRP/4.0/5.0", "gwa formula inc drp grade weighted average"],
  ["latin-honors", "Latin honors at UPLB", "Summa 1.20, Magna 1.45, Cum Laude 1.75, underload", "latin honors summa magna cum laude underload residency"],
  ["scholars", "University Scholar & College Scholar", "1.45 US / 1.75 CS cutoffs and 15-unit minimum", "us cs university scholar college scholar deans list"],
  ["scholastic-standing", "Scholastic standing at UPLB", "Good standing, warning, probation, dismissal, PD", "probation warning dismissal permanent disqualification standing"],
  ["retakes-and-removals", "Retakes and 4.0 removal exams", "Clearing 4.00 within 1 year and retaking 5.00", "4.0 4.00 5.0 5.00 removal exam retake fail"],
  ["shifting", "Shifting programs at UPLB", "30-unit minimum, S1/S2/T1/T2 rules, crediting", "shift shifting transfer s1 s2 t1 t2 credit"],
  ["using-room-tba", "Using Room TBA", "Find rooms, plan schedules, save offline maps", "room tba guide offline map planner directions"],
  ["section-times", "AMIS section times", "WF vs TTh letter ladders, L/R/C suffixes, NSTP/HK", "amis section codes wf tth schedule lec lab rct"],
  ["glossary", "UPLB glossary", "TBA, LH, LR, AB, WF, CAS, CEAT and campus terms", "glossary abbreviations acronyms tba lh amis"],
  ["jeepney-guide", "Jeepneys and buses around UPLB", "Kaliwa, Kanan, Forestry routes, fares, Manila buses", "jeepney jeep bus transit kaliwa kanan forestry fare"],
  ["campus-curfew", "Campus curfew and dorm permits", "10 PM-5 AM curfew hours and UP dorm return permits", "curfew dorm permit up dorms return late night"],
  ["emergency-hotlines", "Emergency hotlines around UPLB", "911, UHS, UPLB police, Los Baños rescue & medical", "emergency hotline police fire medical uhs hospital 911"],
  ["upcat-at-uplb", "Taking the UPCAT at UPLB", "Test permit tips, gates, campus transport, offline map", "upcat exam permit testing center directions"],
  ["fork-for-your-campus", "Fork Room TBA for your campus", "Replace UPLB data, config, and deploy for another school", "fork campus open source self host deploy"],
];

export const jumpIndex: JumpItem[] = [
  ...WIKI_ITEMS.map(([slug, label, sublabel, keywords]) => ({
    id: `wiki-${slug}`,
    label,
    sublabel,
    category: "wiki" as const,
    destination: "Wiki" as const,
    href: `/wiki/${slug}/`,
    external: false,
    keywords: `${label} ${sublabel} ${keywords}`.toLowerCase(),
  })),
  ...COURSES.map(([code, title]) => ({
    id: `course-${code.toLowerCase().replace(/\s+/g, "-")}`,
    label: code,
    sublabel: title,
    category: "course" as const,
    destination: "Room TBA" as const,
    href: `https://room-tba.uplb.tools/planner?q=${encodeURIComponent(code)}`,
    external: true,
    keywords: `${code} ${title} course class schedule timetable`.toLowerCase(),
  })),
  ...BUILDINGS.map(([code, name, extra]) => ({
    id: `bldg-${code.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    label: code,
    sublabel: name,
    category: "building" as const,
    destination: "Room TBA" as const,
    href: `https://room-tba.uplb.tools/?q=${encodeURIComponent(code)}`,
    external: true,
    keywords: `${code} ${name} ${extra} room building map`.toLowerCase(),
  })),
  ...PROGRAMS.map(([code, name, college, slug = name.replaceAll(" ", "-")]) => ({
    id: `prog-${code.toLowerCase()}`,
    label: code,
    sublabel: `${name} (${college})`,
    category: "program" as const,
    destination: "Elbi GradeSim" as const,
    href: `https://gradesim.uplb.tools/curricula/${slug}/`,
    external: true,
    keywords: `${code} ${name} ${college} curriculum checklist degree program`.toLowerCase(),
  })),
];
