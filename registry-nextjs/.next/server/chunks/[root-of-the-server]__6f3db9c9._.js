module.exports=[93695,(e,r,a)=>{r.exports=e.x("next/dist/shared/lib/no-fallback-error.external.js",()=>require("next/dist/shared/lib/no-fallback-error.external.js"))},32319,(e,r,a)=>{r.exports=e.x("next/dist/server/app-render/work-unit-async-storage.external.js",()=>require("next/dist/server/app-render/work-unit-async-storage.external.js"))},24725,(e,r,a)=>{r.exports=e.x("next/dist/server/app-render/after-task-async-storage.external.js",()=>require("next/dist/server/app-render/after-task-async-storage.external.js"))},18622,(e,r,a)=>{r.exports=e.x("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js",()=>require("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js"))},56704,(e,r,a)=>{r.exports=e.x("next/dist/server/app-render/work-async-storage.external.js",()=>require("next/dist/server/app-render/work-async-storage.external.js"))},70406,(e,r,a)=>{r.exports=e.x("next/dist/compiled/@opentelemetry/api",()=>require("next/dist/compiled/@opentelemetry/api"))},30056,e=>e.a(async(r,a)=>{try{let r=await e.y("pg");e.n(r),a()}catch(e){a(e)}},!0),84168,e=>e.a(async(r,a)=>{try{var s=e.i(30056),t=r([s]);[s]=t.then?(await t)():t;let T=new s.Pool({host:process.env.DB_HOST||"localhost",port:parseInt(process.env.DB_PORT||"5432"),database:process.env.DB_NAME||"oak_registry",user:process.env.DB_USER||"postgres",password:process.env.DB_PASSWORD||"password",max:20,idleTimeoutMillis:3e4,connectionTimeoutMillis:2e3});async function n(){try{await T.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        full_name VARCHAR(100),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `),await T.query(`
      CREATE TABLE IF NOT EXISTS packages (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) UNIQUE NOT NULL,
        description TEXT,
        owner_id INTEGER REFERENCES users(id),
        repository_url VARCHAR(500),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `),await T.query(`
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
    `),console.log("Database initialized successfully")}catch(e){throw console.error("Error initializing database:",e),e}}async function i(e,r,a,s){return(await T.query("INSERT INTO users (username, email, password_hash, full_name) VALUES ($1, $2, $3, $4) RETURNING id, username, email, full_name",[e,r,a,s])).rows[0]}async function o(e){return(await T.query("SELECT id, username, email, password_hash, full_name FROM users WHERE email = $1",[e])).rows[0]}async function p(e){return(await T.query("SELECT id, username, email, full_name FROM users WHERE id = $1",[e])).rows[0]}async function E(e,r,a,s){return(await T.query("INSERT INTO packages (name, description, owner_id, repository_url) VALUES ($1, $2, $3, $4) RETURNING *",[e,r,a,s])).rows[0]}async function c(){return(await T.query(`
    SELECT p.*, u.username as owner_username
    FROM packages p
    LEFT JOIN users u ON p.owner_id = u.id
    ORDER BY p.created_at DESC
  `)).rows}async function u(e){return(await T.query(`
    SELECT p.*, u.username as owner_username
    FROM packages p
    LEFT JOIN users u ON p.owner_id = u.id
    WHERE p.name = $1
  `,[e])).rows[0]}async function l(e,r,a,s,t,n){return(await T.query("INSERT INTO package_versions (package_id, version, filename, checksum, file_size, tarball_url) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",[e,r,a,s,t,n])).rows[0]}e.s(["createPackage",()=>E,"createPackageVersion",()=>l,"createUser",()=>i,"default",0,T,"getPackageByName",()=>u,"getPackages",()=>c,"getUserByEmail",()=>o,"getUserById",()=>p,"initDatabase",()=>n]),a()}catch(e){a(e)}},!1),24361,(e,r,a)=>{r.exports=e.x("util",()=>require("util"))},14747,(e,r,a)=>{r.exports=e.x("path",()=>require("path"))},98003,e=>{"use strict";let r={gogs:{url:process.env.GOGS_URL||"http://localhost:10880",apiUrl:process.env.GOGS_API_URL||"http://gogs:3000/api/v1",token:process.env.GOGS_TOKEN||"",owner:process.env.GOGS_OWNER||"dryad-packages"},oak:{cliPath:process.env.OAK_CLI_PATH||"/app/dryad_base/target/release/oak"},port:process.env.PORT||3e3};e.s(["config",0,r])},33405,(e,r,a)=>{r.exports=e.x("child_process",()=>require("child_process"))}];

//# sourceMappingURL=%5Broot-of-the-server%5D__6f3db9c9._.js.map