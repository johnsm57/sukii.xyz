import { NextResponse } from "next/server";
import { withAuth, apiHandler } from "@/lib/apiMiddleware";
import { getUserProfile, updateUserProfile } from "@/lib/firestoreUtils";

// GET user profile
const getHandler = async (request) => {
  const userId = request.userId;
  
  if (!userId) {
    throw Object.assign(
      new Error("User not authenticated"),
      { status: 401 }
    );
  }

  const user = await getUserProfile(userId);
  return NextResponse.json({ success: true, user }, { status: 200 });
};

// PUT update user profile
const putHandler = async (request) => {
  const userId = request.userId;
  
  if (!userId) {
    throw Object.assign(
      new Error("User not authenticated"),
      { status: 401 }
    );
  }

  const updateData = await request.json();
  
  // Prevent users from updating sensitive fields
  delete updateData.email;
  delete updateData.role;
  delete updateData.createdAt;

  await updateUserProfile(userId, updateData);
  const updatedUser = await getUserProfile(userId);

  return NextResponse.json(
    { success: true, message: "Profile updated", user: updatedUser },
    { status: 200 }
  );
};

export const GET = apiHandler(withAuth(getHandler));
export const PUT = apiHandler(withAuth(putHandler));
