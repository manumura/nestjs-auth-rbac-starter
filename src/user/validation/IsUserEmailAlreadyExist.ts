import { Injectable, Logger } from '@nestjs/common';
import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { UserRepository } from '../repository/user.repository.js';

@ValidatorConstraint({ async: true })
@Injectable()
export class IsUserEmailAlreadyExistConstraint implements ValidatorConstraintInterface {
  private readonly logger = new Logger('IsUserEmailAlreadyExistConstraint');

  constructor(private readonly userRepository: UserRepository) {}

  async validate(userEmail: string): Promise<boolean> {
    this.logger.debug(`Checking email not existing: ${userEmail}`);
    const isUserEmailAlreadyExists = await this.userRepository.isUserEmailAlreadyExists(userEmail);
    this.logger.debug(`User found with email ${userEmail}: ${isUserEmailAlreadyExists}`);
    return !isUserEmailAlreadyExists;
  }
}

export function IsUserEmailAlreadyExist(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsUserEmailAlreadyExistConstraint,
    });
  };
}
