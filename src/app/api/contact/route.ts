import { NextRequest, NextResponse } from "next/server";

// Rate limiting simple en mémoire (clé = IP, fenêtre de 60 secondes, max 5 requêtes)
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const rateLimitStore = new Map<string, { count: number; firstRequest: number }>();

function checkRateLimit(ip: string): { allowed: boolean; retryAfter?: number } {
  const now = Date.now();
  const record = rateLimitStore.get(ip);

  if (!record) {
    rateLimitStore.set(ip, { count: 1, firstRequest: now });
    return { allowed: true };
  }

  // Réinitialiser si la fenêtre est expirée
  if (now - record.firstRequest > RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.set(ip, { count: 1, firstRequest: now });
    return { allowed: true };
  }

  if (record.count >= RATE_LIMIT_MAX) {
    const retryAfter = Math.ceil(
      (RATE_LIMIT_WINDOW_MS - (now - record.firstRequest)) / 1000,
    );
    return { allowed: false, retryAfter };
  }

  record.count++;
  return { allowed: true };
}

interface ContactBody {
  nom: string;
  entreprise: string;
  telephone: string;
  email: string;
  besoin: string;
  message: string;
  honeypot?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ContactBody;
    const ip = request.headers.get("x-forwarded-for") ?? "unknown";

    // --- Honeypot : si le champ caché est rempli, c'est probablement un bot ---
    if (body.honeypot && body.honeypot.trim().length > 0) {
      // Répondre succès factice pour ne pas alerter le bot
      return NextResponse.json({ success: true }, { status: 200 });
    }

    // --- Rate limiting ---
    const limit = checkRateLimit(ip);
    if (!limit.allowed) {
      return NextResponse.json(
        { success: false, error: "Trop de requêtes. Réessayez plus tard." },
        { status: 429 },
      );
    }

    // --- Validation minimale ---
    if (!body.nom || !body.email || !body.message) {
      return NextResponse.json(
        { success: false, error: "Champs requis manquants." },
        { status: 400 },
      );
    }

    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || "contact@citadelle.bf";
    const TO_EMAIL = "otnieltamini@gmail.com";

    // Si aucune clé Resend configurée, journaliser en console et succès démo
    if (!RESEND_API_KEY) {
      console.log("[Citadelle] Nouveau message de contact (mode démo, aucun email envoyé) :");
      console.log(JSON.stringify({ nom: body.nom, entreprise: body.entreprise, telephone: body.telephone, email: body.email, besoin: body.besoin, message: body.message }, null, 2));
      return NextResponse.json(
        { success: true, demo: true },
        { status: 200 },
      );
    }

    // --- Envoi via Resend ---
    try {
      const { Resend } = await import("resend");
      const resend = new Resend(RESEND_API_KEY);

      await resend.emails.send({
        from: `Citadelle <${FROM_EMAIL}>`,
        to: [TO_EMAIL],
        subject: `[Citadelle] Nouveau devis — ${body.nom} (${body.entreprise})`,
        text: `
Nouvelle demande de contact Citadelle

Nom : ${body.nom}
Entreprise : ${body.entreprise}
Téléphone : ${body.telephone}
E-mail : ${body.email}
Besoin : ${body.besoin}

Message :
${body.message}

---
Réponse rapide : ${`https://wa.me/22664458514?text=Bonjour%20${encodeURIComponent(body.nom)}%2C%20j%27ai%20envoyé%20un%20devis%20Citadelle`}
        `,
      });

      return NextResponse.json({ success: true }, { status: 200 });
    } catch (sendError) {
      console.error("[Citadelle] Erreur d'envoi d'email :", sendError);
      // En cas d'échec d'envoi, on tente quand même le succès démo pour ne pas bloquer l'utilisateur
      console.log("[Citadelle] Fallback console :", JSON.stringify({ nom: body.nom, email: body.email, besoin: body.besoin }));
      return NextResponse.json(
        { success: true, demo: true },
        { status: 200 },
      );
    }
  } catch (error) {
    console.error("[Citadelle] Erreur route /api/contact :", error);
    return NextResponse.json(
      { success: false, error: "Erreur interne du serveur." },
      { status: 500 },
    );
  }
}
