import type { Song } from "../types";

interface SpotifyTrack {
  id: string;
  name: string;
  duration_ms: number;
  preview_url: string | null;
  artists: Array<{ name: string }>;
  album: { name: string; images: Array<{ url: string }> };
}

interface SpotifyResponse {
  tracks: { items: SpotifyTrack[] };
}

// ─── Get Spotify Access Token ───────────────────────────────────────────────
async function getSpotifyAccessToken(): Promise<string> {
  const clientId = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
  const clientSecret = import.meta.env.VITE_SPOTIFY_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("VITE_SPOTIFY_CLIENT_ID and VITE_SPOTIFY_CLIENT_SECRET not set in .env");
  }

  const credentials = btoa(`${clientId}:${clientSecret}`);

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Authorization": `Basic ${credentials}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });

  if (!response.ok) throw new Error(`Spotify auth failed: ${response.status}`);
  const data = await response.json();
  return data.access_token;
}

// ─── Fetch Tamil songs from Spotify ───────────────────────────────────────────
export async function loadTamilSongs(): Promise<Song[]> {
  const token = await getSpotifyAccessToken();

  const queries = [
    "AR Rahman Tamil",
    "Anirudh Ravichander",
    "Yuvan Shankar Raja",
    "Ilaiyaraaja Tamil",
  ];

  const allTracks: Song[] = [];

  for (const query of queries) {
    try {
      const response = await fetch(
        `https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&limit=4`,
        {
          headers: { "Authorization": `Bearer ${token}` },
        }
      );

      if (!response.ok) throw new Error(`Search failed: ${response.status}`);
      const data: SpotifyResponse = await response.json();

      for (const track of data.tracks.items) {
        if (track.preview_url) {
          allTracks.push({
            id: parseInt(track.id.slice(0, 10)),
            title: track.name,
            artist: track.artists.map((a) => a.name).join(", "),
            album: track.album.name,
            duration: Math.floor(track.duration_ms / 1000),
            cover: track.album.images[0]?.url || null,
            preview: track.preview_url,
            genre: "Tamil",
            color: "#1DB954",
            accent: "#1ed760",
          });
        }
      }
    } catch (err) {
      console.warn(`Failed to fetch songs for "${query}":`, err);
    }
  }

  if (allTracks.length === 0) {
    throw new Error("No Tamil songs found on Spotify");
  }

  return allTracks.slice(0, 16);
}
