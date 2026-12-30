import { CustomScalar, Scalar } from '@nestjs/graphql';

@Scalar('Email')
export class EmailScalar implements CustomScalar<string, string> {
  description = 'Email custom scalar type';

  parseValue(value: string): string {
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      throw new Error('Invalid email format');
    }
    return value; // value from the client
  }

  serialize(value: string): string {
    return value; // value sent to the client
  }

  parseLiteral(ast: any): string {
    if (ast.kind === 'StringValue') {
      return this.parseValue(ast.value);
    }
    throw new Error('Email must be a string');
  }
}
