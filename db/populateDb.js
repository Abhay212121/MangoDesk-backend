require('dotenv').config();
const { Client } = require('pg');

const createDataSQL = `
DROP TABLE IF EXISTS meetings_data;

CREATE TABLE IF NOT EXISTS meetings_data (
    meeting_id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    meeting_title TEXT,
    meeting_summary TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;



async function main() {
    console.log('Sending...');
    const client = new Client({
        connectionString: process.env.CONNECTION_STRING,
    });

    try {
        await client.connect();
        await client.query(createDataSQL);
        console.log('Done!');
    } catch (err) {
        console.error('Error executing query:', err);
    } finally {
        await client.end();
    }
}

main();