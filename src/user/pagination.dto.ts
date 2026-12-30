import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class PaginationDto {
  @Field(() => Number)
  skip: number;

  @Field(() => Number)
  take: number;
}
