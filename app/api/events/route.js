import { NextResponse } from "next/server";
import { withAuth, apiHandler, withAdminAuth } from "@/lib/apiMiddleware";
import { createEvent, updateEvent, deleteEvent, getAllEvents } from "@/lib/firestoreUtils";

// GET all events
const getHandler = async (request) => {
  const limit = request.nextUrl.searchParams.get("limit") || 50;
  const events = await getAllEvents(parseInt(limit));
  return NextResponse.json({ success: true, events }, { status: 200 });
};

// POST create event (admin only)
const postHandler = async (request) => {
  const userId = request.userId;
  
  if (!userId) {
    throw Object.assign(
      new Error("User not authenticated"),
      { status: 401 }
    );
  }

  const { title, description, date, time, imgUrl, eventMedium, totalSlots } = await request.json();

  // Validate required fields
  if (!title || !description || !date || !time || !imgUrl || !eventMedium) {
    throw Object.assign(
      new Error("All required fields must be provided"),
      { status: 400 }
    );
  }

  const eventData = {
    title,
    description,
    date: new Date(date),
    time,
    imgUrl,
    eventMedium,
    totalSlots: totalSlots || 100,
    organizerId: userId,
  };

  const result = await createEvent(eventData);
  return NextResponse.json(
    { success: true, message: "Event created successfully", ...result },
    { status: 201 }
  );
};

export const GET = apiHandler(getHandler);
export const POST = apiHandler(withAuth(postHandler));
