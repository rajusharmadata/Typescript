// Interfaces describe object shapes; optional fields use `?`.
interface Student {
  name: string;
  branch: string;
  cgpa: number;
  internship?: string;
}
function summary(s: Student): string {
  return `${s.name} (${s.branch}, CGPA ${s.cgpa})` +
    (s.internship ? ` — interned at ${s.internship}` : "");
}
console.log(summary({ name: "Raju", branch: "CSE", cgpa: 8.23, internship: "HolyConnect" }));
console.log(summary({ name: "Asha", branch: "ECE", cgpa: 9.1 }));
