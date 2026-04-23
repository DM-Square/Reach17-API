// Service per gestire le università

class UniversitiesService {
  constructor(db) {
    this.db = db;
  }
  async getUniversities(filter = {}) {
    return this.db.collection("universities").find(filter).toArray();
  }
  async createUniversity(name, courseIds) {
    const result = await this.db
      .collection("universities")
      .insertOne({ name, courseIds });
    return { _id: result.insertedId, name, courseIds };
  }
  async updateUniversity(id, name, courseIds) {
    await this.db
      .collection("universities")
      .updateOne({ _id: id }, { $set: { name, courseIds } });
    return { message: "Università aggiornata con successo." };
  }

  async deleteUniversity(id) {
    await this.db.collection("universities").deleteOne({ _id: id });
    return { message: "Università eliminata con successo." };
  }
}

module.exports = UniversitiesService;
