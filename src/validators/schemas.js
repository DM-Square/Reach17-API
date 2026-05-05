const Joi = require("joi");

const nameBase = Joi.string().min(3).max(100).trim();
const typeIdBase = Joi.string().min(1).max(100);

const schemaCourseType = Joi.object({
  name: nameBase.required(),
});

const schemaCourseTypeFilters = Joi.object({
  name: nameBase.optional(),
});

const schemaCourse = Joi.object({
  name: nameBase.required(),
  typeId: typeIdBase.required(),
});

const schemaCourseFilters = Joi.object({
  name: nameBase.optional(),
  typeId: typeIdBase.optional(),
});

const schemaUniversity = Joi.object({
  name: nameBase.required(),
  courseIds: Joi.array().items(Joi.string().required()).required(),
});

const schemaCourseAssociation = Joi.object({
  courseId: Joi.string().required(),
});

module.exports = {
  schemaCourseType,
  schemaCourseTypeFilters,
  schemaCourse,
  schemaCourseFilters,
  schemaUniversity,
  schemaCourseAssociation,
};
