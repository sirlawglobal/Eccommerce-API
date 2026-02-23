import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Cart } from './schemas/cart.schema';

@Injectable()
export class CartService {
    constructor(@InjectModel(Cart.name) private cartModel: Model<Cart>) { }

    async getCart(userId: string): Promise<Cart> {
        let cart = await this.cartModel.findOne({ userId }).exec();
        if (!cart) {
            cart = new this.cartModel({ userId, items: [] });
            await cart.save();
        }
        return cart;
    }

    async addItem(userId: string, foodId: string, quantity: number): Promise<Cart> {
        const cart = await this.getCart(userId);
        const itemIndex = cart.items.findIndex(item => item.foodId.toString() === foodId);

        if (itemIndex > -1) {
            cart.items[itemIndex].quantity += quantity;
        } else {
            cart.items.push({ foodId: new Object(foodId) as any, quantity });
        }

        return cart.save();
    }

    async clearCart(userId: string): Promise<any> {
        await this.cartModel.deleteOne({ userId }).exec();
        return { message: 'Cart cleared' };
    }
}
