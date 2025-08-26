import { apiService } from '@/lib/services/apiService'
import { TaskRepository, ITaskRepository } from './taskRepository'
import { PeopleRepository, IPeopleRepository } from './peopleRepository'

/**
 * Repository factory interface (OCP + DIP)
 * Open for extension, closed for modification
 */
export interface IRepositoryFactory {
  createTaskRepository(): ITaskRepository
  createPeopleRepository(): IPeopleRepository
}

/**
 * Concrete repository factory
 * Implements Factory pattern for repository creation
 * Manages dependencies centrally
 */
export class RepositoryFactory implements IRepositoryFactory {
  createTaskRepository(): ITaskRepository {
    return new TaskRepository(apiService)
  }

  createPeopleRepository(): IPeopleRepository {
    return new PeopleRepository(apiService)
  }
}

// Singleton factory instance
export const repositoryFactory = new RepositoryFactory()

// Convenience functions for getting repositories
export const getTaskRepository = () => repositoryFactory.createTaskRepository()
export const getPeopleRepository = () => repositoryFactory.createPeopleRepository() 