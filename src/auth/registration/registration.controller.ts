import { Controller , Get , Post , Body } from '@nestjs/common';
import { RegistrationService } from './registration.service';
import * as appModel from 'src/models/account.model';

@Controller('registration')
export class RegistrationController {

    constructor(private authService: RegistrationService){}

    @Get()
    getUserData() {
        return this.authService.getUserData()
    }

    @Post()
    postUserData(@Body() data: appModel.ChatUserDto){
        return this.authService.postUserData(data)
    }
}
