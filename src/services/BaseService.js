class BaseService {
  constructor(db, collectionName) {
    this.db = db;
    this.collectionName = collectionName;
  }

  col() {
    return this.db.collection(this.collectionName);
  }

  get updateMessage() {
    return "Aggiornato con successo.";
  }

  get deleteMessage() {
    return "Eliminato con successo.";
  }

  async getAll(filter = {}) {
    return this.col().find(filter).toArray();
  }

  async create(data) {
    const result = await this.col().insertOne(data);
    return { _id: result.insertedId, ...data };
  }

  async update(id, data) {
    await this.col().updateOne({ _id: id }, { $set: data });
    return { message: this.updateMessage };
  }

  async delete(id) {
    await this.col().deleteOne({ _id: id });
    return { message: this.deleteMessage };
  }
}

module.exports = BaseService;
