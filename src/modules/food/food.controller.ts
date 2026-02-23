import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';
import { FoodService } from './food.service';

@Controller('foods')
export class FoodController {
    constructor(private readonly foodService: FoodService) { }

    @Get()
    async findAll() {
        return this.foodService.findAll();
    }

    @Post()
    async create(@Body() foodDto: any) {
        return this.foodService.create(foodDto);
    }

    @Patch(':id/availability')
    async updateAvailability(@Param('id') id: string, @Body('isAvailable') isAvailable: boolean) {
        return this.foodService.updateAvailability(id, isAvailable);
    }
}
