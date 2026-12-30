import { Field, Int, ObjectType, registerEnumType } from '@nestjs/graphql';
import { BasePlanet } from './base.planet';

export enum PlanetSizes {
  SM = 'SM',
  LG = 'LG',
}
registerEnumType(PlanetSizes, {
  name: 'PlanetSizes',
});
@ObjectType({ implements: BasePlanet })
export class Planet {
  @Field((type) => Int)
  age: number;

  @Field((type) => Boolean)
  isCloseToEarth: boolean;

  @Field(() => PlanetSizes)
  size: PlanetSizes;
}
