import { capitalize } from "@/lib/utils";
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
const validateInput = (data: { name: string; email: string; number: string; message: string; topics?: string[] }) => {
    const { name, email, number, message, topics } = data

    if (!name || !email || !number || !message) {
        throw new Error("All fields are required")
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
        throw new Error("Invalid email format")
    }

    // Phone number validation (basic)
    const phoneRegex = /^\+?[\d\s-]{8,}$/
    if (!phoneRegex.test(number)) {
        throw new Error("Invalid phone number format")
    }

    // Name and message length validation
    if (name.length < 2 || name.length > 50) {
        throw new Error("Name must be between 2 and 50 characters")
    }

    if (message.length < 10 || message.length > 1000) {
        throw new Error("Message must be between 10 and 1000 characters")
    }

    // Topics validation
    if (topics && !Array.isArray(topics)) {
        throw new Error("Topics must be an array")
    }
    if (topics && topics.length > 5) {
        throw new Error("You can select a maximum of 5 topics")
    }
    if (topics && topics.some(topic => topic.length > 50)) {
        throw new Error("Each topic must be less than 50 characters")
    }
}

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

// HTML email template
const createHtmlEmail = (data: { name: string; email: string; number: string; message: string, topics?: string[] }) => {
    const { name, email, number, message, topics } = data
    return `<!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Inquiry on NextLaunch</title>
      <style type="text/css">
        /* Reset styles */
        body, p, td, th {
          font-family: 'Segoe UI', Arial, sans-serif;
          font-size: 16px;
          line-height: 1.6;
          color: #E2E8F0;
          margin: 0;
          padding: 0;
        }
        
        /* Responsive styles */
        @media screen and (max-width: 600px) {
          .container {
            width: 100% !important;
          }
          .content {
            padding: 20px !important;
          }
          .header {
            padding: 20px !important;
          }
          .footer {
            padding: 20px !important;
          }
          .message-container {
            padding: 15px !important;
          }
          .topic-pill {
            display: inline-block !important;
            margin-bottom: 5px !important;
          }
        }
        
        /* Dark mode support */
        @media (prefers-color-scheme: dark) {
          .dark-mode {
            background-color: #171923 !important;
          }
          .dark-header {
            background-color: #0F1117 !important;
          }
          .dark-footer {
            background-color: #0F1117 !important;
          }
          .dark-message {
            background-color: #1A202C !important;
          }
        }
      </style>
    </head>
    <body style="margin: 0; padding: 0; background-color: #F7FAFC;">
      <table border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: collapse;">
        <tr>
          <td align="center" style="padding: 40px 0;">
            <table class="container dark-mode" border="0" cellpadding="0" cellspacing="0" width="600" style="border-collapse: collapse; background-color: #171923; border-radius: 8px; box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);">
              
              <!-- Header -->
              <tr>
                <td class="header dark-header" align="center" style="padding: 30px 30px 20px 30px; background-color: #0F1117; border-top-left-radius: 8px; border-top-right-radius: 8px; border-bottom: 1px solid rgba(255, 255, 255, 0.1);">
                  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: collapse;">
                    <tr>
                      <td>
                        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: collapse;">
                          <tr>
                            <td width="60" style="vertical-align: middle;">
                              <div style="width: 40px; height: 40px; background-color: #6B46C1; border-radius: 8px; text-align: center; line-height: 40px; font-size: 20px;">🚀</div>
                            </td>
                            <td style="vertical-align: middle;">
                              <h1 style="margin: 0; font-size: 20px; font-weight: 600; color: #FFFFFF;">NextLaunch</h1>
                              <p style="margin: 5px 0 0 0; font-size: 14px; color: #A0AEC0;">Premium Website Templates</p>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <!-- Content -->
              <tr>
                <td class="content" style="padding: 30px;">
                  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: collapse;">
                    <tr>
                      <td style="padding: 0 0 25px 0;">
                        <h2 style="margin: 0; font-size: 22px; font-weight: 600; color: #FFFFFF; display: flex; align-items: center;">
                          <span style="display: inline-block; margin-right: 10px;">New Inquiry Received</span>
                          <span style="display: inline-block; height: 8px; width: 8px; border-radius: 50%; background-color: #68D391; margin-left: 5px;"></span>
                        </h2>
                      </td>
                    </tr>
                    
                    <!-- Customer Information -->
                    <tr>
                      <td style="padding: 0 0 25px 0;">
                        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: collapse; background-color: rgba(45, 55, 72, 0.3); border-radius: 8px; padding: 20px;">
                          <tr>
                            <td style="padding: 15px;">
                              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: collapse;">
                                <tr>
                                  <td width="120" style="padding: 8px 0; color: #A0AEC0; font-size: 14px;">Full Name:</td>
                                  <td style="padding: 8px 0; font-weight: 500; color: #FFFFFF;">${name}</td>
                                </tr>
                                <tr>
                                  <td width="120" style="padding: 8px 0; color: #A0AEC0; font-size: 14px;">Email Address:</td>
                                  <td style="padding: 8px 0; font-weight: 500; color: #FFFFFF;">${email}</td>
                                </tr>
                                <tr>
                                  <td width="120" style="padding: 8px 0; color: #A0AEC0; font-size: 14px;">Phone Number:</td>
                                  <td style="padding: 8px 0; font-weight: 500; color: #FFFFFF;">${number}</td>
                                </tr>
                                ${topics && topics.length > 0 ? `
                                <tr>
                                  <td width="120" style="padding: 8px 0; color: #A0AEC0; font-size: 14px; vertical-align: top;">Interested In:</td>
                                  <td style="padding: 8px 0;">
                                    ${topics.map(topic => `
                                      <span class="topic-pill" style="display: inline-block; background-color: rgba(107, 70, 193, 0.2); border: 1px solid rgba(107, 70, 193, 0.4); border-radius: 20px; padding: 4px 12px; margin: 0 5px 5px 0; font-size: 13px; color: #D6BCFA;">${capitalize(topic.replaceAll("-", " "))}</span>
                                    `).join('')}
                                  </td>
                                </tr>
                                ` : ''}
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                    
                    <!-- Message -->
                    <tr>
                      <td style="padding: 0 0 25px 0;">
                        <h3 style="margin: 0 0 15px 0; font-size: 18px; font-weight: 600; color: #FFFFFF; display: flex; align-items: center;">
                          <span style="display: inline-block; margin-right: 8px;">Message</span>
                          <span style="display: inline-block; height: 4px; width: 4px; border-radius: 50%; background-color: #6B46C1; margin-left: 5px;"></span>
                        </h3>
                        <div class="message-container dark-message" style="background-color: #1A202C; border-radius: 8px; padding: 20px; border-left: 3px solid #6B46C1;">
                          <p style="margin: 0; white-space: pre-wrap; font-size: 15px; line-height: 1.6; color: #E2E8F0;">
                            ${message}
                          </p>
                        </div>
                      </td>
                    </tr>
                    
                    <!-- Action Button -->
                    <tr>
                      <td style="padding: 10px 0 30px 0;">
                        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: collapse;">
                          <tr>
                            <td align="center">
                              <table border="0" cellpadding="0" cellspacing="0" style="border-collapse: collapse;">
                                <tr>
                                  <td align="center" style="border-radius: 6px; background: linear-gradient(90deg, #6B46C1 0%, #805AD5 100%);">
                                    <a href="mailto:${email}" target="_blank" style="display: inline-block; padding: 12px 24px; color: #FFFFFF; text-decoration: none; font-weight: 600; font-size: 15px;">Reply to Inquiry</a>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <!-- Footer -->
              <tr>
                <td class="footer dark-footer" style="padding: 25px 30px; background-color: #0F1117; border-top: 1px solid rgba(255, 255, 255, 0.1); border-bottom-left-radius: 8px; border-bottom-right-radius: 8px;">
                  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: collapse;">
                    <tr>
                      <td style="text-align: center; padding-bottom: 15px;">
                        <p style="margin: 0; font-size: 13px; color: #718096;">
                          This message was submitted via the contact form on <strong style="color: #FFFFFF;">NextLaunch</strong>
                        </p>
                      </td>
                    </tr>
                    <tr>
                      <td style="text-align: center;">
                        <table border="0" cellpadding="0" cellspacing="0" style="border-collapse: collapse; margin: 0 auto;">
                          <tr>
                            <td style="padding: 0 8px;">
                              <a href="#" style="color: #A0AEC0; text-decoration: none; font-size: 13px;">Website</a>
                            </td>
                            <td style="color: #4A5568; font-size: 13px;">•</td>
                            <td style="padding: 0 8px;">
                              <a href="#" style="color: #A0AEC0; text-decoration: none; font-size: 13px;">Privacy Policy</a>
                            </td>
                            <td style="color: #4A5568; font-size: 13px;">•</td>
                            <td style="padding: 0 8px;">
                              <a href="#" style="color: #A0AEC0; text-decoration: none; font-size: 13px;">Contact</a>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>`;
}



