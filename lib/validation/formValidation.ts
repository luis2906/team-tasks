/**
 * Validation result interface
 */
export interface ValidationResult {
  isValid: boolean
  errors: Record<string, string[]>
  firstError?: string
}

/**
 * Validation rule interface (Strategy pattern)
 */
export interface ValidationRule<T = any> {
  validate(value: T, fieldName: string): string[]
}

/**
 * Validator class that applies multiple rules
 */
export class FieldValidator<T = any> {
  private rules: ValidationRule<T>[] = []

  addRule(rule: ValidationRule<T>): this {
    this.rules.push(rule)
    return this
  }

  validate(value: T, fieldName: string): string[] {
    const errors: string[] = []
    
    for (const rule of this.rules) {
      const ruleErrors = rule.validate(value, fieldName)
      errors.push(...ruleErrors)
    }
    
    return errors
  }
}

/**
 * Form validator that manages multiple field validators
 */
export class FormValidator {
  private fieldValidators: Record<string, FieldValidator> = {}

  addField<T>(fieldName: string, validator: FieldValidator<T>): this {
    this.fieldValidators[fieldName] = validator as FieldValidator
    return this
  }

  validate(data: Record<string, any>): ValidationResult {
    const errors: Record<string, string[]> = {}
    let isValid = true

    for (const [fieldName, validator] of Object.entries(this.fieldValidators)) {
      const value = data[fieldName]
      const fieldErrors = validator.validate(value, fieldName)
      
      if (fieldErrors.length > 0) {
        errors[fieldName] = fieldErrors
        isValid = false
      }
    }

    const firstError = isValid ? undefined : Object.values(errors).flat()[0]

    return {
      isValid,
      errors,
      firstError,
    }
  }
}

// ============= BUILT-IN VALIDATION RULES =============

/**
 * Required field validation
 */
export class RequiredRule implements ValidationRule<any> {
  constructor(private message = 'This field is required') {}

  validate(value: any): string[] {
    if (value === null || value === undefined || value === '') {
      return [this.message]
    }
    return []
  }
}

/**
 * String length validation
 */
export class StringLengthRule implements ValidationRule<string> {
  constructor(
    private min: number,
    private max: number,
    private message?: string
  ) {}

  validate(value: string): string[] {
    if (!value) return []
    
    const length = value.length
    
    if (length < this.min || length > this.max) {
      const message = this.message || 
        `Must be between ${this.min} and ${this.max} characters`
      return [message]
    }
    
    return []
  }
}

/**
 * Email format validation
 */
export class EmailRule implements ValidationRule<string> {
  private emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  constructor(private message = 'Invalid email format') {}

  validate(value: string): string[] {
    if (!value) return []
    
    if (!this.emailRegex.test(value)) {
      return [this.message]
    }
    
    return []
  }
}

/**
 * Custom validation rule
 */
export class CustomRule<T> implements ValidationRule<T> {
  constructor(
    private validatorFn: (value: T) => boolean | string,
    private message = 'Invalid value'
  ) {}

  validate(value: T): string[] {
    const result = this.validatorFn(value)
    
    if (result === false) {
      return [this.message]
    }
    
    if (typeof result === 'string') {
      return [result]
    }
    
    return []
  }
}

// ============= CONVENIENCE BUILDER FUNCTIONS =============

/**
 * Builder for creating field validators
 */
export class ValidatorBuilder<T = any> {
  private validator = new FieldValidator<T>()

  static for<T>(): ValidatorBuilder<T> {
    return new ValidatorBuilder<T>()
  }

  required(message?: string): this {
    this.validator.addRule(new RequiredRule(message))
    return this
  }

  stringLength(min: number, max: number, message?: string): ValidatorBuilder<string> {
    this.validator.addRule(new StringLengthRule(min, max, message) as any)
    return this as any
  }

  email(message?: string): ValidatorBuilder<string> {
    this.validator.addRule(new EmailRule(message) as any)
    return this as any
  }

  custom(validatorFn: (value: T) => boolean | string, message?: string): this {
    this.validator.addRule(new CustomRule(validatorFn, message))
    return this
  }

  build(): FieldValidator<T> {
    return this.validator
  }
}

// ============= COMMON VALIDATORS =============

/**
 * Pre-built validators for common fields
 * Uses constants for consistency
 */
export const CommonValidators = {
  taskTitle: () => {
    const { MIN, MAX } = require('@/lib/constants').VALIDATION_LIMITS.TASK_TITLE
    return ValidatorBuilder
      .for<string>()
      .required('Task title is required')
      .stringLength(MIN, MAX, `Task title must be between ${MIN} and ${MAX} characters`)
      .build()
  },

  personName: () => {
    const { MIN, MAX } = require('@/lib/constants').VALIDATION_LIMITS.PERSON_NAME
    return ValidatorBuilder
      .for<string>()
      .required('Name is required')
      .stringLength(MIN, MAX, `Name must be between ${MIN} and ${MAX} characters`)
      .build()
  },

  email: () => ValidatorBuilder
    .for<string>()
    .required('Email is required')
    .email()
    .build(),
} 