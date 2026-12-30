import { Injectable } from '@nestjs/common';
import { Animal } from './animal.entity';
import { CreateAnimalInput } from './create-animal.dto';
import { UpdateAnimalInput } from './update-animal.dto';

@Injectable()
export class AnimalService {
  getAnimal(): Animal {
    return {
      id: 1,
      name: 'Cat',
    };
  }
  getAnimals(): Animal[] {
    return [
      {
        id: 1,
        name: 'Cat',
      },
      {
        id: 2,
        name: 'Dog',
      },
    ];
  }

  getAnimalById(id: number): Animal {
    return {
      id: 1,
      name: 'Cat',
    };
  }

  createAnimal(input: CreateAnimalInput): Animal {
    const newAnimal: Animal = {
      id: Math.floor(Math.random() * 10000),
      ...input,
    };
    return newAnimal;
  }

  updateAnimal(input: UpdateAnimalInput): string {
    return 'Update edildi';
  }

  deleteAnimal(id: number): boolean {
    return true;
  }
}
