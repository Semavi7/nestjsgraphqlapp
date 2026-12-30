import { Field, Int, ObjectType, registerEnumType } from '@nestjs/graphql';
import { UserDetail } from './userdetail.entity';
import { Post } from './post.entity';
import { EmailScalar } from './email.scalar';

export enum SortDirection {
  ASC = 'ASC',
  DESC = 'DESC',
}

registerEnumType(SortDirection, {
  name: 'SortDirection',
});

@ObjectType()
export class User {
  @Field((type) => Int)
  id: number;
  @Field(() => String, {
    middleware: [
      async ({ source }, next) => {
        const result = await next();
        return result.toUpperCase();
      },
    ],
  })
  name: string;

  @Field(() => UserDetail, { nullable: true })
  userDetail?: UserDetail;

  userDetailId: number;

  @Field(() => [Post], { nullable: true })
  posts?: Post[];

  @Field(() => SortDirection, { nullable: true })
  sortDirection?: SortDirection;

  @Field(() => EmailScalar, { nullable: true })
  email?: string;

  @Field({
    deprecationReason: 'This field is deprecated, use newField instead',
  })
  oldField?: string;
}
