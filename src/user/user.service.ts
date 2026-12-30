import { Injectable, UseFilters } from '@nestjs/common';
import { User } from './user.entity';
import { UserQueryDto } from './user.query.dto';
import { PaginationDto } from './pagination.dto';
import { OrderDto } from './order.dto';

@Injectable()
export class UserService {
  private users: User[] = [
    {
      id: 1,
      name: 'User1',
      userDetailId: 1,
      email: 'qwe',
      userDetail: {
        desc: 'açiklama',
        id: 1,
      },
      posts: [
        {
          id: 11,
          title: '1111',
          userId: 1,
        },
      ],
    },

    {
      id: 2,
      email: 'qwe',
      name: 'User2',
      userDetailId: 2,
      userDetail: {
        desc: 'açiklama',
        id: 2,
      },
      posts: [
        {
          id: 111,
          title: 'qweqweqw',
          userId: 2,
        },
      ],
    },
  ];

  login() {
    return {
      token: '123123',
    };
  }
  getUsers(): Array<User> {
    return this.users;
  }

  getAll(filter?: UserQueryDto, pagination?: PaginationDto, order?: OrderDto) {
    console.log(filter);
    console.log(pagination);
    console.log(order);
    return this.users;
  }
  getPosts(id: number) {
    return [
      {
        id: 111,
        title: 'post1',
        userId: 2,
      },
      {
        id: 123213,
        title: 'post2',
        userId: 2,
      },
    ];
  }
  getUserDetail(id: number) {
    console.log(id);
    return {
      desc: 'açiklama',
      id: 1,
    };
  }
  createUser(input) {
    console.log('create user', input);
    return {
      id: 1,
      email: 'qwewqr',
      name: 'User1',
      userDetailId: 1,
      userDetail: {
        desc: 'açiklama',
        id: 1,
      },
      posts: [
        {
          id: 11,
          title: '1111',
          userId: 1,
        },
      ],
    };
  }
}
