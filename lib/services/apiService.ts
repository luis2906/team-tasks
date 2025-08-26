import { ApiResponse } from '@/types'
import { HTTP_STATUS, NETWORK_CONFIG } from '@/lib/constants'

/**
 * Generic API service following Repository pattern
 * Implements Dependency Inversion Principle
 */
export interface IApiService {
  get<T>(endpoint: string): Promise<ApiResponse<T>>
  post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>>
  put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>>
  delete<T>(endpoint: string): Promise<ApiResponse<T>>
}

/**
 * HTTP client configuration
 */
interface HttpClientConfig {
  baseURL?: string
  headers?: Record<string, string>
  timeout?: number
}

/**
 * Generic HTTP error class
 */
export class ApiError extends Error {
  constructor(
    public status: number,
    public message: string,
    public endpoint: string
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

/**
 * Concrete implementation of API service
 */
export class ApiService implements IApiService {
  private config: HttpClientConfig

  constructor(config: HttpClientConfig = {}) {
    this.config = {
      baseURL: '',
      headers: {
        'Content-Type': 'application/json',
        ...config.headers,
      },
      timeout: NETWORK_CONFIG.DEFAULT_TIMEOUT,
      ...config,
    }
  }

  /**
   * Generic request handler with error handling
   */
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.config.baseURL}${endpoint}`
    
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), this.config.timeout)

      const response = await fetch(url, {
        ...options,
        headers: {
          ...this.config.headers,
          ...options.headers,
        },
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        throw new ApiError(
          response.status,
          `HTTP ${response.status}: ${response.statusText}`,
          endpoint
        )
      }

      const result: ApiResponse<T> = await response.json()
      return result
    } catch (error) {
      if (error instanceof ApiError) {
        throw error
      }
      
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          throw new ApiError(HTTP_STATUS.REQUEST_TIMEOUT, 'Request timeout', endpoint)
        }
        throw new ApiError(0, error.message, endpoint)
      }
      
      throw new ApiError(0, 'Unknown error occurred', endpoint)
    }
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET' })
  }

  async post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  async put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    })
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' })
  }
}

// Singleton instance
export const apiService = new ApiService() 