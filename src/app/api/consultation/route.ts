import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;
const resendKey = process.env.RESEND_API_KEY;

interface ConsultationData {
  name: string;
  phone: string;
  email?: string;
  caseType: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const data: ConsultationData = await request.json();

    // Validate required fields
    if (!data.name || !data.phone || !data.caseType) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Save to Supabase (if configured)
    if (supabaseUrl && supabaseKey && supabaseUrl !== "placeholder") {
      const supabase = createClient(supabaseUrl, supabaseKey);

      const { error: dbError } = await supabase.from("leads").insert({
        name: data.name,
        phone: data.phone,
        email: data.email || null,
        case_type: data.caseType,
        message: data.message || null,
        source: "website-form",
      });

      if (dbError) {
        console.error("Supabase error:", dbError);
      }
    } else {
      // Fallback: log to console
      console.log("New lead submission:", {
        name: data.name,
        phone: data.phone,
        email: data.email,
        caseType: data.caseType,
        message: data.message,
        timestamp: new Date().toISOString(),
      });
    }

    // Send email notification (if configured)
    if (resendKey && resendKey !== "placeholder") {
      const resend = new Resend(resendKey);

      await resend.emails.send({
        from: "Pacheco Couceiro Website <noreply@pcinjury.com>",
        to: "houston@pcinjury.com",
        subject: `New Lead: ${data.caseType} - ${data.name}`,
        html: `
          <h2>New Consultation Request</h2>
          <p><strong>Name:</strong> ${data.name}</p>
          <p><strong>Phone:</strong> ${data.phone}</p>
          <p><strong>Email:</strong> ${data.email || "Not provided"}</p>
          <p><strong>Case Type:</strong> ${data.caseType}</p>
          <p><strong>Message:</strong></p>
          <p>${data.message || "No message provided"}</p>
          <hr />
          <p style="color: #666; font-size: 12px;">
            Submitted via website contact form at ${new Date().toLocaleString()}
          </p>
        `,
      });
    } else {
      console.log("Email would be sent to houston@pcinjury.com");
    }

    return NextResponse.json({
      success: true,
      message: "We received your request. Expect a call within 5 minutes.",
    });
  } catch (error) {
    console.error("Consultation API error:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
