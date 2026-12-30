import { COMPANY_WHATSAPP_URL } from "./companyPublicInfo";

export type MiniScreenData = { app: string; title: string; card: { label: string; title: string; note: string; action?: string }; rows: [name: string, value: string][] };
export type EdveoApp = {
  id: "teaching" | "school" | "live";
  tone: string;
  name: string;
  audience: string;
  headline: string;
  line: string;
  site: string;
  /** Only set once the app is public in that store. An empty value shows "coming soon". */
  play?: string;
  appStore?: string;
  screens: { caption: string; image?: string; mini?: MiniScreenData }[];
  groups?: { title: string; items: string[] }[];
};

// Mini screens are simplified look-alikes with made-up names, never real student data.
export const teachingApp: EdveoApp = {
  id: "teaching", tone: "technology", name: "Edveo Teaching", audience: "For online teachers and their students",
  headline: "Your classes, in one app.", line: "Live classes, courses, tests and practice for online teachers and their students.",
  site: "/teaching", play: "https://play.google.com/store/apps/details?id=co.edveo.edveo",
  screens: [
    { caption: "Join your next class in one tap", image: "/apps/teaching-home.webp" },
    { caption: "Carry on where you stopped", image: "/apps/teaching-courses.webp" },
    { caption: "Practise by chapter and redo mistakes", image: "/apps/teaching-practice.webp" },
    { caption: "See where the marks were lost", image: "/apps/teaching-result.webp" },
    { caption: "Keep your courses in one place", image: "/apps/teaching-creator.webp" },
  ],
  groups: [
    { title: "Teachers", items: ["Schedule and run live classes", "Share video and PDF lessons", "Make tests and mark answers"] },
    { title: "Students", items: ["Join classes and watch lessons", "Take tests and see results", "Practise every day"] },
  ],
};

export const schoolApp: EdveoApp = {
  id: "school", tone: "operations", name: "Edveo School", audience: "For parents, teachers and school leaders",
  headline: "Your whole school, in one app.", line: "Attendance, fees, class diary and notices for parents, teachers and school leaders.",
  site: "/school",
  screens: [
    { caption: "Parents see the day at a glance", mini: { app: "Parent", title: "Good morning", card: { label: "Today", title: "Aadhya is at school", note: "Marked present at 9:05 AM" }, rows: [["Class diary", "2 new"], ["Fees", "Paid"], ["School bus", "On time"], ["Next exam", "Mon, Maths"]] } },
    { caption: "Teachers take attendance quickly", mini: { app: "Teacher", title: "Class 7 A", card: { label: "On now", title: "Take attendance", note: "28 of 30 present", action: "Submit attendance" }, rows: [["Arjun", "Present"], ["Diya", "Present"], ["Nikhil", "Absent"]] } },
    { caption: "Leaders know what needs attention", mini: { app: "Principal", title: "Today at school", card: { label: "Student attendance", title: "94% present", note: "Registers taken: 18 of 20" }, rows: [["Staff on leave", "3"], ["Leave to approve", "2"], ["School notices", "1 new"]] } },
  ],
  groups: [
    { title: "Parents", items: ["Attendance and leave requests", "Fees and report cards", "Class diary, events and the school bus"] },
    { title: "School team", items: ["Attendance and timetable for teachers", "Approvals and notices for principals", "Fee collection for owners"] },
  ],
};

export const liveApp: EdveoApp = {
  id: "live", tone: "branding", name: "Edveo Live", audience: "For one-to-one classes",
  headline: "One teacher. One student.", line: "A live classroom made for one-to-one lessons.",
  site: "https://edveo.live",
  screens: [{ caption: "One-to-one classes", mini: { app: "Live", title: "Your classes", card: { label: "Today, 5:00 PM", title: "Maths with Anjali", note: "One-to-one, 45 minutes", action: "Join class" }, rows: [["Class notes", "Ready"], ["Homework", "1 to do"], ["Next class", "Thu, 5:00 PM"]] } }],
};

export const edveoApps = [teachingApp, schoolApp, liveApp];
export const askAboutApp = (name: string) => `${COMPANY_WHATSAPP_URL}?text=${encodeURIComponent(`Hello Edveo, please tell me when the ${name} app is ready to download.`)}`;
