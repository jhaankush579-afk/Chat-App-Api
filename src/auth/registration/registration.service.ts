import { Injectable } from '@nestjs/common';
import * as accModel from 'src/models/account.model';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ConflictException } from '@nestjs/common';
import * as bcrypt from 'bcrypt'
import { Auth, AuthDocument } from '../auth.schema';

@Injectable()
export class RegistrationService {

    constructor(@InjectModel(Auth.name) private userModel: Model<AuthDocument>) { }

    getUserData() {
        return this.userModel.find()
    }

    async postUserData(data: accModel.ChatUserDto) {
        try {
            const hashPassword =await bcrypt.hash(data.password , 10)
            const newUser = new this.userModel({
                ...data,
                password: hashPassword
            });
            return await newUser.save();

        } catch (error: any) {

            // MongoDB Duplicate Key Error
            if (error.code === 11000) {
                throw new ConflictException(
                    'Email or mobile number already registered'
                );
            }

            throw error;
        }
    }
}
