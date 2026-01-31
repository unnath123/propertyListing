# API Documentation

Complete API reference for the Property Listing Platform.

## Base URL

```
Production: https://api.yourdomain.com/api
Development: http://localhost:3001/api
```

## Authentication

Admin endpoints require JWT authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Public Endpoints

### Get Listings

Get all published listings with optional filters.

**Endpoint:** `GET /listings`

**Query Parameters:**
- `search` (string, optional): Search in title, description, location
- `category` (string, optional): Filter by category (residential, commercial, land, industrial)
- `featured` (boolean, optional): Show only featured listings
- `priceMin` (number, optional): Minimum price
- `priceMax` (number, optional): Maximum price
- `location` (string, optional): Filter by location
- `page` (number, default: 1): Page number
- `limit` (number, default: 20, max: 100): Items per page
- `sortBy` (string, default: "createdAt"): Sort field (price, createdAt, title, featured)
- `sortOrder` (string, default: "desc"): Sort order (asc, desc)

**Example:**
```bash
GET /api/listings?category=residential&priceMin=100000&priceMax=500000&page=1&limit=20
```

**Response:**
```json
{
  "listings": [
    {
      "id": "clx123...",
      "title": "Modern 3BR Home",
      "slug": "modern-3br-home",
      "price": "350000.00",
      "description": "...",
      "category": "residential",
      "status": "published",
      "featured": true,
      "isNew": true,
      "location": "Downtown",
      "attributes": {
        "bedrooms": 3,
        "bathrooms": 2,
        "area": 1500
      },
      "media": [...],
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8
  }
}
```

### Get Single Listing

Get a single listing by ID or slug.

**Endpoint:** `GET /listings/:id`

**Example:**
```bash
GET /api/listings/modern-3br-home
```

**Response:**
```json
{
  "id": "clx123...",
  "title": "Modern 3BR Home",
  "slug": "modern-3br-home",
  "price": "350000.00",
  "description": "...",
  "category": "residential",
  "status": "published",
  "featured": true,
  "isNew": true,
  "location": "Downtown",
  "address": "123 Main St",
  "city": "San Francisco",
  "state": "CA",
  "zipCode": "94102",
  "country": "US",
  "attributes": {
    "bedrooms": 3,
    "bathrooms": 2,
    "area": 1500
  },
  "media": [
    {
      "id": "clx456...",
      "url": "https://...",
      "thumbnailUrl": "https://...",
      "type": "image",
      "isCover": true,
      "orderIndex": 0
    }
  ],
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

### Submit Inquiry

Submit an inquiry for a listing.

**Endpoint:** `POST /inquiries`

**Rate Limit:** 5 requests per 15 minutes per IP

**Request Body:**
```json
{
  "listingId": "clx123...",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "message": "I'm interested in this property..."
}
```

**Response:**
```json
{
  "message": "Inquiry submitted successfully"
}
```

## Admin Endpoints

### Authentication

#### Login

**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "clx789...",
    "email": "admin@example.com",
    "role": "admin"
  }
}
```

#### Get Current User

**Endpoint:** `GET /auth/me`

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "id": "clx789...",
  "email": "admin@example.com",
  "role": "admin",
  "lastLogin": "2024-01-01T00:00:00Z",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

### Listings Management

#### Create Listing

**Endpoint:** `POST /admin/listings`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "title": "Modern 3BR Home",
  "price": 350000,
  "description": "Beautiful modern home...",
  "category": "residential",
  "location": "Downtown",
  "address": "123 Main St",
  "city": "San Francisco",
  "state": "CA",
  "zipCode": "94102",
  "country": "US",
  "status": "draft",
  "featured": false,
  "isNew": true,
  "attributes": {
    "bedrooms": 3,
    "bathrooms": 2,
    "area": 1500
  },
  "metaTitle": "Modern 3BR Home in Downtown SF",
  "metaDescription": "Beautiful modern home...",
  "metaKeywords": "home, house, san francisco"
}
```

**Response:** Listing object

#### Update Listing

**Endpoint:** `PUT /admin/listings/:id`

**Headers:** `Authorization: Bearer <token>`

**Request Body:** Same as create (all fields optional)

**Response:** Updated listing object

#### Delete Listing

**Endpoint:** `DELETE /admin/listings/:id`

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "message": "Listing deleted successfully"
}
```

