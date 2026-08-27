import { Module } from '@nestjs/common';
import { LoginController } from './login.controller';
import { LoginService } from './login.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Auth, AuthSchema } from '../auth.schema';

@Module({
  imports: [
      MongooseModule.forFeature([
        {
          name: Auth.name,
          schema: AuthSchema
        }
      ]),
    ],
  controllers: [LoginController],
  providers: [LoginService]
})
export class LoginModule {}
