
import { dbConnect } from "@/dbConfig/dbConnect";
import User from "@/model/userModel";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        await dbConnect()
        const reqBody = await request.json()

        const { token } = reqBody;
        console.log(token)

        // if(!token){  todo }

        const user = await User.findOne({ verifyToken: token, verifyTokenExpiry: { $gt: Date.now() } })
        if (!user) {
            return NextResponse.json({ message: "Inavlid token ", success: false }, { status: 400 })
        }

        console.log("user", user)
        user.isVerified = true
        user.verifyToken = undefined
        user.verifyTokenExpiry = undefined

        await user.save()


        return NextResponse.json({ message: "Email verified successfully ", success: true }, { status: 200 })

    } catch (error: any) {
        return NextResponse.json({
            error: error.message
        }, {
            status: 500
        })
    }
}