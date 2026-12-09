import type { NextRequest } from "next/server";
import { readTmdbPage, requestTmdb } from "@/server/tmdb";

export function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get("query")?.trim();
  const page = readTmdbPage(searchParams);

  if (!query || page === null) {
    return Response.json({ message: "검색어와 페이지 번호를 확인해 주세요." }, { status: 400 });
  }

  return requestTmdb("search/movie", { query, page: String(page), include_adult: "false" });
}
