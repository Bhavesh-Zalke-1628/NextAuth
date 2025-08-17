import User from "@/model/userModel";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer";
import crypto from "crypto";

export const sendEmail = async ({ email, emailType, userId }: any) => {
    try {
        // 1. Generate raw + hashed token
        const rawToken = crypto.randomBytes(32).toString("hex");
        const hashedToken = await bcrypt.hash(rawToken, 10);


        console.log(emailType)
        if (emailType === "VERIFY") {
            await User.findByIdAndUpdate(
                userId,
                {
                    $set: {
                        verifyToken: hashedToken,
                        verifyTokenExpiry: Date.now() + 3600000, // 1 hr
                    }
                }
            );
        } else if (emailType === "RESET") {
            await User.findByIdAndUpdate(userId, {
                forgotPasswordToken: hashedToken,
                forgotPasswordExpiry: Date.now() + 3600000,
            });
        }

        // 2. Mail transporter
        const transport = nodemailer.createTransport({
            host: "sandbox.smtp.mailtrap.io",
            port: 2525,
            auth: {
                user: process.env.MAILTRAP_USER!,
                pass: process.env.MAILTRAP_PASS!,
            },
        });

        // 3. Correct route based on type
        const actionPath = emailType === "VERIFY" ? "verifyemail" : "resetpassword";

        const mailOptions = {
            from: 'zalkebhavesh@gmail.com',
            to: email,
            subject: emailType === "VERIFY" ? "Verify your email" : "Reset Your Password",
            html: `<p>
                Click <a href="${process.env.DOMAIN}/${actionPath}?token=${rawToken}">here</a>
                to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}.
                <br/> Or copy this link: ${process.env.DOMAIN}/${actionPath}?token=${rawToken}
            </p>`,
        };

        // 4. Send mail
        const mailResponse = await transport.sendMail(mailOptions);
        return mailResponse;
    } catch (error: any) {
        throw new Error(`Failed to send the email: ${error.message}`);
    }
};
