const {
  validateInput,
  validateId,
} = require("../../src/middleware/validateInput");
const Joi = require("joi");

const schemaName = Joi.object({
  name: Joi.string().required(),
});

const schemaNameOptional = Joi.object({
  name: Joi.string().optional(),
});

describe("validateInput Middleware", () => {
  let req, res, next;

  beforeEach(() => {
    req = {
      body: {},
      query: {},
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    next = jest.fn();
  });

  describe("validateInput", () => {
    test("dovrebbe passare validazione se body è corretto", () => {
      req.body = { name: "Test" };
      const middleware = validateInput(schemaName, "body");

      middleware(req, res, next);

      expect(next).toHaveBeenCalledTimes(1);
      expect(req.validatedData).toEqual({ name: "Test" });
    });

    test("dovrebbe fallire validazione se body è invalido", () => {
      req.body = {};
      const middleware = validateInput(schemaName, "body");

      middleware(req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledTimes(1);
      expect(next).not.toHaveBeenCalled();
    });

    test("dovrebbe validare query parameters", () => {
      req.query = { name: "Search" };
      const middleware = validateInput(schemaNameOptional, "query");

      middleware(req, res, next);

      expect(next).toHaveBeenCalledTimes(1);
      expect(req.validatedData).toEqual({ name: "Search" });
    });
  });

  describe("validateId", () => {
    test("dovrebbe passare se l'ID è una stringa non vuota", () => {
      req.params = { id: "ct_informatica" };

      const middleware = validateId("id");
      middleware(req, res, next);

      expect(next).toHaveBeenCalledTimes(1);
    });

    test("dovrebbe fallire se l'ID è una stringa vuota", () => {
      req.params = { id: "" };

      const middleware = validateId("id");
      middleware(req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(next).not.toHaveBeenCalled();
    });

    test("dovrebbe fallire se l'ID è assente", () => {
      req.params = {};

      const middleware = validateId("id");
      middleware(req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(next).not.toHaveBeenCalled();
    });
  });
});
