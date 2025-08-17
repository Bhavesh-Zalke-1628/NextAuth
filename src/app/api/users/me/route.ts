
import { dbConnect } from "@/dbConfig/dbConnect";
import { getDataFromToken } from "@/helper/getDataFromToken";
import User from "@/model/userModel";
import { NextRequest, NextResponse } from "next/server";



export async function GET(request: NextRequest) {

    try {
        await dbConnect()
        const userId = await getDataFromToken(request);
        const user = await User.findOne({ _id: userId }).select("-password");
        return NextResponse.json({
            mesaaage: "User found",
            data: user
        })
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }

}