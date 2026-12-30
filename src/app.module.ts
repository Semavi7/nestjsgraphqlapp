import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { AppResolver } from './app.resolver';
import { AnimalModule } from './animal/animal.module';
import { PlanetsModule } from './planets/planets.module';
import { UserModule } from './user/user.module';
import * as path from 'path';
@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      debug: true,
      //autoSchemaFile: true,
     autoSchemaFile: path.join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
     /// context:({req})=>({user:req.headers.token}),
      installSubscriptionHandlers: true,
      introspection: true,
      path:'/graphql',
      playground: true,
      subscriptions: {
        'subscriptions-transport-ws': true,
      },
      
    }),
    AnimalModule,
    PlanetsModule,
    UserModule,
  ],
  controllers: [AppController],
  providers: [AppService, AppResolver],
})
export class AppModule {}

//  Query veri okumak için GET

// Mutation insert ve update POST,DELETE,PUT

//subscription dinle ve clienta haber ver websocket
// resolver resolverlar sayesinde verini bulşup yönetmek
