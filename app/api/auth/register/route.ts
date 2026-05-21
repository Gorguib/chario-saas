// ============================================
// CHARIO SAAS - Register API Route
// POST /api/auth/register
// ============================================

import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z }  from "zod";
import prisma  from "@/lib/prisma";
import { generateToken } from "@/lib/utils";
import { sendEmailVerification } from "@/lib/email";

const registerSchema = z.object({
  name:     z.string().min(2).max(60),
  email:    z.string().email(),
  password: z.string().min(8).max(100),
  role:     z.enum(["BUYER", "SELLER"]).default("BUYER"),
});

export async function POST(req: NextRequest) {
  try {
    const body   = await req.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.errors[0].message },
        { status: 400 }
      );
    }

    const { name, email, password, role } = parsed.data;

    // Check existing user
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { success: false, error: "Cet email est déjà utilisé" },
        { status: 409 }
      );
    }

    // Hash password
    const hashed = await bcrypt.hash(password, 12);

    // Create user
    const user = await prisma.user.create({
      data: { name, email, password: hashed, role },
    });

    // Create verification token
    const token   = generateToken();
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24h

    await prisma.verificationToken.create({
      data: { identifier: email, token, expires },
    });

    // Send verification email
    await sendEmailVerification({ to: email, name, token }).catch(console.error);

    // If seller, create a default store
    if (role === "SELLER") {
      const { slugify } = await import("@/lib/utils");
      let slug          = slugify(name);
      const existing    = await prisma.store.findUnique({ where: { slug } });
      if (existing) slug = `${slug}-${Date.now()}`;

      await prisma.store.create({
        data: { userId: user.id, slug, name },
      });
    }

    return NextResponse.json(
      { success: true, message: "Compte créé. Vérifiez votre email." },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/auth/register]", error);
    return NextResponse.json({ success: false, error: "Erreur serveur" }, { status: 500 });
  }
}
