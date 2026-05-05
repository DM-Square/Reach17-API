const express = require("express");
const router = express.Router();
const { getDB } = require("../config/database");
const CoursesService = require("../services/coursesService");
const { schemaCourse, schemaCourseFilters } = require("../validators/schemas");
const {
  validateInput,
  validateId,
} = require("../middleware/validateInput");
const asyncHandler = require("../middleware/asyncHandler");

let coursesService;

function init() {
  coursesService = new CoursesService(getDB());
}

router.get(
  "/",
  validateInput(schemaCourseFilters, "query"),
  asyncHandler(async (req, res) => {
    const filter = {};
    if (req.validatedData.name)
      filter.name = { $regex: req.validatedData.name, $options: "i" };
    if (req.validatedData.typeId) filter.typeId = req.validatedData.typeId;
    res.status(200).json(await coursesService.getAll(filter));
  }, "Errore nel recupero dei corsi."),
);

router.post(
  "/",
  validateInput(schemaCourse, "body"),
  asyncHandler(async (req, res) => {
    res.status(201).json(await coursesService.create(req.validatedData));
  }, "Errore nell'inserimento del corso."),
);

router.put(
  "/:id",
  validateId("id"),
  validateInput(schemaCourse, "body"),
  asyncHandler(async (req, res) => {
    res
      .status(200)
      .json(await coursesService.update(req.params.id, req.validatedData));
  }, "Errore nell'aggiornamento del corso."),
);

router.delete(
  "/:id",
  validateId("id"),
  asyncHandler(async (req, res) => {
    res.status(200).json(await coursesService.delete(req.params.id));
  }, "Errore nell'eliminazione del corso."),
);

module.exports = { router, init };
