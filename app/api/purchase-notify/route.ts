import { NextResponse } from "next/server"
import nodemailer from "nodemailer"
import type { TransportOptions } from "nodemailer"

// Rate limiting object (basic implementation)
const RATE_LIMIT = {
    windowMs: 60 * 60 * 1000, // 1 hour window
    max: 5, // limit each IP to 5 requests per windowMs
    current: new Map<string, { count: number; timestamp: number }>(),
}

// Validate environment variables
const validateEnvVariables = () => {
    if (!process.env.GMAIL_USER || !process.env.GMAIL_PASS) {
        throw new Error("Required environment variables are missing")
    }
}

// Input validation
const validateInput = (data: { username: string; email: string; templateName: string; }) => {
    const { username, email, templateName } = data;

    // Check for missing fields
    if (!username || !email || !templateName) {
        throw new Error("All fields (username, email, templateName, templateId, paymentId) are required.");
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        throw new Error("Invalid email format.");
    }

    // Validate username length
    if (username.length < 2 || username.length > 50) {
        throw new Error("Username must be between 2 and 50 characters.");
    }

    // Validate templateName length
    if (templateName.length < 2 || templateName.length > 100) {
        throw new Error("Template name must be between 2 and 100 characters.");
    }
};

// Check rate limit
const checkRateLimit = (ip: string) => {
    const now = Date.now()
    const userLimit = RATE_LIMIT.current.get(ip)

    if (userLimit) {
        // Reset if window has passed
        if (now - userLimit.timestamp > RATE_LIMIT.windowMs) {
            RATE_LIMIT.current.set(ip, { count: 1, timestamp: now })
            return true
        }

        // Check if limit exceeded
        if (userLimit.count >= RATE_LIMIT.max) {
            return false
        }

        // Increment count
        RATE_LIMIT.current.set(ip, {
            count: userLimit.count + 1,
            timestamp: userLimit.timestamp,
        })
        return true
    }

    // First request from this IP
    RATE_LIMIT.current.set(ip, { count: 1, timestamp: now })
    return true
}



export async function POST(req: Request) {
    try {
        // Get IP address from request headers
        const forwardedFor = req.headers.get("x-forwarded-for");
        const ip = forwardedFor ? forwardedFor.split(",")[0] : "unknown";

        if (!checkRateLimit(ip)) {
            return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
        }

        validateEnvVariables();

        const data = await req.json();
        validateInput(data);
        const { username, email, templateName, templateId, paymentId, templatePrice, templateCategory } = data;

        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,
            secure: false,
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_PASS,
            },
        } as TransportOptions);

        const mailOptions: nodemailer.SendMailOptions = {
            from: process.env.GMAIL_USER,
            to: email,
            subject: "Purchase Successful - Thank You for Your Purchase!",
            text: `
        Hi ${username},

        Thank you for your purchase on NextLaunch!

        Here are your purchase details:
        - Template ID: ${templateId}
        - Template Name: ${templateName}
        - Template Category: ${templateCategory}
        - Template Price: ${templatePrice}
        - Payment ID: ${paymentId}

        We hope you enjoy using your new template. If you have any questions or need support, feel free to contact us.

        Best regards,
        The NextLaunch Team
      `,
            html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Purchase Successful</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2>Hi ${username},</h2>
          <p>Thank you for your purchase on <strong>NextLaunch</strong>!</p>
          <p>Here are your purchase details:</p>
          <ul>
            <li><strong>Template ID:</strong> ${templateId}</li>
            <li><strong>Template Name:</strong> ${templateName}</li>
            <li><strong>Template Category:</strong> ${templateCategory}</li>
            <li><strong>Template Price:</strong> ${templatePrice}</li>
            <li><strong>Payment ID:</strong> ${paymentId}</li>
          </ul>
          <p>We hope you enjoy using your new template. If you have any questions or need support, feel free to <a href="mailto:${process.env.GMAIL_USER}">contact us</a>.</p>
          <p>Best regards,</p>
          <p><strong>The NextLaunch Team</strong></p>
        </body>
        </html>
      `,
        };

        await transporter.sendMail(mailOptions);

        return NextResponse.json({ message: "Purchase confirmation email sent successfully" }, { status: 200 });
    } catch (error) {
        console.error("Failed to send email:", error);

        if (error instanceof Error) {
            return NextResponse.json({ error: error.message }, { status: 400 });
        }

        return NextResponse.json({ error: "An unexpected error occurred" }, { status: 500 });
    }
}
