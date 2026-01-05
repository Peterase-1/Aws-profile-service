import dotenv from 'dotenv';
import { Client } from 'pg';

dotenv.config();

const createTableQuery = `
  CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    profile_image_key VARCHAR(255)
  );
`;

const initDb = async () => {
  if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL is not defined in .env');
    process.exit(1);
  }

  // 1. Extract database name from connection string
  // Format: postgresql://user:pass@host:port/dbname
  const urlParts = process.env.DATABASE_URL.split('/');
  const dbName = urlParts.pop(); // 'profile_db'
  const connectionStringWithoutDb = urlParts.join('/'); // 'postgresql://user:pass@host:port'

  // 2. Connect to default 'postgres' database to create the target database
  const client = new Client({
    connectionString: `${connectionStringWithoutDb}/postgres`,
  });

  try {
    await client.connect();

    // Check if database exists
    const res = await client.query(`SELECT 1 FROM pg_database WHERE datname = $1`, [dbName]);

    if (res.rowCount === 0) {
      console.log(`Database ${dbName} does not exist. Creating...`);
      // Cannot run CREATE DATABASE inside a transaction block, so just run it directly
      await client.query(`CREATE DATABASE "${dbName}"`);
      console.log(`Database ${dbName} created successfully.`);
    } else {
      console.log(`Database ${dbName} already exists.`);
    }
  } catch (err) {
    console.error('Error checking/creating database:', err);
    process.exit(1);
  } finally {
    await client.end();
  }

  // 3. Connect to the actual database to create tables
  const dbClient = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    await dbClient.connect();
    await dbClient.query(createTableQuery);
    console.log('Users table created successfully');
    process.exit(0);
  } catch (err) {
    console.error('Error creating table:', err);
    process.exit(1);
  } finally {
    await dbClient.end();
  }
};

initDb();
