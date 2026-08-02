import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import {
  createPasswordFingerprint,
  createSession,
  hashPassword,
} from "@/lib/auth";
import {
  normalizePhone,
  parseDateOfBirth,
  signupSchema,
} from "@/lib/validations";

function firstFieldError(
  fieldErrors: Record<string, string[] | undefined>,
): Record<string, string[]> {
  return Object.fromEntries(
    Object.entries(fieldErrors).filter(([, value]) => value && value.length > 0),
  ) as Record<string, string[]>;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = signupSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: firstFieldError(parsed.error.flatten().fieldErrors) },
        { status: 400 },
      );
    }

    const email = parsed.data.email.toLowerCase();
    const displayName = parsed.data.displayName.trim();
    const realName = parsed.data.realName.trim();
    const phone = normalizePhone(parsed.data.phone);
    const dateOfBirth = parseDateOfBirth(parsed.data.dateOfBirth);

    if (!dateOfBirth) {
      return NextResponse.json(
        { error: { dateOfBirth: ["Enter a valid date of birth"] } },
        { status: 400 },
      );
    }

    const passwordFingerprint = createPasswordFingerprint(parsed.data.password);

    const [emailUser, nicknameUser, passwordUser, identityUser] =
      await Promise.all([
        prisma.user.findUnique({ where: { email } }),
        prisma.user.findUnique({ where: { displayName } }),
        prisma.user.findUnique({ where: { passwordFingerprint } }),
        prisma.user.findFirst({
          where: {
            realName,
            phone,
            email,
            dateOfBirth,
          },
        }),
      ]);

    if (identityUser) {
      return NextResponse.json(
        {
          error: {
            form: [
              "An account with this real name, phone, email, and date of birth already exists. Please log in instead.",
            ],
          },
        },
        { status: 409 },
      );
    }

    const error: Record<string, string[]> = {};

    if (emailUser) {
      error.email = [
        "An account with this email already exists. Please use a different email or log in.",
      ];
    }

    if (nicknameUser) {
      error.displayName = [
        "This nickname is already taken. Please choose another.",
      ];
    }

    if (passwordUser) {
      error.password = [
        "This password is already in use. Please choose a different password.",
      ];
    }

    if (Object.keys(error).length > 0) {
      return NextResponse.json({ error }, { status: 409 });
    }

    const user = await prisma.user.create({
      data: {
        email,
        displayName,
        realName,
        phone,
        dateOfBirth,
        passwordHash: await hashPassword(parsed.data.password),
        passwordFingerprint,
      },
    });

    await createSession(user.id);

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        displayName: user.displayName,
      },
    });
  } catch {
    return NextResponse.json({ error: "Unable to create account" }, { status: 500 });
  }
}
