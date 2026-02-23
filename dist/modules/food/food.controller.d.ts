import { FoodService } from './food.service';
export declare class FoodController {
    private readonly foodService;
    constructor(foodService: FoodService);
    findAll(): Promise<import("./schemas/food.schema").Food[]>;
    create(foodDto: any): Promise<import("./schemas/food.schema").Food>;
    updateAvailability(id: string, isAvailable: boolean): Promise<import("./schemas/food.schema").Food>;
}
