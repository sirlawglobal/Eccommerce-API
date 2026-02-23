import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('users')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('signup')
    async signup(@Body() signupDto: any) {
        return this.authService.signup(signupDto);
    }

    @Post('verify')
    async verify(@Body() verifyDto: any) {
        return this.authService.verify(verifyDto);
    }
}
