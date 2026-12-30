import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import { GqlExceptionFilter } from '@nestjs/graphql';
import { GraphQLError } from 'graphql';
import { timestamp } from 'rxjs';

@Catch()
export class GraphqlExceptionFilter<T> implements GqlExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
   const status=exception.getStatus?.() || 500;
   console.log(exception.message)
   return new GraphQLError('Hata',{
    extensions:{
      code:status,
      timestamp:Date.now()
    }
   })
  }
}
