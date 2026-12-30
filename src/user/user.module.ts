import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserResolver } from './user.resolver';
import { EmailScalar } from './email.scalar';

@Module({
  providers: [UserService, UserResolver, EmailScalar],
})
export class UserModule {}
