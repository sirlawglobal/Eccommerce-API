"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const order_schema_1 = require("./schemas/order.schema");
const food_service_1 = require("../food/food.service");
let OrderService = class OrderService {
    orderModel;
    foodService;
    constructor(orderModel, foodService) {
        this.orderModel = orderModel;
        this.foodService = foodService;
    }
    async create(orderDto) {
        const { userId, items } = orderDto;
        const foods = await this.foodService.findAll();
        let totalPrice = 0;
        for (const item of items) {
            const food = foods.find(f => f._id.toString() === item.foodId);
            if (!food || !food.isAvailable) {
                throw new common_1.BadRequestException(`Food item ${item.foodId} is unavailable`);
            }
            totalPrice += food.price * item.quantity;
        }
        const order = new this.orderModel({ userId, items, totalPrice });
        return order.save();
    }
    async findOne(id) {
        const order = await this.orderModel.findById(id).exec();
        if (!order) {
            throw new common_1.NotFoundException(`Order with ID ${id} not found`);
        }
        return order;
    }
    async updateStatus(id, status) {
        const updatedOrder = await this.orderModel.findByIdAndUpdate(id, { status }, { new: true }).exec();
        if (!updatedOrder) {
            throw new common_1.NotFoundException(`Order with ID ${id} not found`);
        }
        return updatedOrder;
    }
};
exports.OrderService = OrderService;
exports.OrderService = OrderService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(order_schema_1.Order.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        food_service_1.FoodService])
], OrderService);
//# sourceMappingURL=order.service.js.map