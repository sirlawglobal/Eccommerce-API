import { CartService } from './cart.service';
export declare class CartController {
    private readonly cartService;
    constructor(cartService: CartService);
    getCart(userId: string): Promise<import("./schemas/cart.schema").Cart>;
    addItem(userId: string, foodId: string, quantity: number): Promise<import("./schemas/cart.schema").Cart>;
    clearCart(userId: string): Promise<any>;
}
