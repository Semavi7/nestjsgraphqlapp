import { Module } from '@nestjs/common';
import { AnimalService } from './animal.service';
import { AnimalController } from './animal.controller';
import { AnimalResolver } from './animal.resolver';
import { PubSub } from 'graphql-subscriptions';

@Module({
  providers: [
    AnimalService,
    AnimalResolver,
    {
      provide: 'PUB_SUB',
      useValue: new PubSub(),
    },
  ],
  controllers: [AnimalController],
})
export class AnimalModule {}
