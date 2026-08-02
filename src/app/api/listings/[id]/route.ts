import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { listingSchema, messageSchema } from "@/lib/validations";
import { roommateListingSchema } from "@/lib/roommate-validations";
import { parseOptionalDate } from "@/lib/listings";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const user = await getCurrentUser();
  const { id } = await context.params;

  const listing = await prisma.listing.findUnique({
    where: { id },
    include: {
      author: {
        select: { id: true, displayName: true, createdAt: true },
      },
    },
  });

  if (!listing) {
    return NextResponse.json({ error: "Listing not found" }, { status: 404 });
  }

  const isOwner = user?.id === listing.authorId;
  if (listing.status !== "ACTIVE" && !isOwner) {
    return NextResponse.json({ error: "Listing not found" }, { status: 404 });
  }

  return NextResponse.json({ listing });
}

export async function POST(request: Request, context: RouteContext) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  const { id } = await context.params;

  const listing = await prisma.listing.findUnique({ where: { id } });
  if (!listing || listing.status !== "ACTIVE") {
    return NextResponse.json({ error: "Listing not found" }, { status: 404 });
  }

  if (listing.authorId === user.id) {
    return NextResponse.json(
      { error: "You cannot message yourself" },
      { status: 400 },
    );
  }

  try {
    const body = await request.json();
    const parsed = messageSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 400 },
      );
    }

    const [participantAId, participantBId] =
      user.id < listing.authorId
        ? [user.id, listing.authorId]
        : [listing.authorId, user.id];

    const conversation = await prisma.conversation.upsert({
      where: {
        listingId_participantAId_participantBId: {
          listingId: listing.id,
          participantAId,
          participantBId,
        },
      },
      create: {
        listingId: listing.id,
        participantAId,
        participantBId,
        messages: {
          create: {
            senderId: user.id,
            body: parsed.data.body.trim(),
          },
        },
      },
      update: {
        messages: {
          create: {
            senderId: user.id,
            body: parsed.data.body.trim(),
          },
        },
      },
    });

    return NextResponse.json({ conversationId: conversation.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to send message" }, { status: 500 });
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  const { id } = await context.params;
  const listing = await prisma.listing.findUnique({ where: { id } });

  if (!listing || listing.authorId !== user.id) {
    return NextResponse.json({ error: "Listing not found" }, { status: 404 });
  }

  try {
    const body = await request.json();

    if (body?.action === "hide") {
      const updated = await prisma.listing.update({
        where: { id },
        data: { status: "HIDDEN" },
      });
      return NextResponse.json({ listing: updated });
    }

    if (body?.action === "unhide") {
      const updated = await prisma.listing.update({
        where: { id },
        data: { status: "ACTIVE" },
      });
      return NextResponse.json({ listing: updated });
    }

    if (body?.category === "ROOMMATE" || listing.category === "ROOMMATE") {
      const parsed = roommateListingSchema.safeParse({
        ...body,
        category: "ROOMMATE",
      });

      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.flatten().fieldErrors },
          { status: 400 },
        );
      }

      const rentMin = parsed.data.roommate.rentRangeMin ?? null;
      const rentMax = parsed.data.roommate.rentRangeMax ?? null;

      const updated = await prisma.listing.update({
        where: { id },
        data: {
          intent: parsed.data.intent,
          title: parsed.data.title.trim(),
          description: parsed.data.description.trim(),
          priceMonthly: rentMin ?? rentMax,
          availableFrom: parseOptionalDate(parsed.data.availableFrom),
          availableTo: null,
          stateCode: parsed.data.stateCode.toUpperCase(),
          city: parsed.data.city.trim(),
          zip: parsed.data.zip?.trim() || null,
          furnished: parsed.data.roommate.desiredFeatures.includes("furnished"),
          meta: JSON.stringify(parsed.data.roommate),
        },
      });

      return NextResponse.json({ listing: updated });
    }

    const parsed = listingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 400 },
      );
    }

    if (parsed.data.category !== listing.category) {
      return NextResponse.json(
        { error: { category: ["Category cannot be changed"] } },
        { status: 400 },
      );
    }

    const updated = await prisma.listing.update({
      where: { id },
      data: {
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
      },
    });

    return NextResponse.json({ listing: updated });
  } catch {
    return NextResponse.json({ error: "Unable to update listing" }, { status: 500 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  const { id } = await context.params;
  const listing = await prisma.listing.findUnique({ where: { id } });

  if (!listing || listing.authorId !== user.id) {
    return NextResponse.json({ error: "Listing not found" }, { status: 404 });
  }

  await prisma.listing.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
