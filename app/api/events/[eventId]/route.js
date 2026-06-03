import { NextResponse } from "next/server";
import { withAuth, apiHandler } from "@/lib/apiMiddleware";
import { getEvent, updateEvent, deleteEvent } from "@/lib/firestoreUtils";

// GET event by ID
const getHandler = async (request, { params }) => {
  const { eventId } = params;
  
  if (!eventId) {
    throw Object.assign(
      new Error("Event ID is required"),
      { status: 400 }
    );
  }

  const event = await getEvent(eventId);
  return NextResponse.json({ success: true, event }, { status: 200 });
};

// PUT update event
const putHandler = async (request, { params }) => {
  const { eventId } = params;
  const userId = request.userId;
  
  if (!userId) {
    throw Object.assign(
      new Error("User not authenticated"),
      { status: 401 }
    );
  }

  if (!eventId) {
    throw Object.assign(
      new Error("Event ID is required"),
      { status: 400 }
    );
  }

  // Check if user is the organizer
  const event = await getEvent(eventId);
  if (event.organizerId !== userId) {
    throw Object.assign(
      new Error("Only the event organizer can update this event"),
      { status: 403 }
    );
  }

  const updateData = await request.json();
  await updateEvent(eventId, updateData);
  
  const updatedEvent = await getEvent(eventId);
  return NextResponse.json(
    { success: true, message: "Event updated", event: updatedEvent },
    { status: 200 }
  );
};

// DELETE event
const deleteHandler = async (request, { params }) => {
  const { eventId } = params;
  const userId = request.userId;
  
  if (!userId) {
    throw Object.assign(
      new Error("User not authenticated"),
      { status: 401 }
    );
  }

  if (!eventId) {
    throw Object.assign(
      new Error("Event ID is required"),
      { status: 400 }
    );
  }

  // Check if user is the organizer
  const event = await getEvent(eventId);
  if (event.organizerId !== userId) {
    throw Object.assign(
      new Error("Only the event organizer can delete this event"),
      { status: 403 }
    );
  }

  await deleteEvent(eventId);
  return NextResponse.json(
    { success: true, message: "Event deleted" },
    { status: 200 }
  );
};

export const GET = apiHandler(getHandler);
export const PUT = apiHandler(withAuth(putHandler));
export const DELETE = apiHandler(withAuth(deleteHandler));
