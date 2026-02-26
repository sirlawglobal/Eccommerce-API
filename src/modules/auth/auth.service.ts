import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';
import { MailService } from '../mail/mail.service';

@Injectable()
export class AuthService {
    constructor(
        @InjectModel(User.name) private userModel: Model<User>,
        private mailService: MailService,
    ) { }

    async signup(signupDto: any): Promise<User> {
        const { email, phone } = signupDto;
        const existingUser = await this.userModel.findOne({ $or: [{ email }, { phone }] });
        if (existingUser) {
            throw new BadRequestException('Email or phone already exists');
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const user = new this.userModel({ ...signupDto, otp });
        await user.save();

        // Send OTP via Email
        await this.mailService.sendOtpEmail(email, otp);

        // Remove OTP from response for security
        const userResponse = user.toObject();
        delete userResponse.otp;

        return userResponse as User;
    }

    async verify(verifyDto: any): Promise<any> {
        const { email, otp } = verifyDto;
        const user = await this.userModel.findOne({ email });
        if (!user || user.otp !== otp) {
            throw new BadRequestException('Invalid OTP or email');
        }

        user.isVerified = true;
        user.otp = undefined;
        await user.save();
        return { message: 'Verification successful' };
    }
}
