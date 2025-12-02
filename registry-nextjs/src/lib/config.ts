export const config = {
  gogs: {
    url: process.env.GOGS_URL || 'http://localhost:10880', // Internal Docker URL
    publicUrl: process.env.GOGS_PUBLIC_URL || process.env.GOGS_URL || 'http://localhost:10880', // Public URL for clients
    apiUrl: process.env.GOGS_API_URL || 'http://gogs:3000/api/v1',
    token: process.env.GOGS_TOKEN || '',
    owner: process.env.GOGS_OWNER || 'dryad-packages',
  },
  oak: {
    cliPath: process.env.OAK_CLI_PATH || '/app/dryad_base/target/release/oak',
  },
  port: process.env.PORT || 3000,
};