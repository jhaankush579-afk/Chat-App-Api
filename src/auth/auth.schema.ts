import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AuthDocument = HydratedDocument<Auth>;

@Schema({ timestamps: true , collection: 'users' })
export class Auth {

  @Prop({ required: true, trim: true })
  fullName!: string;

  @Prop({ required: true, lowercase: true, unique:true ,  trim: true })
  email!: string;

  @Prop({ required: true , unique:true })
  mobileNumber!: string;
  
  @Prop({ required: true })
  password!: string;
}

export const AuthSchema = SchemaFactory.createForClass(Auth);