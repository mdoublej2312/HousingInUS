import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { listingSchema } from "@/lib/validations";
import { roommateListingSchema } from "@/lib/roommate-validations";
import { parseOptionalDate } from "@/lib/listings";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const intent = searchParams.get("intent");
  const stateCode = searchParams.get("state");
  const city = searchParams.get("city");

  const listings = await prisma.listing.findMany({
    where: {
      status: "ACTIVE",
      ...(category ? { category: category as "ROOMMATE" | "SUBLEASE" | "RELET" } : {}),
      ...(intent ? { intent: intent as "SEEK" | "OFFER" } : {}),
      ...(stateCode ? { stateCode: stateCode.toUpperCase() } : {}),
      ...(city ? { city: { contains: city } } : {}),
    },
    include: {
      author: {
        select: { id: true, displayName: true },
      },
    },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return NextResponse.json({ listings });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  try {
    const body = await request.json();

    if (body?.category === "ROOMMATE") {
      const parsed = roommateListingSchema.safeParse(body);

      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.flatten().fieldErrors },
          { status: 400 },
        );
      }

      const rentMin = parsed.data.roommate.rentRangeMin ?? null;
      const rentMax = parsed.data.roommate.rentRangeMax ?? null;

      const listing = await prisma.listing.create({
        data: {
          category: "ROOMMATE",
          intent: parsed.data.intent,
          title: parsed.data.title.trim(),
          description: parsed.data.description.trim(),
          priceMonthly: rentMin ?? rentMax,
          availableFrom: parseOptionalDate(parsed.data.availableFrom),
          availableTo: null,
          stateCode: parsed.data.stateCode.toUpperCase(),
          city: parsed.data.city.trim(),
          zip: parsed.data.zip?.trim() || null,
          beds: null,
          baths: null,
          furnished: parsed.data.roommate.desiredFeatures.includes("furnished"),
          meta: JSON.stringify(parsed.data.roommate),
          authorId: user.id,
        },
      });

      return NextResponse.json({ listing }, { status: 201 });
    }

    const parsed = listingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 400 },
      );
    }

    const listing = await prisma.listing.create({
      data: {
        category: parsed.data.category,
        intent: parsed.data.intent,
        title: parsed.data.title.trim(),
        description: parsed.data.description.trim(),
        priceMonthly: parsed.data.priceMonthly ?? null,
        availableFrom: parseOptionalDate(parsed.data.availableFrom),
        availableTo: parseOptionalDate(parsed.data.availableTo),
        stateCode: parsed.data.stateCode.toUpperCase(),
        city: parsed.data.city.trim(),
        zip: parsed.data.zip?.trim() || null,
        beds: parsed.data.beds ?? null,
        baths: parsed.data.baths ?? null,
        furnished: parsed.data.furnished ?? false,
        authorId: user.id,
      },
    });

    return NextResponse.json({ listing }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to create listing" }, { status: 500 });
  }
}
