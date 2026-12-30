import { Field, InputType, Int } from '@nestjs/graphql';
import { EmailScalar } from './email.scalar';

@InputType()
export class CreateUserInput {
  @Field()
  name: string;

  @Field(() => EmailScalar)
  email: string;
}
