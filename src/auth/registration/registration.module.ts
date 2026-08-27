import { Module } from '@nestjs/common';
import { RegistrationController } from './registration.controller';
import { RegistrationService } from './registration.service';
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
  controllers: [RegistrationController],
  providers: [RegistrationService]
})
export class RegistrationModule {}
