import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import WholesaleInquiry from "@/models/WholesaleInquiry";
const schema=z.object({company:z.string().min(2),country:z.string().min(2),contact:z.string().min(7),productInterest:z.string().optional(),estimatedQuantity:z.string().optional(),privateLabel:z.boolean().optional(),notes:z.string().max(3000).optional()});
export async function POST(req:Request){try{const parsed=schema.safeParse(await req.json());if(!parsed.success)return NextResponse.json({error:"Please complete the required fields."},{status:400});await connectDB();const doc=await WholesaleInquiry.create(parsed.data);return NextResponse.json({id:String(doc._id)},{status:201});}catch{return NextResponse.json({error:"Unable to save inquiry. Check database configuration."},{status:500});}}