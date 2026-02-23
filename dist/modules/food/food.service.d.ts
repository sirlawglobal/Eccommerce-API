import { Model } from 'mongoose';
import { Food } from './schemas/food.schema';
export declare class FoodService {
    private foodModel;
    constructor(foodModel: Model<Food>);
    findAll(): Promise<Food[]>;
    create(foodDto: any): Promise<Food>;
    updateAvailability(id: string, isAvailable: boolean): Promise<Food>;
}
