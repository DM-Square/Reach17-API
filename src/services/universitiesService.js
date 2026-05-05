const BaseService = require("./BaseService");

class UniversitiesService extends BaseService {
  constructor(db) {
    super(db, "universities");
  }

  get updateMessage() {
    return "Università aggiornata con successo.";
  }

  get deleteMessage() {
    return "Università eliminata con successo.";
  }

  async getById(id) {
    return this.col().findOne({ _id: id });
  }

  async addCourse(universityId, courseId) {
    await this.col().updateOne(
      { _id: universityId },
      { $addToSet: { courseIds: courseId } },
    );
    return { message: "Corso associato all'università con successo." };
  }

  async removeCourse(universityId, courseId) {
    await this.col().updateOne(
      { _id: universityId },
      { $pull: { courseIds: courseId } },
    );
    return { message: "Corso rimosso dall'università con successo." };
  }
}

module.exports = UniversitiesService;
