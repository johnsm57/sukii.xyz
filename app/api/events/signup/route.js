import { NextResponse } from "next/server";
import { withAuth, apiHandler } from "@/lib/apiMiddleware";
import { signupForEvent, getEventSignups, cancelEventSignup } from "@/lib/firestoreUtils";

// POST signup for event
const postHandler = async (request) => {
  const userId = request.userId;
  
  if (!userId) {
    throw Object.assign(
      new Error("User not authenticated"),
      { status: 401 }
    );
  }

  const { eventId, email } = await request.json();

  if (!eventId || !email) {
    throw Object.assign(
      new Error("Event ID and email are required"),
      { status: 400 }
    );
  }

  const result = await signupForEvent(eventId, userId, email);
  return NextResponse.json(
    { success: true, message: "Successfully signed up for event", ...result },
    { status: 201 }
  );
};

// GET event signups
const getHandler = async (request) => {
  const eventId = request.nextUrl.searchParams.get("eventId");

  if (!eventId) {
    throw Object.assign(
      new Error("Event ID is required"),
      { status: 400 }
    );
  }

  const signups = await getEventSignups(eventId);
  return NextResponse.json({ success: true, signups }, { status: 200 });
};

// DELETE cancel signup
const deleteHandler = async (request) => {
  const userId = request.userId;
  
  if (!userId) {
    throw Object.assign(
      new Error("User not authenticated"),
      { status: 401 }
    );
  }

  const { eventId } = await request.json();

  if (!eventId) {
    throw Object.assign(
      new Error("Event ID is required"),
      { status: 400 }
    );
  }

  const result = await cancelEventSignup(eventId, userId);
  return NextResponse.json(
    { success: true, message: "Signup canceled", ...result },
    { status: 200 }
  );
};

export const POST = apiHandler(withAuth(postHandler));
export const GET = apiHandler(getHandler);
export const DELETE = apiHandler(withAuth(deleteHandler));
