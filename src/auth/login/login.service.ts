import { Injectable,  UnauthorizedException,} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Auth, AuthDocument } from '../auth.schema';
import * as accModel from '../../models/account.model'
import * as bcrypt from 'bcrypt'

@Injectable()
export class LoginService {

    constructor(@InjectModel(Auth.name) private userModel: Model<AuthDocument>) { }

    getLoginUser(){
        return {
            message: "Login User coming Soon"
        }
    }

    async userLogin(data: accModel.LoginUserDto){
        const user = await this.userModel.findOne({
            $or: [
                {email: data.identity.toLocaleLowerCase().trim()},
                {mobileNumber: data.identity.trim()}
            ]
        })
        console.log("User found: " , user)
        if(!user){
            throw new UnauthorizedException("Invalid email or Password")
        }

        const isPasswordCorrect =await bcrypt.compare(data.password , user.password)

        if(!isPasswordCorrect){
           throw new UnauthorizedException("Invalid email or Password")
        }

        return {
            message: 'Login Successfull!',
            User: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                phoneNumber: user.mobileNumber
            }
        }

    }
}
