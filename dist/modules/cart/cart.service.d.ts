import { Model } from 'mongoose';
import { Cart } from './schemas/cart.schema';
export declare class CartService {
    private cartModel;
    constructor(cartModel: Model<Cart>);
    getCart(userId: string): Promise<Cart>;
    addItem(userId: string, foodId: string, quantity: number): Promise<Cart>;
    clearCart(userId: string): Promise<any>;
}
