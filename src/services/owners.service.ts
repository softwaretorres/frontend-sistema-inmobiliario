import { apiGet, apiPost, apiPut, apiDelete } from './api';
import type { Owner, CreateOwnerDto, PaginationParams, ApiMeta } from '@/types';

export interface OwnersResponse {
  data: Owner[];
  meta: ApiMeta;
}

export const ownersService = {
  async getAll(params?: PaginationParams & { type?: string }): Promise<OwnersResponse> {
    const response = await apiGet<Owner[]>('/owners', params);
    return {
      data: response.data,
      meta: response.meta || { total: 0, page: 1, limit: 10, totalPages: 1 },
    };
  },

  async getById(id: string): Promise<Owner> {
    const response = await apiGet<Owner>(`/owners/${id}`);
    return response.data;
  },

  async create(data: CreateOwnerDto): Promise<Owner> {
    const response = await apiPost<Owner>('/owners', data);
    return response.data;
  },

  async update(id: string, data: Partial<CreateOwnerDto>): Promise<Owner> {
    const response = await apiPut<Owner>(`/owners/${id}`, data);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await apiDelete(`/owners/${id}`);
  },

  async getProperties(id: string): Promise<any[]> {
    const response = await apiGet<any[]>(`/owners/${id}/properties`);
    return response.data;
  },
};
