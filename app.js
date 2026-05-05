const express = require("express");
require("dotenv").config();

const { connectDB, getClient, seedDB } = require("./src/config/database");
const { courseTypes, courses, universities } = require("./src/data/seed");
const courseTypesRoutes = require("./src/routes/courseTypes");
const coursesRoutes = require("./src/routes/courses");
const universitiesRoutes = require("./src/routes/universities");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Benvenuto a Reach17 API!");
});

app.use("/courseTypes", courseTypesRoutes.router);
app.use("/courses", coursesRoutes.router);
app.use("/universities", universitiesRoutes.router);

async function shutdown(signal) {
  console.log(`${signal} ricevuto, chiusura in corso...`);
  try {
    const client = getClient();
    await client.close();
  } catch (_) {}
  process.exit(0);
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

async function start() {
  await connectDB(process.env.MONGODB_URI);

  if (process.env.NODE_ENV !== "production") {
    await seedDB([
      ["courseTypes", courseTypes],
      ["courses", courses],
      ["universities", universities],
    ]);
  }

  [courseTypesRoutes, coursesRoutes, universitiesRoutes].forEach((r) =>
    r.init(),
  );
  app.listen(port, () => {
    console.log(`Server in esecuzione sulla porta ${port}`);
  });
}

start();
