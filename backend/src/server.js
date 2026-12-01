import {registerRoutes} from './routes/apiRoutes.js';
import express from 'express';import cors from 'cors';import {z} from 'zod';import mongoose from 'mongoose';import {connect,Item,Order,Proposal,Run,reset,confirm} from './database/db.js';import {agent} from './agent/agent.js';
export const app=express();app.use(cors());app.use(express.json({limit:'32kb'}));app.use((req,res,next)=>{req.owner=req.get('x-demo-user')||'guest';if(!/^[a-zA-Z0-9@._-]{1,100}$/.test(req.owner))return res.status(400).json({error:'Invalid demo user'});next();});const route=fn=>(req,res,next)=>Promise.resolve(fn(req,res)).catch(next);
registerRoutes(app);
if(process.env.NODE_ENV!=='test'){await connect();await Promise.all([Item.init(),Order.init(),Proposal.init(),Run.init()]);app.listen(process.env.PORT||4000,'0.0.0.0',()=>console.log('API ready'));}
