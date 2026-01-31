import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests if available
if (typeof window !== 'undefined') {
  const token = localStorage.getItem('auth_token');
  if (token) {
    apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }
}

// Types
export interface Listing {
  id: string;
  title: string;
  slug: string;
  price: number;
  description: string;
  category: string;
  status: 'draft' | 'published' | 'sold' | 'archived';
  featured: boolean;
  isNew: boolean;
  location: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  attributes: Record<string, any>;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  media: Media[];
  createdAt: string;
  updatedAt: string;
}

export interface Media {
  id: string;
  url: string;
  thumbnailUrl?: string;
  type: string;
  isCover: boolean;
  orderIndex: number;
  altText?: string;
}

export interface Inquiry {
  id: string;
  listingId: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  status: 'new' | 'contacted' | 'archived';
  createdAt: string;
  listing?: {
    id: string;
    title: string;
    slug: string;
  };
}

export interface ListingFilters {
  search?: string;
  category?: string;
  status?: string;
  featured?: boolean;
  priceMin?: number;
  priceMax?: number;
  location?: string;
  attributes?: Record<string, any>;
  page?: number;
  limit?: number;
  sortBy?: 'price' | 'createdAt' | 'title' | 'featured';
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  listings?: T[];
  inquiries?: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Public API functions
export const publicApi = {
  // Get listings with filters
  getListings: async (filters?: ListingFilters): Promise<PaginatedResponse<Listing>> => {
    const response = await apiClient.get('/listings', { params: filters });
    return response.data;
  },

  // Get single listing
  getListing: async (idOrSlug: string): Promise<Listing> => {
    const response = await apiClient.get(`/listings/${idOrSlug}`);
    return response.data;
  },

  // Submit inquiry
  submitInquiry: async (data: {
    listingId: string;
    name: string;
    email: string;
    phone?: string;
    message: string;
    honeypot?: string;
  }): Promise<{ message: string }> => {
    const response = await apiClient.post('/inquiries', data);
    return response.data;
  },
};

// Admin API functions
export const adminApi = {
  // Auth
  login: async (email: string, password: string) => {
    const response = await apiClient.post('/auth/login', { email, password });
    if (response.data.token && typeof window !== 'undefined') {
      localStorage.setItem('auth_token', response.data.token);
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
    }
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await apiClient.get('/auth/me');
    return response.data;
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
      delete apiClient.defaults.headers.common['Authorization'];
    }
  },

  // Listings
  getListings: async (filters?: ListingFilters): Promise<PaginatedResponse<Listing>> => {
    const response = await apiClient.get('/admin/listings', { params: filters });
    return response.data;
  },

  getListing: async (idOrSlug: string): Promise<Listing> => {
    const response = await apiClient.get(`/admin/listings/${idOrSlug}`);
    return response.data;
  },

  createListing: async (data: Partial<Listing>) => {
    const response = await apiClient.post('/admin/listings', data);
    return response.data;
  },

  updateListing: async (id: string, data: Partial<Listing>) => {
    const response = await apiClient.put(`/admin/listings/${id}`, data);
    return response.data;
  },

  deleteListing: async (id: string) => {
    const response = await apiClient.delete(`/admin/listings/${id}`);
    return response.data;
  },

  updateListingStatus: async (id: string, status: string) => {
    const response = await apiClient.patch(`/admin/listings/${id}/status`, { status });
    return response.data;
  },

  // Media
  uploadMedia: async (listingId: string, file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('listingId', listingId);
    const response = await apiClient.post('/admin/media/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  deleteMedia: async (id: string) => {
    const response = await apiClient.delete(`/admin/media/${id}`);
    return response.data;
  },

  updateMediaOrder: async (mediaIds: string[], coverImageId?: string) => {
    const response = await apiClient.put('/admin/media/order', { mediaIds, coverImageId });
    return response.data;
  },

  // Inquiries
  getInquiries: async (filters?: { status?: string; listingId?: string; page?: number; limit?: number }) => {
    const response = await apiClient.get('/admin/inquiries', { params: filters });
    return response.data;
  },

  updateInquiryStatus: async (id: string, status: string) => {
    const response = await apiClient.patch(`/admin/inquiries/${id}/status`, { status });
    return response.data;
  },

  exportInquiriesCSV: async () => {
    const response = await apiClient.get('/admin/inquiries/export/csv', {
      responseType: 'blob',
    });
    return response.data;
  },
};

export default apiClient;