#### Update Listing Status

**Endpoint:** `PATCH /admin/listings/:id/status`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "status": "published"
}
```

**Response:** Updated listing object

### Media Management

#### Upload Media

**Endpoint:** `POST /admin/media/upload`

**Headers:** 
- `Authorization: Bearer <token>`
- `Content-Type: multipart/form-data`

**Form Data:**
- `file`: Image file (JPG, PNG, GIF, WebP, max 10MB)
- `listingId`: Listing ID

**Response:**
```json
{
  "id": "clx456...",
  "listingId": "clx123...",
  "url": "https://...",
  "thumbnailUrl": "https://...",
  "type": "image",
  "isCover": false,
  "orderIndex": 0,
  "fileSize": 123456
}
```

#### Delete Media

**Endpoint:** `DELETE /admin/media/:id`

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "message": "Media deleted successfully"
}
```

#### Update Media Order

**Endpoint:** `PUT /admin/media/order`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "mediaIds": ["id1", "id2", "id3"],
  "coverImageId": "id1"
}
```

**Response:**
```json
{
  "message": "Media order updated successfully"
}
```

### Inquiry Management

#### Get Inquiries

**Endpoint:** `GET /admin/inquiries`

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `status` (string, optional): Filter by status (new, contacted, archived)
- `listingId` (string, optional): Filter by listing
- `page` (number, default: 1)
- `limit` (number, default: 50)

**Response:**
```json
{
  "inquiries": [
    {
      "id": "clx999...",
      "listingId": "clx123...",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1234567890",
      "message": "I'm interested...",
      "status": "new",
      "createdAt": "2024-01-01T00:00:00Z",
      "listing": {
        "id": "clx123...",
        "title": "Modern 3BR Home",
        "slug": "modern-3br-home"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 25,
    "totalPages": 1
  }
}
```

#### Update Inquiry Status

**Endpoint:** `PATCH /admin/inquiries/:id/status`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "status": "contacted"
}
```

**Response:** Updated inquiry object

#### Export Inquiries CSV

**Endpoint:** `GET /admin/inquiries/export/csv`

**Headers:** `Authorization: Bearer <token>`

**Response:** CSV file download

## Error Responses

All endpoints may return error responses:

**400 Bad Request:**
```json
{
  "error": "Validation error",
  "details": [
    {
      "path": ["email"],
      "message": "Invalid email address"
    }
  ]
}
```

**401 Unauthorized:**
```json
{
  "error": "Invalid or expired token"
}
```

**403 Forbidden:**
```json
{
  "error": "Admin access required"
}
```

**404 Not Found:**
```json
{
  "error": "Listing not found"
}
```

**429 Too Many Requests:**
```json
{
  "error": "Too many inquiry submissions, please try again later"
}
```

**500 Internal Server Error:**
```json
{
  "error": "Internal server error"
}
```

## Rate Limiting

- **Inquiry submissions**: 5 requests per 15 minutes per IP
- **Other endpoints**: No rate limit (consider adding in production)

## Pagination

All list endpoints support pagination:

- `page`: Page number (1-indexed)
- `limit`: Items per page (max 100)
- Response includes `pagination` object with:
  - `page`: Current page
  - `limit`: Items per page
  - `total`: Total items
  - `totalPages`: Total pages

## Filtering

Listings can be filtered by:
- Text search (title, description, location)
- Category
- Price range
- Location
- Featured status
- Custom attributes (via JSON queries)

## Sorting

Listings can be sorted by:
- `price`: Price (ascending/descending)
- `createdAt`: Creation date
- `title`: Alphabetical
- `featured`: Featured status

## Best Practices

1. **Always include Authorization header** for admin endpoints
2. **Handle errors gracefully** - check status codes
3. **Use pagination** for large datasets
4. **Cache responses** when appropriate
5. **Respect rate limits** for inquiry submissions
6. **Validate input** before sending requests
7. **Use HTTPS** in production

## SDK/Client Libraries

The frontend includes a TypeScript API client in `frontend/lib/api.ts` that can be used as a reference for building other clients.
