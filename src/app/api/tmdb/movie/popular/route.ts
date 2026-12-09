import type { NextRequest } from "next/server";
import { readTmdbPage, requestTmdb } from "@/server/tmdb";

export function GET(request: NextRequest) {
  const page = readTmdbPage(request.nextUrl.searchParams);
  if (page === null) {
    return Response.json({ message: "올바른 페이지 번호를 입력해 주세요." }, { status: 400 });
  }

  return requestTmdb("movie/popular", { page: String(page) });
}
