import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

// ✅ GET
export async function GET() {
  const client = await clientPromise;
  const db = client.db("job-tracker");

  const jobs = await db.collection("jobs").find().toArray();

  // ✅ FIX: ONLY send clean data (no _id)
  const cleanJobs = jobs.map((job) => ({
    id: job._id.toString(),
    role: job.role,
    company: job.company,
    tags: job.tags || [],
    description: job.description || "",
    column: job.column,
  }));

  return NextResponse.json(cleanJobs);
}

// ✅ POST
export async function POST(req: Request) {
  const body = await req.json();

  const client = await clientPromise;
  const db = client.db("job-tracker");

  const result = await db.collection("jobs").insertOne({
    role: body.role,
    company: body.company,
    tags: body.tags || [],
    description: body.description || "",
    column: body.column,
    createdAt: new Date(),
  });

  return NextResponse.json({
    id: result.insertedId.toString(),
  });
}

// ✅ DELETE
export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json(
      { error: "Missing ID" },
      { status: 400 }
    );
  }

  const client = await clientPromise;
  const db = client.db("job-tracker");

  await db.collection("jobs").deleteOne({
    _id: new ObjectId(id),
  });

  return NextResponse.json({ success: true });
}

// ✅ PUT (drag update)
export async function PUT(req: Request) {
  const body = await req.json();

  if (!body.id) {
    return NextResponse.json(
      { error: "Missing ID" },
      { status: 400 }
    );
  }

  const client = await clientPromise;
  const db = client.db("job-tracker");

  await db.collection("jobs").updateOne(
    { _id: new ObjectId(body.id) },
    { $set: { column: body.column } }
  );

  return NextResponse.json({ success: true });
}