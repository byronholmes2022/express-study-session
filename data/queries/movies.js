const db = require("../client");

async function createMovie({ name, releaseDate, runningTime }) {
  try {
    const SQL = `
        INSERT INTO movies(name, release_date, running_time)
        VALUES($1, $2, $3) RETURNING *
    `;
    const {
      rows: [movie],
    } = await db.query(SQL, [name, releaseDate, runningTime]);
    return movie;
  } catch (err) {
    console.error(err);
  }
}

module.exports = { createMovie };
