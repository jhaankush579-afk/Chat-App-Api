import { Body, Controller, Get, Post } from '@nestjs/common';
import { LoginService } from './login.service';
import * as accModel from '../../models/account.model'


@Controller('login')
export class LoginController {
    constructor(private loginService: LoginService) { }

    @Get()
    getLoginUser() {
        return this.loginService.getLoginUser()
    }

    @Post()
    postUserLogin(@Body() data: accModel.LoginUserDto) { 
        return this.loginService.userLogin(data)
    }
}
