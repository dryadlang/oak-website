# Oak Package Manager Registry API

Next.js API for the Oak Package Manager registry that integrates with Gogs Git server.

## Features

- **Package Management**: List, create, and manage packages
- **Gogs Integration**: Uses Gogs as the Git repository backend
- **Oak CLI Integration**: Interfaces with the Oak CLI for package operations
- **RESTful API**: Clean REST endpoints for package operations

## API Endpoints

### GET /api/packages
Lists all available packages in the registry.

**Response:**
```json
{
  "packages": [
    {
      "name": "package-name",
      "description": "Package description",
      "url": "https://gogs.example.com/dryad-packages/package-name",
      "clone_url": "https://gogs.example.com/dryad-packages/package-name.git",
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-01T00:00:00Z"
    }
  ]
}
```

### POST /api/packages
Creates a new package repository.

**Request Body:**
```json
{
  "name": "package-name",
  "description": "Package description"
}
```

**Response:**
```json
{
  "package": {
    "name": "package-name",
    "description": "Package description",
    "url": "https://gogs.example.com/dryad-packages/package-name",
    "clone_url": "https://gogs.example.com/dryad-packages/package-name.git",
    "created_at": "2023-01-01T00:00:00Z",
    "updated_at": "2023-01-01T00:00:00Z"
  }
}
```

### GET /api/packages/[name]
Gets information about a specific package.

**Response:**
```json
{
  "package": {
    "name": "package-name",
    "description": "Package description",
    "url": "https://gogs.example.com/dryad-packages/package-name",
    "clone_url": "https://gogs.example.com/dryad-packages/package-name.git",
    "created_at": "2023-01-01T00:00:00Z",
    "updated_at": "2023-01-01T00:00:00Z"
  }
}
```

### POST /api/install/[name]
Installs a package using the Oak CLI.

**Request Body (optional):**
```json
{
  "version": "1.0.0"
}
```

**Response:**
```json
{
  "message": "Package installed successfully",
  "output": "Installation output..."
}
```

## Configuration

The API uses the following environment variables:

- `GOGS_URL`: Gogs server URL (default: http://localhost:10880)
- `GOGS_API_URL`: Gogs API URL (default: http://gogs:3000/api/v1)
- `GOGS_TOKEN`: Gogs authentication token
- `GOGS_OWNER`: Gogs organization/user for packages (default: dryad-packages)
- `OAK_CLI_PATH`: Path to Oak CLI executable (default: /app/dryad_base/target/release/oak)
- `PORT`: Server port (default: 3000)

## Development

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
npm start
```

## Docker

The API is containerized and can be run using Docker Compose. See the main project README for setup instructions.
