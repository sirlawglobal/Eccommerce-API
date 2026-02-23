import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Food } from './schemas/food.schema';

@Injectable()
export class FoodService {
    constructor(@InjectModel(Food.name) private foodModel: Model<Food>) { }

    async findAll(): Promise<Food[]> {
        return this.foodModel.find({ isAvailable: true }).exec();
    }

    async create(foodDto: any): Promise<Food> {
        const food = new this.foodModel(foodDto);
        return food.save();
    }

    async updateAvailability(id: string, isAvailable: boolean): Promise<Food> {
        const updatedFood = await this.foodModel.findByIdAndUpdate(id, { isAvailable }, { new: true }).exec();
        if (!updatedFood) {
            throw new NotFoundException(`Food item with ID ${id} not found`);
        }
        return updatedFood;
    }
}
