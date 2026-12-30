import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class CreateAnimalInput {
  @Field()
  name: string;
}
