import { NextResponse } from "next/server";
import { withAuth, apiHandler } from "@/lib/apiMiddleware";
import { adminStorage, adminDB } from "@/lib/firebaseAdmin";

const postHandler = async (request) => {
  const userId = request.userId;

  if (!userId) {
    throw Object.assign(
      new Error("User not authenticated"),
      { status: 401 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("image");
    const folder = formData.get("folder") || "uploads";

    if (!file) {
      throw Object.assign(
        new Error("No image file provided"),
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Upload to Firebase Storage
    const bucket = adminStorage.bucket();
    const timestamp = Date.now();
    const fileName = `${folder}/${userId}/${timestamp}-${file.name}`;
    const fileRef = bucket.file(fileName);

    await fileRef.save(buffer, {
      metadata: {
        contentType: file.type,
      },
    });

    // Make file public
    await fileRef.makePublic();

    const publicUrl = `https://storage.googleapis.com/${bucket.name}/${fileName}`;

    // Save file metadata to Firestore
    await adminDB.collection("uploads").doc().set({
      userId,
      fileName,
      originalName: file.name,
      size: file.size,
      mimeType: file.type,
      url: publicUrl,
      folder,
      createdAt: new Date(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Image uploaded successfully",
        url: publicUrl,
        fileName,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Upload error:", error);
    throw Object.assign(
      new Error(`Upload failed: ${error.message}`),
      { status: 500 }
    );
  }
};

export const POST = apiHandler(withAuth(postHandler));
