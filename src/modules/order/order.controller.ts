import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';
import { OrderService } from './order.service';

@Controller('orders')
export class OrderController {
    constructor(private readonly orderService: OrderService) { }

    @Post()
    async create(@Body() orderDto: any) {
        return this.orderService.create(orderDto);
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.orderService.findOne(id);
    }

    @Patch(':id/status')
    async updateStatus(@Param('id') id: string, @Body('status') status: string) {
        return this.orderService.updateStatus(id, status);
    }
}
