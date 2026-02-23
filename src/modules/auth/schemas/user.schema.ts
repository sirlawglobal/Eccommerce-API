import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class User extends Document {
    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: true, unique: true })
    phone: string;

    @Prop()
    referralCode?: string;

    @Prop({ default: false })
    isVerified: boolean;

    @Prop()
    otp?: string;

    @Prop({ enum: ['customer', 'admin'], default: 'customer' })
    role: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
