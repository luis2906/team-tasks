import { Person, ApiResponse } from '@/types'
import { IApiService, ApiError } from '@/lib/services/apiService'
import { API_ENDPOINTS, ERROR_MESSAGES } from '@/lib/constants'

/**
 * Repository interface for people operations (ISP)
 */
export interface IPeopleRepository {
  findAll(): Promise<Person[]>
  findById(id: number): Promise<Person>
}

/**
 * Concrete implementation of people repository
 * Follows Single Responsibility Principle - only handles people data operations
 */
export class PeopleRepository implements IPeopleRepository {
  constructor(private apiService: IApiService) {}

  async findAll(): Promise<Person[]> {
    try {
      const response = await this.apiService.get<Person[]>(API_ENDPOINTS.PEOPLE)
      
      if (!response.success || !response.data) {
        throw new Error(response.error || ERROR_MESSAGES.FETCH_PEOPLE_FAILED)
      }
      
      return response.data
    } catch (error) {
      if (error instanceof ApiError) {
        throw new Error(`${ERROR_MESSAGES.FETCH_PEOPLE_FAILED}: ${error.message}`)
      }
      throw error
    }
  }

  async findById(id: number): Promise<Person> {
    try {
      const response = await this.apiService.get<Person>(`${API_ENDPOINTS.PEOPLE}/${id}`)
      
      if (!response.success || !response.data) {
        throw new Error(response.error || 'Person not found')
      }
      
      return response.data
    } catch (error) {
      if (error instanceof ApiError) {
        throw new Error(`Failed to fetch person: ${error.message}`)
      }
      throw error
    }
  }
} 