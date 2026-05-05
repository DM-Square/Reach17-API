const BaseService = require("./BaseService");

class CourseTypesService extends BaseService {
  constructor(db) {
    super(db, "courseTypes");
  }

  get updateMessage() {
    return "Tipo di corso aggiornato con successo.";
  }

  get deleteMessage() {
    return "Tipo di corso eliminato con successo.";
  }
}

module.exports = CourseTypesService;
