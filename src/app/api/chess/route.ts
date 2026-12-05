import { NextResponse } from "next/server";

export const revalidate = 300; // Cache for 5 minutes

const UPSTREAM_TIMEOUT_MS = 5000;

type ChessStatsResponse = {
  chess_rapid?: {
    last?: { rating?: number };
    best?: { rating?: number };
  };
};

type PuzzleStatsResponse = {
  statsInfo?: {
    stats?: {
      passed_count?: number;
      attempt_count?: number;
      rating?: number;
      highest_rating?: number;
    };
  };
  rank?: number;
  percentile?: number;
  playersCount?: number;
};

// Fetch JSON from an upstream API. Returns null on timeout, network error,
// non-2xx status or invalid JSON, so one failing source never discards the other.
async function fetchJson<T>(url: string, headers: HeadersInit): Promise<T | null> {
  try {
    const res = await fetch(url, {
      headers,
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
    return res.ok ? ((await res.json()) as T) : null;
  } catch (error) {
    console.error(`Chess.com request failed (${url}):`, error);
    return null;
  }
}

export async function GET() {
  try {
    const headers = {
      "User-Agent": "portfolio-site (sardarumairnawazkhan@gmail.com)",
    };

    // 1. Public profile stats (rapid, blitz, bullet, etc.)
    // 2. Puzzle rank & solved count from Chess.com callback API
    const [statsData, puzzleData] = await Promise.all([
      fetchJson<ChessStatsResponse>("https://api.chess.com/pub/player/umair-nawaz/stats", headers),
      fetchJson<PuzzleStatsResponse>(
        "https://www.chess.com/callback/stats/tactics2/new/puzzles/umair-nawaz",
        { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" }
      ),
    ]);

    const rapidRating =
      statsData?.chess_rapid?.last?.rating ?? 1363;
    const rapidPeak =
      statsData?.chess_rapid?.best?.rating ?? 1431;

    const puzzlesSolved =
      puzzleData?.statsInfo?.stats?.passed_count ?? 4592;
    const puzzlesAttempted =
      puzzleData?.statsInfo?.stats?.attempt_count ?? 5897;
    const puzzleRating =
      puzzleData?.statsInfo?.stats?.rating ?? 3581;
    const puzzlePeak =
      puzzleData?.statsInfo?.stats?.highest_rating ?? 3599;
    const globalRank =
      puzzleData?.rank ? `#${puzzleData.rank.toLocaleString()}` : "#6,418";
    const percentile =
      puzzleData?.percentile ?? 99.9;
    const totalPlayers =
      puzzleData?.playersCount
        ? `${(puzzleData.playersCount / 1_000_000).toFixed(1)}M+`
        : "62.9M+";

    return NextResponse.json({
      success: true,
      username: "umair-nawaz",
      rapidRating,
      rapidPeak,
      puzzlesSolved,
      puzzlesAttempted,
      puzzleRating,
      puzzlePeak,
      globalRank,
      percentile,
      totalPlayers,
      profileUrl: "https://www.chess.com/member/umair-nawaz",
      lastUpdated: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Failed to fetch Chess.com stats:", error);
    // Fallback verified data so site never breaks
    return NextResponse.json({
      success: true,
      username: "umair-nawaz",
      rapidRating: 1363,
      rapidPeak: 1431,
      puzzlesSolved: 4592,
      puzzlesAttempted: 5897,
      puzzleRating: 3581,
      puzzlePeak: 3599,
      globalRank: "#6,418",
      percentile: 99.9,
      totalPlayers: "62.9M+",
      profileUrl: "https://www.chess.com/member/umair-nawaz",
      lastUpdated: new Date().toISOString(),
    });
  }
}
