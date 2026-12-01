import mongoose from 'mongoose';
const schema = (fields) => new mongoose.Schema(fields, { timestamps: true });
export const Item = mongoose.model('Item', schema({ id: { type: String, unique: true }, restaurant_id: String, name: String, vegetarian: Boolean, price: Number, available: Boolean, description: String, lock: { type: Number, default: 0 }, revision: { type: Number, default: 0 } }));
export const Proposal = mongoose.model('Proposal', schema({ owner: String, item: Object, restaurant: Object, budget: Number, diet: String, directions: Boolean, status: { type: String, default: 'pending' }, runId: String, replacementId: String }));
export const Order = mongoose.model('Order', schema({ owner: String, proposalId: { type: String, unique: true }, item: Object, restaurant: Object, total: Number, quantity: Number, status: String, directions: Boolean }));
export const Run = mongoose.model('Run', schema({ owner: String, status: String, events: [Object] }));
