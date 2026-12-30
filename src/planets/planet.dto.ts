import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class CreatePlanetInput {
  @Field()
  name: string;

  @Field(() => Int)
  age: number;

  @Field((type) => Boolean)
  isCloseToEarth: boolean;
}
