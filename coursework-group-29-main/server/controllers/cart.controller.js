import asyncHandler from 'express-async-handler';
import {CartModel} from '../models/cart.model.js';

export const getCart = asyncHandler(async (req, res) => {
    const cartItems = await CartModel.find({ user: req.user.id }).populate('item');
    const formatted = cartItems.map(ci => ({
        _id: ci._id.toString(),
        item: ci.item,
        quantity: ci.quantity
    }))
    res.json(formatted);
})

export const addToCart = asyncHandler(async (req, res) => {
    const { itemId, quantity } = req.body;

    if (!itemId || typeof quantity !== 'number') {
        res.status(400);
        throw new Error('ID and quantity are required');
    }
    let cartItem = await CartModel.findOne({ user: req.user.id, item: itemId });
    if (cartItem) {
        cartItem.quantity = Math.max(1, cartItem.quantity + quantity);

        if (cartItem.quantity < 1) {
            await cartItem.deleteOne(); 
            return res.json({ _id: cartItem._id.toString(), item: cartItem.item, quantity: 0 });
        }

        await cartItem.save();
        await cartItem.populate('item');
        return res.status(200).json({ 
            _id: cartItem._id.toString(), 
            item: cartItem.item, 
            quantity: cartItem.quantity 
        });
    }
    cartItem = await CartModel.create({
        user: req.user.id,
        item: itemId,
        quantity
    });

    await cartItem.populate('item');
    
    res.status(201).json({ 
        _id: cartItem._id.toString(), 
        item: cartItem.item, 
        quantity: cartItem.quantity
    });
});

export const updateCartItem = asyncHandler(async (req, res) => {
    const { quantity } = req.body;
    const cartItem = await CartModel.findOne({ _id: req.params.id, user: req.user.id });
    if (!cartItem) {
        res.status(404);
        throw new Error('Cart item not found');
    }
    cartItem.quantity = Math.max(1, quantity);
    await cartItem.save();
    await cartItem.populate('item');
    res.json({ _id: cartItem._id.toString(), item: cartItem.item, quantity: cartItem.quantity });
})

export const removeCartItem = asyncHandler(async (req, res) => {
    const cartItem = await CartModel.findOne({ _id: req.params.id, user: req.user.id });
    if (!cartItem) {
        res.status(404);
        throw new Error('Cart item not found');
    }
    await cartItem.deleteOne();
    res.json({ _id: req.params.id });
})

export const clearCart = asyncHandler(async (req, res) => {
    await CartModel.deleteMany({ user: req.user.id });
    res.json({ message: 'Cart cleared' });
})