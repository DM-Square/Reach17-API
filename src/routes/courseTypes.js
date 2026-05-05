const express = require("express");
const router = express.Router();
const { getDB } = require("../config/database");
const CourseTypesService = require("../services/courseTypesService");
const {
  schemaCourseType,
  schemaCourseTypeFilters,
} = require("../validators/schemas");
const {
  validateInput,
  validateId,
} = require("../middleware/validateInput");
const asyncHandler = require("../middleware/asyncHandler");

let courseTypesService;

function init() {
  courseTypesService = new CourseTypesService(getDB());
}

router.get(
  "/",
  validateInput(schemaCourseTypeFilters, "query"),
  asyncHandler(async (req, res) => {
    const filter = {};
    if (req.validatedData.name)
      filter.name = { $regex: req.validatedData.name, $options: "i" };
    res.status(200).json(await courseTypesService.getAll(filter));
  }, "Errore nel recupero dei tipi di corso."),
);

router.post(
  "/",
  validateInput(schemaCourseType, "body"),
  asyncHandler(async (req, res) => {
    res.status(201).json(await courseTypesService.create(req.validatedData));
  }, "Errore nell'inserimento del tipo di corso."),
);

router.put(
  "/:id",
  validateId("id"),
  validateInput(schemaCourseType, "body"),
  asyncHandler(async (req, res) => {
    res
      .status(200)
      .json(await courseTypesService.update(req.params.id, req.validatedData));
  }, "Errore nell'aggiornamento del tipo di corso."),
);

router.delete(
  "/:id",
  validateId("id"),
  asyncHandler(async (req, res) => {
    res.status(200).json(await courseTypesService.delete(req.params.id));
  }, "Errore nell'eliminazione del tipo di corso."),
);

module.exports = { router, init };
