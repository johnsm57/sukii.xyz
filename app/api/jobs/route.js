import { NextResponse } from "next/server";
import { withAuth, apiHandler } from "@/lib/apiMiddleware";
import { adminDB } from "@/lib/firebaseAdmin";

// GET all jobs/careers
const getHandler = async (request) => {
  try {
    const limit = request.nextUrl.searchParams.get("limit") || 50;
    const snapshot = await adminDB
      .collection("jobs")
      .orderBy("createdAt", "desc")
      .limit(parseInt(limit))
      .get();

    const jobs = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
    return NextResponse.json({ success: true, jobs }, { status: 200 });
  } catch (error) {
    throw Object.assign(
      new Error(`Failed to fetch jobs: ${error.message}`),
      { status: 500 }
    );
  }
};

// POST create job (admin only)
const postHandler = async (request) => {
  const userId = request.userId;

  if (!userId) {
    throw Object.assign(
      new Error("User not authenticated"),
      { status: 401 }
    );
  }

  try {
    const jobData = await request.json();

    // Validate required fields
    if (!jobData.title || !jobData.description) {
      throw Object.assign(
        new Error("Title and description are required"),
        { status: 400 }
      );
    }

    const jobRef = adminDB.collection("jobs").doc();
    await jobRef.set({
      ...jobData,
      postedBy: userId,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Job posted successfully",
        jobId: jobRef.id,
      },
      { status: 201 }
    );
  } catch (error) {
    throw Object.assign(
      new Error(`Failed to create job: ${error.message}`),
      { status: 500 }
    );
  }
};

export const GET = apiHandler(getHandler);
export const POST = apiHandler(withAuth(postHandler));
