import { NextResponse } from "next/server";
import { apiHandler } from "@/lib/apiMiddleware";
import { adminDB } from "@/lib/firebaseAdmin";

// GET all courses
const getHandler = async (request) => {
  try {
    const category = request.nextUrl.searchParams.get("category");
    const limit = request.nextUrl.searchParams.get("limit") || 50;

    let query = adminDB.collection("courses").orderBy("createdAt", "desc");

    if (category) {
      query = query.where("category", "==", category);
    }

    const snapshot = await query.limit(parseInt(limit)).get();
    const courses = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));

    return NextResponse.json({ success: true, courses }, { status: 200 });
  } catch (error) {
    throw Object.assign(
      new Error(`Failed to fetch courses: ${error.message}`),
      { status: 500 }
    );
  }
};

export const GET = apiHandler(getHandler);
