import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
 

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const location = searchParams.get("location");
  const tags = searchParams.get("tags");
  const type = searchParams.get("type");
  const where: any = {};

  if (location) {
    where.location = {
      contains: location,
      mode: "insensitive",
    };
  }

  if (tags) {
    where.tags = {
      contains: tags,
      mode: "insensitive",
    };
  }

  if (type) {
    where.user = {
      type: type,
    };
  }

  try {
    const listing = await prisma.listings.findMany({ where });
    return NextResponse.json(listing, { status: 200 });

  } catch (err: any) {
    return NextResponse.json(err.message, { status: 501 });
  }
}

export async function POST(request: Request) {
  const date = new Date();
  try {
    const { name, description, location, tags, date: clientDate } = await request.json();

    if (!name || !description || !location) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const dummy = await prisma.user.upsert({
      where: { email: "guest@athensmeet.local" },
      create: { name: "Guest", email: "guest@athensmeet.local", password: "placeholder", type: "public" },
      update: {},
    });
    const listings = await prisma.listings.create({
      data: {
        name,
        date: clientDate ? new Date(clientDate) : date,
        user_id: dummy.id,
        description,
        location,
        tags: tags || undefined,
      },
    });

    return NextResponse.json(
      { message: "Listing created successfully", userId: listings.id },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Listings error:", error);
    return NextResponse.json(
      { error: "Internal server error" +error},
      { status: 500 }
    );
  }
}
