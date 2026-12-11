import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import AdminUser from "@/models/AdminUser";
import { createSession } from "@/lib/auth";
export async function POST(req:Request){try{const {email,password}=await req.json();if(!email||!password)return NextResponse.json({error:"Email and password required."},{status:400});await connectDB();let admin=await AdminUser.findOne({email:email.toLowerCase()});if(!admin&&process.env.ADMIN_EMAIL?.toLowerCase()===email.toLowerCase()&&process.env.ADMIN_PASSWORD===password){admin=await AdminUser.create({email:email.toLowerCase(),passwordHash:await bcrypt.hash(password,12)});}if(!admin||!(await bcrypt.compare(password,admin.passwordHash)))return NextResponse.json({error:"Invalid credentials."},{status:401});await createSession(admin.email);return NextResponse.json({ok:true});}catch{return NextResponse.json({error:"Login unavailable. Check server configuration."},{status:500});}}