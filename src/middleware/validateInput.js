const validateInput = (schema, source = "body") => {
  return (req, res, next) => {
    const dataToValidate = source === "body" ? req.body : req.query;
    const { error, value } = schema.validate(dataToValidate);

    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    req.validatedData = value;
    next();
  };
};

const validateId = (paramName = "id") => {
  return (req, res, next) => {
    const id = req.params[paramName];
    if (!id || typeof id !== "string" || id.trim() === "") {
      return res.status(400).json({ error: "ID non valido." });
    }
    next();
  };
};

module.exports = {
  validateInput,
  validateId,
};
