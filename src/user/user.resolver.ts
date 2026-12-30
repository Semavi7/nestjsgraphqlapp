import {
  Parent,
  ResolveField,
  Resolver,
  Query,
  Context,
  Args,
  Mutation,
} from '@nestjs/graphql';
import { User } from './user.entity';
import { UserService } from './user.service';
import { UserDetail } from './userdetail.entity';
import { Post } from './post.entity';
import { Request } from 'express';
import { UserQueryDto } from './user.query.dto';
import { PaginationDto } from './pagination.dto';
import { OrderDto } from './order.dto';
import { CreateUserInput } from './create.user.dto';
import { UseFilters, UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from 'src/gql-auth/gql-auth.guard';
import { GraphqlExceptionFilter } from 'src/graphql-exception/graphql-exception.filter';

@Resolver(() => User)
@UseFilters(GraphqlExceptionFilter)
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Query(() => [User])
  getUsers(): Array<User> {
    return this.userService.getUsers();
  }

  @Query(() => [User], { name: 'filteredUsers' })
  getUsersWithFilter(
    @Args('filter', { nullable: true }) filter?: UserQueryDto,
    @Args('pagination', { nullable: true }) pagination?: PaginationDto,
    @Args('order', { nullable: true }) order?: OrderDto,
  ): Array<User> {
    return this.userService.getAll(filter, pagination, order);
  }

  @ResolveField(() => UserDetail, { name: 'detail' })
  resolveDetail(@Parent() user: User): UserDetail {
    return this.userService.getUserDetail(user.userDetailId);
  }

  @ResolveField(() => [Post], { name: 'posts' })
  getUserPosts(@Parent() user: User, @Context() context) {
    const req: Request = context.req;
    console.log(req.headers);
    return this.userService.getPosts(user.id);
  }

  @UseFilters(GraphqlExceptionFilter)
  @Mutation(() => User)
  createUser(@Args('input') input: CreateUserInput) {
    throw new Error('User Create Error');
    return this.userService.createUser(input);
  }

  @UseGuards(GqlAuthGuard)
  @Query(() => String)
  getSavedUser(){
    return "Saved Users"
  }
}
