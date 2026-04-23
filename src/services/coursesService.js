// Service per gestire i corsi

class CoursesService {
  constructor(db) {
    this.db = db;
  }
  async getCourses(filter = {}) {
    return this.db.collection("courses").find(filter).toArray();
  }

  async createCourse(name, typeId) {
    const result = await this.db
      .collection("courses")
      .insertOne({ name, typeId });
    return { _id: result.insertedId, name, typeId };
  }

  async updateCourse(id, name, typeId) {
    await this.db
      .collection("courses")
      .updateOne({ _id: id }, { $set: { name, typeId } });
    return { message: "Corso aggiornato con successo." };
  }

  async deleteCourse(id) {
    await this.db.collection("courses").deleteOne({ _id: id });
    return { message: "Corso eliminato con successo." };
  }
}

module.exports = CoursesService;
