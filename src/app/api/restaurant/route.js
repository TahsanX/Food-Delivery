import mongoose, { connect } from "mongoose";
import { NextResponse } from "next/server";
import { RestaurantModel } from "@/app/lib/restaurantsModel";

export async function GET() {
  // 1. Make sure the env var exists
  const uri = process.env.MONGO_URI;
  console.log(uri) // or CONNECTION_STR, just be consistent
  if (!uri) {
    throw new Error("connectionStr is not defined in .env.local");
  }

  // 2. Only connect if not already connected
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect("mongodb+srv://tahsanzahid1_db_user:7BCBe1oe8xPOvgXF@cluster1.egh1vni.mongodb.net/Restaurant_App?retryWrites=true&w=majority").then(()=>{
        console.log("Connection Successful")
    }).catch((err)=>{console.log(err)})
  }

  const data = await RestaurantModel.find();
  console.log(data);

  return NextResponse.json({ result: true, data });
}
