const BaseService = require("./BaseService");

class CoursesService extends BaseService {
  constructor(db) {
    super(db, "courses");
  }

  get updateMessage() {
    return "Corso aggiornato con successo.";
  }

  get deleteMessage() {
    return "Corso eliminato con successo.";
  }

  async getCoursesByIds(ids) {
    return this.col().find({ _id: { $in: ids } }).toArray();
  }
}

module.exports = CoursesService;
