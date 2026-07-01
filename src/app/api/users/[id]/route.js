import { NextResponse } from "next/server";
import { user } from "@/app/utils/db";
export async function GET(request, { params }) {
  const { id } = await params;
  const data = user;
  console.log(id, data);
  const userData = data.filter((item) => item.id == id);
  return NextResponse.json(
    userData.length == 0
      ? { result: "no data found", success: false }
      : { result: userData[0], success: true },
    { status: 200 },
  );
}
export async function PUT(request, { params }) {
  let payload = await request.json();
  payload.id = await params.id;

  if (!payload.name || !payload.age || !payload.email) {
    return NextResponse.json(
      {
        result: "Request data is not valid",
        success: false,
      },
      { status: 400 },
    );
  }
  return NextResponse.json({ result: payload, success: true });
}
export async function DELETE(request, { params }) {
  const { id } = await params;

  if (id) {
    return NextResponse.json(
      {
        result: "User deleted",
        success: true,
      },
      { status: 200 },
    );
  }

  return NextResponse.json(
    {
      result: "User not deleted. There is some error.",
      success: false,
    },
    { status: 400 },
  );
}
