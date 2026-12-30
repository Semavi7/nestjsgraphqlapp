import { Field, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateAnimalInput } from './create-animal.dto';

@InputType()
export class UpdateAnimalInput extends PartialType(CreateAnimalInput) {
  @Field(() => Int)
  id: number;
}
