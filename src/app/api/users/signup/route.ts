import { dbConnect } from "@/dbConfig/dbConnect";
import { sendEmail } from "@/helper/mailHelper";
import User from "@/model/userModel";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        await dbConnect();

        // ✅ Parse body once
        const body = await request.json();
        const { username, email, password } = body;

        console.log("Incoming data:", body);

        // ✅ Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json(
                { success: false, message: "Email already exists" },
                { status: 400 }
            );
        }

        // ✅ Hash password
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);

        // ✅ Create new user
        const newUser = new User({
            username,
            email,
            password: hashPassword,
        });

        const savedUser = await newUser.save();
        console.log("Saved User:", savedUser);

        // ✅ Send verification email
        const sendEMailResponse = await sendEmail({ email, emailType: "VERIFY", userId: savedUser._id });
        console.log("sendEMailResponse", sendEMailResponse)


        return NextResponse.json(
            {
                message: "User registered successfully",
                success: true,
                savedUser
            },
            { status: 201 }
        );
    } catch (error: any) {
        console.error("Registration Error:", error.message);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
