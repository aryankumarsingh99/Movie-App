// movies-app/src/app/api/movies/[id]/route.js
import { NextResponse } from 'next/server';

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

export async function GET(request, { params }) {
  try {
    const { id } = params;

    const [movieResponse, creditsResponse, videosResponse] = await Promise.all([
      fetch(`${TMDB_BASE_URL}/movie/${id}?api_key=${TMDB_API_KEY}`),
      fetch(`${TMDB_BASE_URL}/movie/${id}/credits?api_key=${TMDB_API_KEY}`),
      fetch(`${TMDB_BASE_URL}/movie/${id}/videos?api_key=${TMDB_API_KEY}`)
    ]);

    if (!movieResponse.ok) {
      throw new Error('Movie not found');
    }

    const [movie, credits, videos] = await Promise.all([
      movieResponse.json(),
      creditsResponse.json(),
      videosResponse.json()
    ]);

    return NextResponse.json({
      success: true,
      movie: {
        ...movie,
        cast: credits.cast,
        crew: credits.crew,
        trailers: videos.results
      }
    });

  } catch (error) {
    console.error('Movie details API error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch movie details' },
      { status: 500 }
    );
  }
}