import { Field, InputType } from '@nestjs/graphql';
import { SortDirection } from './user.entity';

@InputType()
export class OrderDto {
  @Field(() => String)
  field: string;

  @Field(() => SortDirection)
  direction: SortDirection;
}
