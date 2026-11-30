
import { useState } from "react";

const TrailerPlayer = ({ movieTitle }) => {
  const [videoId, setVideoId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function findTrailer() {
    try {
      setLoading(true);
      setError("");
      setVideoId("");

      const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

      const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(
        movieTitle + " official trailer"
      )}&type=video&videoEmbeddable=true&maxResults=1&safeSearch=strict&key=${API_KEY}`;

      const res = await fetch(url);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error?.message || "Trailer search failed");
      }

      if (data.items && data.items.length > 0) {
        setVideoId(data.items[0].id.videoId);
      } else {
        setError("Trailer not found");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="trailer-section">
      <button onClick={findTrailer}>
        Watch Trailer
      </button>

      {loading && <p>Finding trailer...</p>}
      {error && <p>{error}</p>}

      {videoId && (
        <iframe
          width="100%"
          height="250"
          src={`https://www.youtube-nocookie.com/embed/${videoId}`}
          title={`${movieTitle} Trailer`}
          allowFullScreen
        />
      )}
    </div>
  );
};

export default TrailerPlayer;
