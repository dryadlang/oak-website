# Oak Package Manager Registry Frontend

Modern, responsive web interface for the Oak Package Manager registry, built with Next.js and Tailwind CSS.

## Features

- **Modern UI**: Clean, responsive design inspired by npm's website
- **Package Discovery**: Browse and search through available packages
- **Package Details**: Comprehensive package information pages
- **User Authentication**: Sign up and sign in functionality
- **Mobile Friendly**: Fully responsive design for all devices

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS with custom design system
- **Icons**: Lucide React icons
- **HTTP Client**: Axios for API communication
- **TypeScript**: Full type safety throughout the application

## Getting Started

### Prerequisites
- Node.js 20+
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open [http://localhost:3001](http://localhost:3001) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── globals.css        # Global styles and Tailwind imports
│   ├── layout.tsx         # Root layout component
│   └── page.tsx           # Home page
├── components/            # Reusable UI components
│   ├── Header.tsx         # Navigation header
│   └── PackageCard.tsx    # Package display card
├── lib/                   # Utility functions and configurations
│   ├── api.ts            # API endpoint configurations
│   └── hooks.ts          # Custom React hooks
└── types/                 # TypeScript type definitions
    └── package.ts        # Package-related types
```

## API Integration

The frontend communicates with the Oak Registry API. Configure the API URL:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Docker

The frontend is containerized and can be run using Docker Compose. See the main project README for setup instructions.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.