import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/config";

interface ContactPayload {
  name?: string;
  phone?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body: ContactPayload = await request.json();
    const name = body.name?.trim();
    const phone = body.phone?.trim();
    const message = body.message?.trim();

    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: "Tous les champs sont obligatoires." },
        { status: 400 }
      );
    }

    if (name.length > 100 || phone.length > 20 || message.length > 2000) {
      return NextResponse.json(
        { error: "Un ou plusieurs champs dépassent la longueur autorisée." },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL ?? siteConfig.email;

    if (resendApiKey) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM ?? "Site Bahia Bekkouch <onboarding@resend.dev>",
          to: [contactEmail],
          reply_to: contactEmail,
          subject: `[Site web] Message de ${name}`,
          text: [
            `Nouveau message depuis le site web`,
            ``,
            `Nom : ${name}`,
            `Téléphone : ${phone}`,
            ``,
            `Motif :`,
            message,
          ].join("\n"),
        }),
      });

      if (!response.ok) {
        console.error("Resend error:", await response.text());
        return NextResponse.json(
          { error: "Impossible d'envoyer le message. Réessayez plus tard." },
          { status: 500 }
        );
      }
    } else {
      console.log("[Contact form - dev mode]", { name, phone, message });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Une erreur est survenue. Réessayez plus tard." },
      { status: 500 }
    );
  }
}
