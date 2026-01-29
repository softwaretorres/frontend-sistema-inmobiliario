import { apiGet, apiPost, apiPut, apiDelete, apiPatch } from './api';
import type { Property, CreatePropertyDto, PaginationParams, ApiResponse, ApiMeta } from '@/types';

export interface PropertiesResponse {
  data: Property[];
  meta: ApiMeta;
}

export const propertiesService = {
  async getAll(params?: PaginationParams & {
    type?: string;
    status?: string;
    operationType?: string;
    city?: string;
    minPrice?: number;
    maxPrice?: number;
  }): Promise<PropertiesResponse> {
    const response = await apiGet<Property[]>('/properties', params);
    return {
      data: response.data,
      meta: response.meta || { total: 0, page: 1, limit: 10, totalPages: 1 },
    };
  },

  async getById(id: string): Promise<Property> {
    const response = await apiGet<Property>(`/properties/${id}`);
    return response.data;
  },

  async create(data: CreatePropertyDto): Promise<Property> {
    const response = await apiPost<Property>('/properties', data);
    return response.data;
  },

  async update(id: string, data: Partial<CreatePropertyDto>): Promise<Property> {
    const response = await apiPut<Property>(`/properties/${id}`, data);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await apiDelete(`/properties/${id}`);
  },

  async publish(id: string): Promise<Property> {
    const response = await apiPatch<Property>(`/properties/${id}/publish`);
    return response.data;
  },

  async unpublish(id: string): Promise<Property> {
    const response = await apiPatch<Property>(`/properties/${id}/unpublish`);
    return response.data;
  },

  async uploadImages(id: string, files: File[]): Promise<Property> {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('images', file);
    });

    const response = await apiPost<Property>(`/properties/${id}/images`, formData);
    return response.data;
  },

  async deleteImage(propertyId: string, imageId: string): Promise<void> {
    await apiDelete(`/properties/${propertyId}/images/${imageId}`);
  },

  async getFeatured(): Promise<Property[]> {
    const response = await apiGet<Property[]>('/properties/featured');
    return response.data;
  },

  async getStats(): Promise<{
    total: number;
    available: number;
    sold: number;
    rented: number;
  }> {
    const response = await apiGet<any>('/properties/stats');
    return response.data;
  },
};
