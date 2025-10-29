const db = require("./client");
const { createMovie } = require("./queries/movies");

async function createTables(dbClient) {
  try {
    const SQL = `
    DROP TABLE IF EXISTS movies CASCADE;
    DROP TABLE IF EXISTS tickets;
    DROP TABLE IF EXISTS reviews;

       CREATE TABLE movies(
        id SERIAL PRIMARY KEY,
        name VARCHAR(64) NOT NULL, 
        release_date DATE NOT NULL,
        running_time INTEGER NOT NULL
       );

       CREATE TABLE reviews(
        id SERIAL PRIMARY KEY, 
        content TEXT NOT NULL, 
        author VARCHAR(64) NOT NULL, 
        created_at TIMESTAMP DEFAULT NOW(), 
        updated_at TIMESTAMP DEFAULT NOW()
       );

       CREATE TABLE tickets(
        id SERIAL PRIMARY KEY,
        price NUMERIC NOT NULL, 
        movie_id INTEGER REFERENCES movies(id)
       )
    `;
    console.log("CREATING TABLES...");
    await dbClient.query(SQL);
    console.log("TABLES CREATED!");
  } catch (err) {
    console.error(err);
  }
}

async function seedDB() {
  console.log("Connecting to db...");
  // calling the connect() method on the pg client object - this connects
  // the client to the database, using the DB connection string we passed to
  // the constructor when we created this object
  await db.connect();
  console.log("Successfully connected!");
  await createTables(db);
  const movie1 = await createMovie({
    name: "Amadeus",
    releaseDate: "1984-01-01",
    runningTime: 130,
  });
  console.log(movie1);
  const movie2 = await createMovie({
    name: "The Seventh Seal",
    releaseDate: "1954-01-01",
    runningTime: 90,
  });
  console.log(movie2);
  await db.end();
  console.log("DB connection stopped");
}

seedDB();
