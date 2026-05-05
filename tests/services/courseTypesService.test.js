const CourseTypesService = require("../../src/services/courseTypesService");

describe("CourseTypesService", () => {
  let courseTypesService;
  let dbStub;
  let collectionStub;

  beforeEach(() => {
    collectionStub = {
      find: jest.fn().mockReturnValue({
        toArray: jest
          .fn()
          .mockResolvedValue([{ _id: "ct_informatica", name: "Informatica" }]),
      }),
      insertOne: jest.fn().mockResolvedValue({ insertedId: "new_id_123" }),
      updateOne: jest.fn().mockResolvedValue({}),
      deleteOne: jest.fn().mockResolvedValue({}),
    };

    dbStub = {
      collection: jest.fn().mockReturnValue(collectionStub),
    };

    courseTypesService = new CourseTypesService(dbStub);
  });

  describe("getAll", () => {
    test("dovrebbe ritornare i tipi di corso", async () => {
      const result = await courseTypesService.getAll();

      expect(result).toBeInstanceOf(Array);
      expect(result[0]).toHaveProperty("name", "Informatica");
      expect(dbStub.collection).toHaveBeenCalledWith("courseTypes");
    });
  });

  describe("create", () => {
    test("dovrebbe creare un nuovo tipo di corso", async () => {
      const result = await courseTypesService.create({ name: "Matematica" });

      expect(result).toHaveProperty("_id", "new_id_123");
      expect(result).toHaveProperty("name", "Matematica");
      expect(collectionStub.insertOne).toHaveBeenCalledTimes(1);
    });
  });

  describe("update", () => {
    test("dovrebbe aggiornare un tipo di corso", async () => {
      const result = await courseTypesService.update("ct_informatica", {
        name: "Informatica Avanzata",
      });

      expect(result).toHaveProperty(
        "message",
        "Tipo di corso aggiornato con successo.",
      );
      expect(collectionStub.updateOne).toHaveBeenCalledTimes(1);
    });
  });

  describe("delete", () => {
    test("dovrebbe eliminare un tipo di corso", async () => {
      const result = await courseTypesService.delete("ct_informatica");

      expect(result).toHaveProperty(
        "message",
        "Tipo di corso eliminato con successo.",
      );
      expect(collectionStub.deleteOne).toHaveBeenCalledTimes(1);
    });
  });
});
