# Property Listing Platform

A production-ready, scalable property/product listing website similar to Zillow, built with Next.js, Node.js, and PostgreSQL.

## Features

### Public Features
- Browse listings with advanced search and filtering
- Responsive grid/list views
- Detailed listing pages with image galleries
- Inquiry form submission
- SEO-optimized pages

### Admin Features
- Secure JWT-based authentication
- Full CRUD for listings
- Media upload and management
- Lead/inquiry management
- CSV export for inquiries
- Listing status management (draft, published, sold, archived)

## Tech Stack

**Frontend:**
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React Hook Form
- Zod validation

**Backend:**
- Node.js + Express
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT authentication
- AWS S3 (or S3-compatible storage)

## Project Structure

```
propertyListing/
├── backend/          # Node.js/Express API
├── frontend/         # Next.js application
├── ARCHITECTURE.md   # Architecture decisions
└── README.md         # This file
```

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- AWS S3 bucket (or S3-compatible service)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database and S3 credentials
npx prisma migrate dev
npx prisma generate
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env.local
# Edit .env.local with your API URL
npm run dev
```

### Create Admin User

```bash
cd backend
npm run create-admin
# Follow prompts to create admin account
```

## Environment Variables

See `.env.example` files in both `backend/` and `frontend/` directories.

## Deployment

See `DEPLOYMENT.md` for detailed deployment instructions.

## Documentation

- [Architecture Decisions](./ARCHITECTURE.md)
- [Admin Usage Guide](./docs/ADMIN_GUIDE.md)
- [API Documentation](./docs/API.md)
- [Deployment Guide](./DEPLOYMENT.md)

## License

MIT
