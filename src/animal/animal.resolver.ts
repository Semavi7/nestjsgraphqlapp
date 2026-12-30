import {
  Resolver,
  Query,
  Args,
  Int,
  Mutation,
  Subscription,
} from '@nestjs/graphql';
import { Animal } from './animal.entity';
import { AnimalService } from './animal.service';
import { CreateAnimalInput } from './create-animal.dto';
import { UpdateAnimalInput } from './update-animal.dto';
import { Inject } from '@nestjs/common';
import { PubSub } from 'graphql-subscriptions';

@Resolver(() => Animal)
export class AnimalResolver {
  constructor(
    private readonly animalService: AnimalService,
    @Inject('PUB_SUB') private pubSub: PubSub,
  ) {}
  @Query(() => Animal)
  getAnimal(): Animal {
    return this.animalService.getAnimal();
  }

  @Query(() => [Animal], { name: 'animals' })
  getAnimals(): Array<Animal> {
    return this.animalService.getAnimals();
  }

  @Query(() => Animal, { name: 'animal' })
  getAnimalById(@Args('id', { type: () => Int }) id: number) {
    return this.animalService.getAnimalById(id);
  }

  @Mutation(() => Animal)
  createAnimal(@Args('input') input: CreateAnimalInput): Animal {
    this.pubSub.publish('animalAdded', {
      animalAdded: { ...input, id: Math.floor(Math.random() * 100000000) },
    });
    return this.animalService.createAnimal(input);
  }

  @Subscription(() => Animal, {
    name: 'animalAdded',
  })
  animalAdded() {
    return this.pubSub.asyncIterableIterator('animalAdded');
  }

  @Mutation(() => String, { name: 'update' })
  updateAnimal(@Args('input') input: UpdateAnimalInput): string {
    return this.animalService.updateAnimal(input);
  }

  @Mutation(() => Boolean)
  deleteAnimal(@Args('id', { type: () => Int }) id: number): boolean {
    return this.animalService.deleteAnimal(id);
  }
}
