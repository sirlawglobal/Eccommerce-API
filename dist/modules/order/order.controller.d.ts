import { OrderService } from './order.service';
export declare class OrderController {
    private readonly orderService;
    constructor(orderService: OrderService);
    create(orderDto: any): Promise<import("./schemas/order.schema").Order>;
    findOne(id: string): Promise<import("./schemas/order.schema").Order>;
    updateStatus(id: string, status: string): Promise<import("./schemas/order.schema").Order>;
}
