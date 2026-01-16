import mongoose from 'mongoose';

const cartSchema = mongoose.Schema({
    user : {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    item : {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'MenuItem',
        required: true
    },
    quantity : {
        type: Number,
        required: true,
        default: 1,
        min: 1
    }
}, {
    timestamps: true
})

export const CartModel = mongoose.model('CartItem', cartSchema);