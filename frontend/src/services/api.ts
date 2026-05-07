import type { Submission } from '../domain/entities/Submission/Submission';
import type { CreateSubmissionRequest } from '../presentation/requests/Submission/CreateSubmissionRequest';
import type { UpdateSubmissionRequest } from '../presentation/requests/Submission/UpdateSubmissionRequest';
import type { CreateSubmissionResponse } from '../presentation/responses/Submission/CreateSubmissionResponse';
import type { GetSubmissionsResponse } from '../presentation/responses/Submission/GetSubmissionsResponse';
import type { UpdateSubmissionResponse } from '../presentation/responses/Submission/UpdateSubmissionResponse';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

class ApiService {
  private async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<T | void> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    // ✅ Handle DELETE (no JSON returned)
    if (response.status === 204) {
      return;
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || data.message || 'Request failed');
    }

    return data;
  }

  async submitForm(
    request: CreateSubmissionRequest
  ): Promise<Submission> {
    const response = await this.request<CreateSubmissionResponse>(
      '/submit',
      {
        method: 'POST',
        body: JSON.stringify(request),
      }
    );

    const typed = response as CreateSubmissionResponse;

    if (!typed?.data) {
      throw new Error('No data received from server');
    }

    return typed.data;
  }

  async getSubmissions(): Promise<Submission[]> {
    const response = await this.request<GetSubmissionsResponse>(
      '/submissions',
      {
        method: 'GET',
      }
    );

    const typed = response as GetSubmissionsResponse;

    return typed.data || [];
  }

  async getSubmissionById(id: string): Promise<Submission> {
    const response = await this.request<UpdateSubmissionResponse>(
      `/submissions/${id}`,
      {
        method: 'GET',
      }
    );

    const typed = response as UpdateSubmissionResponse;

    if (!typed?.data) {
      throw new Error('Submission not found');
    }

    return typed.data;
  }

  async updateSubmission(
    id: string,
    request: UpdateSubmissionRequest
  ): Promise<Submission> {
    const response = await this.request<UpdateSubmissionResponse>(
      `/submissions/${id}`,
      {
        method: 'PUT',
        body: JSON.stringify(request),
      }
    );

    const typed = response as UpdateSubmissionResponse;

    if (!typed?.data) {
      throw new Error('Update failed');
    }

    return typed.data;
  }

  async deleteSubmission(id: string): Promise<void> {
    await this.request<void>(`/submissions/${id}`, {
      method: 'DELETE',
    });
  }
}

export const apiService = new ApiService();