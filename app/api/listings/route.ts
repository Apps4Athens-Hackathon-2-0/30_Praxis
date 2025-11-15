import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getToken } from "next-auth/jwt";
import { now } from "next-auth/client/_utils";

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
  const date = new Date(now());
  try {
    const { name, description, location, user_id } = await request.json();

    if (!name || !description || !location || !user_id) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: user_id },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User does not exist" },
        { status: 400 }
      );
    }
    const listings = await prisma.listings.create({
      data: {
        name,
        date,
        user_id: user_id,
        description,
        location,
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
