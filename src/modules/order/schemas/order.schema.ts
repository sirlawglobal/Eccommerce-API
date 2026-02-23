import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Order extends Document {
    @Prop({ type: Types.ObjectId, ref: 'User', required: true })
    userId: Types.ObjectId;

    @Prop([{
        foodId: { type: Types.ObjectId, ref: 'Food', required: true },
        quantity: { type: Number, required: true },
        price: { type: Number, required: true }
    }])
    items: { foodId: Types.ObjectId; quantity: number; price: number }[];

    @Prop({ required: true })
    totalPrice: number;

    @Prop({
        enum: ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'completed', 'cancelled'],
        default: 'pending'
    })
    status: string;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
