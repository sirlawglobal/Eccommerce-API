import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
    private transporter: nodemailer.Transporter;
    private readonly logger = new Logger(MailService.name);

    constructor(private configService: ConfigService) {
        this.transporter = nodemailer.createTransport({
            host: this.configService.get<string>('smtp.host'),
            port: this.configService.get<number>('smtp.port'),
            secure: false, // true for 465, false for other ports
            auth: {
                user: this.configService.get<string>('smtp.user'),
                pass: this.configService.get<string>('smtp.pass'),
            },
        });
    }

    async sendOtpEmail(to: string, otp: string) {
        const from = this.configService.get<string>('smtp.from');
        const mailOptions = {
            from: `"Chuks Kitchen" <${from}>`,
            to,
            subject: 'Your OTP for Chuks Kitchen',
            text: `Your OTP is ${otp}. It will expire soon.`,
            html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 5px;">
          <h2 style="color: #333;">Welcome to Chuks Kitchen!</h2>
          <p>Thank you for signing up. Please use the following One-Time Password (OTP) to verify your account:</p>
          <div style="font-size: 24px; font-weight: bold; color: #ff5722; padding: 10px; background: #fff3e0; display: inline-block; border-radius: 4px;">
            ${otp}
          </div>
          <p style="margin-top: 20px;">If you didn't request this, please ignore this email.</p>
        </div>
      `,
        };

        try {
            const info = await this.transporter.sendMail(mailOptions);
            this.logger.log(`Message sent: ${info.messageId}`);
            return info;
        } catch (error) {
            this.logger.error('Error sending email', error);
            throw error;
        }
    }
}
