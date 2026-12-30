import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class UserQueryDto {
  @Field({ nullable: true })
  name?: string;
}
