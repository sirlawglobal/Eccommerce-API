import { Model } from 'mongoose';
import { Order } from './schemas/order.schema';
import { FoodService } from '../food/food.service';
export declare class OrderService {
    private orderModel;
    private foodService;
    constructor(orderModel: Model<Order>, foodService: FoodService);
    create(orderDto: any): Promise<Order>;
    findOne(id: string): Promise<Order>;
    updateStatus(id: string, status: string): Promise<Order>;
}
