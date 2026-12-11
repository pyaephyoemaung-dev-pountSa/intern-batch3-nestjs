import * as common from '@nestjs/common';

@common.Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}
