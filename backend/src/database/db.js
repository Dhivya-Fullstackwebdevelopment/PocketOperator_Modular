import 'dotenv/config';import mongoose from 'mongoose';
export const connect=()=>mongoose.connect(process.env.MONGODB_URI);
export * from './catalog.js';export * from '../models/index.js';export * from '../services/orderService.js';
