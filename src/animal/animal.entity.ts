import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Animal {
  @Field((type) => Int)
  id: number;
  @Field()
  name: string;
}
