import { Field, ID, InterfaceType } from '@nestjs/graphql';

@InterfaceType()
export abstract class BasePlanet {
  @Field((type) => ID)
  id: string;
}