export async function POST(req: Request) {
    try {
        // Get IP address from request headers
        const forwardedFor = req.headers.get("x-forwarded-for")
        const ip = forwardedFor ? forwardedFor.split(",")[0] : "unknown"

        if (!checkRateLimit(ip)) {
            return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 })
        }

        validateEnvVariables()

        const data = await req.json()
        validateInput(data)
        const { name, email, number, message, topics } = data

        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,
            secure: false,
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_PASS,
            },
        } as TransportOptions)

        const mailOptions: nodemailer.SendMailOptions = {
            from: process.env.GMAIL_USER,
            to: process.env.GMAIL_USER,
            subject: "New Message from NextLaunch",
            text: `
        Name: ${name}
        Email: ${email}
        Number: ${number}
        Message: ${message}
        Topics: ${topics.join(", ")}
      `,
            html: createHtmlEmail({ name, email, number, message, topics }),
        }

        await transporter.sendMail(mailOptions)

        return NextResponse.json({ message: "Email sent successfully" }, { status: 200 })
    } catch (error) {
        console.error("Failed to send email:", error)

        if (error instanceof Error) {
            return NextResponse.json({ error: error.message }, { status: 400 })
        }

        return NextResponse.json({ error: "An unexpected error occurred" }, { status: 500 })
    }
}
