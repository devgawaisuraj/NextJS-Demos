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
export async function PUT(request, content) {
  let payload = await request.json();
  payload.id = await content.params.id;

  console.log(payload);

  return NextResponse.json({ result: "true", data: payload });
}
