import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order } from './schemas/order.schema';
import { FoodService } from '../food/food.service';

@Injectable()
export class OrderService {
    constructor(
        @InjectModel(Order.name) private orderModel: Model<Order>,
        private foodService: FoodService,
    ) { }

    async create(orderDto: any): Promise<Order> {
        const { userId, items } = orderDto;

        // Validate items and calculate total price (simplified)
        const foods = await this.foodService.findAll();
        let totalPrice = 0;

        for (const item of items) {
            const food = foods.find(f => f._id.toString() === item.foodId);
            if (!food || !food.isAvailable) {
                throw new BadRequestException(`Food item ${item.foodId} is unavailable`);
            }
            totalPrice += food.price * item.quantity;
        }

        const order = new this.orderModel({ userId, items, totalPrice });
        return order.save();
    }

    async findOne(id: string): Promise<Order> {
        const order = await this.orderModel.findById(id).exec();
        if (!order) {
            throw new NotFoundException(`Order with ID ${id} not found`);
        }
        return order;
    }

    async updateStatus(id: string, status: string): Promise<Order> {
        const updatedOrder = await this.orderModel.findByIdAndUpdate(id, { status }, { new: true }).exec();
        if (!updatedOrder) {
            throw new NotFoundException(`Order with ID ${id} not found`);
        }
        return updatedOrder;
    }
}
