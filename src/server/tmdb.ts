import "server-only";

type TmdbPath = "movie/popular" | "search/movie" | `movie/${number}`;

export function readTmdbPage(searchParams: URLSearchParams): number | null {
  const page = Number(searchParams.get("page") ?? "1");
  return Number.isSafeInteger(page) && page > 0 ? page : null;
}

export async function requestTmdb(
  path: TmdbPath,
  params: Record<string, string> = {},
) {
  const baseUrl = process.env.TMDB_API_BASE_URL ?? "https://api.themoviedb.org/3";
  const token = process.env.TMDB_ACCESS_TOKEN?.trim();

  if (!token) {
    return Response.json({ message: "영화 API 환경 변수를 확인해 주세요." }, { status: 503 });
  }

  try {
    const url = new URL(path, `${baseUrl.replace(/\/+$/, "")}/`);
    url.search = new URLSearchParams({ language: "ko-KR", ...params }).toString();

    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(8_000),
    });

    if (!response.ok) {
      const message = response.status === 404
        ? "영화를 찾을 수 없어요."
        : "영화 정보를 불러오지 못했어요.";
      return Response.json({ message }, { status: response.status });
    }

    return Response.json(await response.json());
  } catch {
    return Response.json({ message: "영화 API에 연결하지 못했어요." }, { status: 502 });
  }
}
