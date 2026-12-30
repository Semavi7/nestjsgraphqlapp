import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class UserDetail {
  @Field((type) => Int)
  id: number;
  @Field()
  desc: string;
}
