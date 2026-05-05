const courseTypes = [
  { _id: "ct_informatica", name: "Informatica" },
  { _id: "ct_economia", name: "Economia" },
  { _id: "ct_lettere", name: "Lettere" },
];

const courses = [
  { _id: "c_webdev", name: "Web Development", typeId: "ct_informatica" },
  { _id: "c_mobile", name: "Mobile App Development", typeId: "ct_informatica" },
  {
    _id: "c_ai",
    name: "Artificial Intelligence Basics",
    typeId: "ct_informatica",
  },
  { _id: "c_micro", name: "Microeconomia", typeId: "ct_economia" },
  { _id: "c_marketing", name: "Marketing Management", typeId: "ct_economia" },
  {
    _id: "c_finanza",
    name: "Finanza e Mercati Finanziari",
    typeId: "ct_economia",
  },
  { _id: "c_letteratura", name: "Letteratura Italiana", typeId: "ct_lettere" },
  { _id: "c_filosofia", name: "Filosofia", typeId: "ct_lettere" },
  { _id: "c_storia", name: "Storia Contemporanea", typeId: "ct_lettere" },
];

const universities = [
  {
    _id: "u_polimi",
    name: "Politecnico di Milano",
    courseIds: ["c_webdev", "c_mobile", "c_ai"],
  },
  {
    _id: "u_roma",
    name: "Università di Roma",
    courseIds: ["c_marketing", "c_filosofia", "c_storia"],
  },
  {
    _id: "u_bologna",
    name: "Università di Bologna",
    courseIds: ["c_micro", "c_finanza", "c_letteratura", "c_storia"],
  },
];

module.exports = { courseTypes, courses, universities };
