import { apiGet, apiPost, apiPut, apiDelete, apiPatch } from './api';
import type { Client, CreateClientDto, PaginationParams, ApiMeta, ClientStatus } from '@/types';

export interface ClientsResponse {
  data: Client[];
  meta: ApiMeta;
}

export const clientsService = {
  async getAll(params?: PaginationParams & { status?: ClientStatus; assignedToId?: string }): Promise<ClientsResponse> {
    const response = await apiGet<Client[]>('/clients', params);
    return {
      data: response.data,
      meta: response.meta || { total: 0, page: 1, limit: 10, totalPages: 1 },
    };
  },

  async getById(id: string): Promise<Client> {
    const response = await apiGet<Client>(`/clients/${id}`);
    return response.data;
  },

  async create(data: CreateClientDto): Promise<Client> {
    const response = await apiPost<Client>('/clients', data);
    return response.data;
  },

  async update(id: string, data: Partial<CreateClientDto>): Promise<Client> {
    const response = await apiPut<Client>(`/clients/${id}`, data);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await apiDelete(`/clients/${id}`);
  },

  async updateStatus(id: string, status: ClientStatus): Promise<Client> {
    const response = await apiPatch<Client>(`/clients/${id}/status`, { status });
    return response.data;
  },

  async assignAgent(id: string, agentId: string): Promise<Client> {
    const response = await apiPatch<Client>(`/clients/${id}/assign`, { agentId });
    return response.data;
  },

  async getStats(): Promise<{
    total: number;
    new: number;
    qualified: number;
    won: number;
    lost: number;
  }> {
    const response = await apiGet<any>('/clients/stats');
    return response.data;
  },
};
