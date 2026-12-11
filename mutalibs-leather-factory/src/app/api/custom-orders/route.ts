import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import CustomOrder from "@/models/CustomOrder";
const schema=z.object({name:z.string().min(2),phone:z.string().min(7),style:z.string().optional(),leatherType:z.string().optional(),color:z.string().optional(),measurements:z.object({chest:z.string().optional(),shoulder:z.string().optional(),sleeve:z.string().optional(),length:z.string().optional()}).optional(),referenceImage:z.string().url().optional().or(z.literal("")),notes:z.string().max(3000).optional()});
export async function POST(req:Request){try{const parsed=schema.safeParse(await req.json());if(!parsed.success)return NextResponse.json({error:"Please check the form fields."},{status:400});await connectDB();const doc=await CustomOrder.create(parsed.data);return NextResponse.json({id:String(doc._id)},{status:201});}catch{return NextResponse.json({error:"Unable to save inquiry. Check database configuration."},{status:500});}}