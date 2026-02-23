import { Controller, Get, Post, Body, Delete, Param } from '@nestjs/common';
import { CartService } from './cart.service';

@Controller('cart')
export class CartController {
    constructor(private readonly cartService: CartService) { }

    @Get(':userId')
    async getCart(@Param('userId') userId: string) {
        return this.cartService.getCart(userId);
    }

    @Post(':userId/add')
    async addItem(
        @Param('userId') userId: string,
        @Body('foodId') foodId: string,
        @Body('quantity') quantity: number,
    ) {
        return this.cartService.addItem(userId, foodId, quantity);
    }

    @Delete(':userId')
    async clearCart(@Param('userId') userId: string) {
        return this.cartService.clearCart(userId);
    }
}
