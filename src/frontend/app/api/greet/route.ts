import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const name = request.nextUrl.searchParams.get("name");
  const query = name ? `?name=${encodeURIComponent(name)}` : "";
  //response
  const response = await fetch(`${process.env.BACKEND_URL}/greet${query}`);

  if (!response.ok) {
    return Response.json(
      { message: "Something went wrong." },
      { status: response.status },
    );
  }

  const data = await response.json();
  return Response.json(data);
}
