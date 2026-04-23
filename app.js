const express = require("express");
const dotenv = require("dotenv").config();
const mongodb = require("mongodb");
const CoursesService = require("./src/services/coursesService");
const CourseTypesService = require("./src/services/courseTypesService");
const UniversitiesService = require("./src/services/universitiesService");
let coursesService;
let courseTypesService;
let universitiesService;

const app = express();
const port = process.env.PORT || 3000;

const courseTypes = [
  { _id: "ct_informatica", name: "Informatica" },
  { _id: "ct_economia", name: "Economia" },
  { _id: "ct_lettere", name: "Lettere" },
];

const courses = [
  // INFORMATICA
  { _id: "c_webdev", name: "Web Development", typeId: "ct_informatica" },
  { _id: "c_mobile", name: "Mobile App Development", typeId: "ct_informatica" },
  {
    _id: "c_ai",
    name: "Artificial Intelligence Basics",
    typeId: "ct_informatica",
  },

  // ECONOMIA
  { _id: "c_micro", name: "Microeconomia", typeId: "ct_economia" },
  { _id: "c_marketing", name: "Marketing Management", typeId: "ct_economia" },
  {
    _id: "c_finanza",
    name: "Finanza e Mercati Finanziari",
    typeId: "ct_economia",
  },

  // LETTERE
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

const MongoClient = mongodb.MongoClient;
const mongoUrl = process.env.MONGODB_URI;

let client;
let db;

// Funzione per connettersi a MongoDB una sola volta
async function connectDB() {
  try {
    client = await MongoClient.connect(mongoUrl);
    db = client.db();
    console.log("Connesso a MongoDB.");

    await db.collection("courseTypes").deleteMany({});
    await db.collection("courses").deleteMany({});
    await db.collection("universities").deleteMany({});

    await db.collection("courseTypes").insertMany(courseTypes);
    await db.collection("courses").insertMany(courses);
    await db.collection("universities").insertMany(universities);

    console.log("Dati inseriti con successo.");
  } catch (err) {
    console.error("Errore di connessione a MongoDB:", err);
    process.exit(1);
  }
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Avvio del server

app.listen(port, async () => {
  await connectDB();
  coursesService = new CoursesService(db);
  courseTypesService = new CourseTypesService(db);
  universitiesService = new UniversitiesService(db);
  console.log(`Server in esecuzione sulla porta ${port}`);
});

app.get("/", (req, res) => {
  res.send("Benvenuto a Reach17 API!");
});

// Endpoint per i tipi di corso

app.get("/courseTypes", async (req, res) => {
  try {
    const { name } = req.query;
    let filter = {};

    if (name) {
      // Filtra per nome (case-insensitive)
      filter.name = { $regex: name, $options: "i" };
    }

    const courseTypes = await courseTypesService.getCourseTypes(filter);
    res.status(200).json(courseTypes);
  } catch (err) {
    res.status(500).json({ error: "Errore nel recupero dei tipi di corso." });
  }
});

app.post("/courseTypes", async (req, res) => {
  try {
    const { name } = req.body;
    const result = await courseTypesService.createCourseType(name);
    res.status(201).json(result);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Errore nell'inserimento del tipo di corso." });
  }
});

app.put("/courseTypes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const result = await courseTypesService.updateCourseType(id, name);
    res.status(200).json(result);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Errore nell'aggiornamento del tipo di corso." });
  }
});

app.delete("/courseTypes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await courseTypesService.deleteCourseType(id);
    res.status(200).json(result);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Errore nell'eliminazione del tipo di corso." });
  }
});

// Endpoint per le università

app.get("/universities", async (req, res) => {
  try {
    const universities = await universitiesService.getUniversities();
    res.status(200).json(universities);
  } catch (err) {
    res.status(500).json({ error: "Errore nel recupero delle università." });
  }
});

app.post("/universities", async (req, res) => {
  try {
    const { name, courseIds } = req.body;
    const result = await universitiesService.createUniversity(name, courseIds);
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: "Errore nell'inserimento dell'università." });
  }
});

// Endpoint per i corsi

app.get("/courses", async (req, res) => {
  try {
    const { name, typeId } = req.query;
    let filter = {};

    if (name) {
      // Filtra per nome (case-insensitive)
      filter.name = { $regex: name, $options: "i" };
    }

    if (typeId) {
      // Filtra per tipo di corso
      filter.typeId = typeId;
    }

    const courses = await coursesService.getCourses(filter);
    res.status(200).json(courses);
  } catch (err) {
    res.status(500).json({ error: "Errore nel recupero dei corsi." });
  }
});

app.post("/courses", async (req, res) => {
  try {
    const { name, typeId } = req.body;
    const result = await coursesService.createCourse(name, typeId);
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: "Errore nell'inserimento del corso." });
  }
});

app.put("/courses/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, typeId } = req.body;
    const result = await coursesService.updateCourse(id, name, typeId);
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ error: "Errore nell'aggiornamento del corso." });
  }
});

app.delete("/courses/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await coursesService.deleteCourse(id);
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ error: "Errore nell'eliminazione del corso." });
  }
});

// Endpoint per le università

app.get("/universities", async (req, res) => {
  try {
    const universities = await universitiesService.getUniversities();
    res.status(200).json(universities);
  } catch (err) {
    res.status(500).json({ error: "Errore nel recupero delle università." });
  }
});

app.post("/universities", async (req, res) => {
  try {
    const { name, courseIds } = req.body;
    const result = await universitiesService.createUniversity(name, courseIds);
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: "Errore nell'inserimento dell'università." });
  }
});

app.put("/universities/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, courseIds } = req.body;
    const result = await universitiesService.updateUniversity(
      id,
      name,
      courseIds,
    );
    res.status(200).json(result);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Errore nell'aggiornamento dell'università." });
  }
});

app.delete("/universities/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await universitiesService.deleteUniversity(id);
    res.status(200).json(result);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Errore nell'eliminazione dell'università." });
  }
});

// Associare corsi a università

app.post("/universities/:id/courses", async (req, res) => {
  try {
    const { id } = req.params;
    const { courseId } = req.body;
    const result = await universitiesService.addCourseToUniversity(
      id,
      courseId,
    );
    res.status(200).json(result);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Errore nell'associazione del corso all'università." });
  }
});

app.delete("/universities/:id/courses", async (req, res) => {
  try {
    const { id } = req.params;
    const { courseId } = req.body;
    const result = await universitiesService.removeCourseFromUniversity(
      id,
      courseId,
    );
    res.status(200).json(result);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Errore nella rimozione del corso dall'università." });
  }
});

app.get("/universities/:id/courses", async (req, res) => {
  try {
    const { id } = req.params;
    const university = await universitiesService.getUniversityById(id);
    if (!university) {
      return res.status(404).json({ error: "Università non trovata." });
    }
    const courses = await coursesService.getCoursesByIds(university.courseIds);
    res.status(200).json(courses);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Errore nel recupero dei corsi dell'università." });
  }
});
