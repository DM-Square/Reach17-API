const express = require("express");
const router = express.Router();
const { getDB } = require("../config/database");
const UniversitiesService = require("../services/universitiesService");
const CoursesService = require("../services/coursesService");
const {
  schemaUniversity,
  schemaCourseAssociation,
} = require("../validators/schemas");
const {
  validateInput,
  validateId,
} = require("../middleware/validateInput");
const asyncHandler = require("../middleware/asyncHandler");

let universitiesService;
let coursesService;

function init() {
  const db = getDB();
  universitiesService = new UniversitiesService(db);
  coursesService = new CoursesService(db);
}

router.get(
  "/",
  asyncHandler(async (req, res) => {
    res.status(200).json(await universitiesService.getAll());
  }, "Errore nel recupero delle università."),
);

router.post(
  "/",
  validateInput(schemaUniversity, "body"),
  asyncHandler(async (req, res) => {
    res.status(201).json(await universitiesService.create(req.validatedData));
  }, "Errore nell'inserimento dell'università."),
);

router.put(
  "/:id",
  validateId("id"),
  validateInput(schemaUniversity, "body"),
  asyncHandler(async (req, res) => {
    res
      .status(200)
      .json(await universitiesService.update(req.params.id, req.validatedData));
  }, "Errore nell'aggiornamento dell'università."),
);

router.delete(
  "/:id",
  validateId("id"),
  asyncHandler(async (req, res) => {
    res.status(200).json(await universitiesService.delete(req.params.id));
  }, "Errore nell'eliminazione dell'università."),
);

router.post(
  "/:id/courses",
  validateId("id"),
  validateInput(schemaCourseAssociation, "body"),
  asyncHandler(async (req, res) => {
    res
      .status(200)
      .json(
        await universitiesService.addCourse(
          req.params.id,
          req.validatedData.courseId,
        ),
      );
  }, "Errore nell'associazione del corso all'università."),
);

router.delete(
  "/:id/courses",
  validateId("id"),
  validateInput(schemaCourseAssociation, "body"),
  asyncHandler(async (req, res) => {
    res
      .status(200)
      .json(
        await universitiesService.removeCourse(
          req.params.id,
          req.validatedData.courseId,
        ),
      );
  }, "Errore nella rimozione del corso dall'università."),
);

router.get(
  "/:id/courses",
  validateId("id"),
  asyncHandler(async (req, res) => {
    const university = await universitiesService.getById(req.params.id);
    if (!university)
      return res.status(404).json({ error: "Università non trovata." });
    res
      .status(200)
      .json(await coursesService.getCoursesByIds(university.courseIds));
  }, "Errore nel recupero dei corsi dell'università."),
);

module.exports = { router, init };
