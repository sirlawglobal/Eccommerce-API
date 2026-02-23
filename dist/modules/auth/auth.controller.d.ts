import { AuthService } from './auth.service';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    signup(signupDto: any): Promise<import("./schemas/user.schema").User>;
    verify(verifyDto: any): Promise<any>;
}
