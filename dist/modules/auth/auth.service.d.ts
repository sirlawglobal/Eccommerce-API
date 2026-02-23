import { Model } from 'mongoose';
import { User } from './schemas/user.schema';
export declare class AuthService {
    private userModel;
    constructor(userModel: Model<User>);
    signup(signupDto: any): Promise<User>;
    verify(verifyDto: any): Promise<any>;
}
