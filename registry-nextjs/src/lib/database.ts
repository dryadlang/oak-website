import { Pool } from 'pg';

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'oak_registry',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export default pool;

// Database initialization
export async function initDatabase() {
  try {
    // Create users table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        full_name VARCHAR(100),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create packages table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS packages (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) UNIQUE NOT NULL,
        description TEXT,
        owner_id INTEGER REFERENCES users(id),
        repository_url VARCHAR(500),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create package_versions table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS package_versions (
        id SERIAL PRIMARY KEY,
        package_id INTEGER REFERENCES packages(id) ON DELETE CASCADE,
        version VARCHAR(50) NOT NULL,
        filename VARCHAR(255),
        checksum VARCHAR(255),
        file_size BIGINT,
        tarball_url VARCHAR(500),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(package_id, version)
      )
    `);

    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
}

// User operations
export async function createUser(username: string, email: string, passwordHash: string, fullName?: string) {
  const result = await pool.query(
    'INSERT INTO users (username, email, password_hash, full_name) VALUES ($1, $2, $3, $4) RETURNING id, username, email, full_name',
    [username, email, passwordHash, fullName]
  );
  return result.rows[0];
}

export async function getUserByEmail(email: string) {
  const result = await pool.query(
    'SELECT id, username, email, password_hash, full_name FROM users WHERE email = $1',
    [email]
  );
  return result.rows[0];
}

export async function getUserByUsername(username: string) {
  const result = await pool.query(
    'SELECT id, username, email, password_hash, full_name FROM users WHERE username = $1',
    [username]
  );
  return result.rows[0];
}

export async function getUserById(id: number) {
  const result = await pool.query(
    'SELECT id, username, email, full_name FROM users WHERE id = $1',
    [id]
  );
  return result.rows[0];
}

// Package operations
export async function createPackage(name: string, description: string, ownerId: number, repositoryUrl?: string) {
  const result = await pool.query(
    'INSERT INTO packages (name, description, owner_id, repository_url) VALUES ($1, $2, $3, $4) RETURNING *',
    [name, description, ownerId, repositoryUrl]
  );
  return result.rows[0];
}

export async function getPackages() {
  const result = await pool.query(`
    SELECT p.*, u.username as owner_username
    FROM packages p
    LEFT JOIN users u ON p.owner_id = u.id
    ORDER BY p.created_at DESC
  `);
  return result.rows;
}

export async function getPackageByName(name: string) {
  const result = await pool.query(`
    SELECT p.*, u.username as owner_username
    FROM packages p
    LEFT JOIN users u ON p.owner_id = u.id
    WHERE p.name = $1
  `, [name]);
  return result.rows[0];
}

export async function createPackageVersion(
  packageId: number,
  version: string,
  filename: string,
  checksum: string,
  fileSize: number,
  tarballUrl?: string
) {
  const result = await pool.query(
    'INSERT INTO package_versions (package_id, version, filename, checksum, file_size, tarball_url) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    [packageId, version, filename, checksum, fileSize, tarballUrl]
  );
  return result.rows[0];
}

export async function getPackageVersions(packageId: number) {
  const result = await pool.query(
    'SELECT * FROM package_versions WHERE package_id = $1 ORDER BY created_at DESC',
    [packageId]
  );
  return result.rows;
}

export async function getPackageVersion(packageId: number, version: string) {
  const result = await pool.query(
    'SELECT * FROM package_versions WHERE package_id = $1 AND version = $2',
    [packageId, version]
  );
  return result.rows[0];
}