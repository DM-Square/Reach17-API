const CoursesService = require("../../src/services/coursesService");

describe("CoursesService", () => {
  let coursesService;
  let dbStub;
  let collectionStub;

  beforeEach(() => {
    collectionStub = {
      find: jest.fn().mockReturnValue({
        toArray: jest
          .fn()
          .mockResolvedValue([
            {
              _id: "c_webdev",
              name: "Web Development",
              typeId: "ct_informatica",
            },
          ]),
      }),
      insertOne: jest.fn().mockResolvedValue({ insertedId: "new_course_id" }),
      updateOne: jest.fn().mockResolvedValue({}),
      deleteOne: jest.fn().mockResolvedValue({}),
    };

    dbStub = {
      collection: jest.fn().mockReturnValue(collectionStub),
    };

    coursesService = new CoursesService(dbStub);
  });

  describe("getAll", () => {
    test("dovrebbe ritornare i corsi", async () => {
      const result = await coursesService.getAll();

      expect(result).toBeInstanceOf(Array);
      expect(result[0]).toHaveProperty("name", "Web Development");
      expect(dbStub.collection).toHaveBeenCalledWith("courses");
    });

    test("dovrebbe filtrare per typeId", async () => {
      const result = await coursesService.getAll({ typeId: "ct_informatica" });

      expect(result).toBeInstanceOf(Array);
      expect(collectionStub.find).toHaveBeenCalledWith({
        typeId: "ct_informatica",
      });
    });
  });

  describe("create", () => {
    test("dovrebbe creare un nuovo corso", async () => {
      const result = await coursesService.create({
        name: "Python Basics",
        typeId: "ct_informatica",
      });

      expect(result).toHaveProperty("_id", "new_course_id");
      expect(result).toHaveProperty("name", "Python Basics");
      expect(collectionStub.insertOne).toHaveBeenCalledTimes(1);
    });
  });

  describe("update", () => {
    test("dovrebbe aggiornare un corso", async () => {
      const result = await coursesService.update("c_webdev", {
        name: "Advanced Web Development",
        typeId: "ct_informatica",
      });

      expect(result).toHaveProperty("message", "Corso aggiornato con successo.");
      expect(collectionStub.updateOne).toHaveBeenCalledTimes(1);
    });
  });

  describe("delete", () => {
    test("dovrebbe eliminare un corso", async () => {
      const result = await coursesService.delete("c_webdev");

      expect(result).toHaveProperty("message", "Corso eliminato con successo.");
      expect(collectionStub.deleteOne).toHaveBeenCalledTimes(1);
    });
  });
});
