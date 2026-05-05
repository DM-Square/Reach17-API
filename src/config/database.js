const { MongoClient } = require("mongodb");

let client;
let db;

async function connectDB(mongoUrl) {
  try {
    client = await MongoClient.connect(mongoUrl);
    db = client.db();
    console.log("Connesso a MongoDB.");
  } catch (err) {
    console.error("Errore di connessione a MongoDB:", err);
    process.exit(1);
  }
}

async function seedDB(collections) {
  try {
    for (const [name, data] of collections) {
      await db.collection(name).deleteMany({});
      await db.collection(name).insertMany(data);
    }
    console.log("Dati inseriti con successo.");
  } catch (err) {
    console.error("Errore nel seeding:", err);
    process.exit(1);
  }
}

function getDB() {
  if (!db) {
    throw new Error("Database non inizializzato.");
  }
  return db;
}

function getClient() {
  if (!client) {
    throw new Error("Client non inizializzato.");
  }
  return client;
}

module.exports = {
  connectDB,
  seedDB,
  getDB,
  getClient,
};
