// Service per gestire i tipi di corso

class CourseTypesService {
  constructor(db) {
    this.db = db;
  }

  async getCourseTypes(filter = {}) {
    return this.db.collection("courseTypes").find(filter).toArray();
  }

  async createCourseType(name) {
    const result = await this.db.collection("courseTypes").insertOne({ name });
    return { _id: result.insertedId, name };
  }

  async updateCourseType(id, name) {
    await this.db
      .collection("courseTypes")
      .updateOne({ _id: id }, { $set: { name } });
    return { message: "Tipo di corso aggiornato con successo." };
  }

  async deleteCourseType(id) {
    await this.db.collection("courseTypes").deleteOne({ _id: id });
    return { message: "Tipo di corso eliminato con successo." };
  }
}

module.exports = CourseTypesService;
