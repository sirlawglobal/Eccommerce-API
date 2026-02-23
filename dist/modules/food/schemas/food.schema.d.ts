import { Document } from 'mongoose';
export declare class Food extends Document {
    name: string;
    description: string;
    price: number;
    isAvailable: boolean;
    category: string;
}
export declare const FoodSchema: import("mongoose").Schema<Food, import("mongoose").Model<Food, any, any, any, (Document<unknown, any, Food, any, import("mongoose").DefaultSchemaOptions> & Food & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}) | (Document<unknown, any, Food, any, import("mongoose").DefaultSchemaOptions> & Food & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}), any, Food>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Food, Document<unknown, {}, Food, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Food & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Food, Document<unknown, {}, Food, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Food & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    _id?: import("mongoose").SchemaDefinitionProperty<import("mongoose").Types.ObjectId, Food, Document<unknown, {}, Food, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Food & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, Food, Document<unknown, {}, Food, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Food & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    price?: import("mongoose").SchemaDefinitionProperty<number, Food, Document<unknown, {}, Food, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Food & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isAvailable?: import("mongoose").SchemaDefinitionProperty<boolean, Food, Document<unknown, {}, Food, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Food & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    category?: import("mongoose").SchemaDefinitionProperty<string, Food, Document<unknown, {}, Food, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Food & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Food>;
