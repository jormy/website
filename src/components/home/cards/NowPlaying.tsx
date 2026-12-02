"use client";

import clsx from "clsx";
import { useEffect, useState } from "react";
import { FaSpotify } from "react-icons/fa";
import GradientCard from "../../gradientCard/GradientCard";
import { extractColor, darkenColor } from "@/utils/albumColor";

type Track = {
  title: string;
  artist: string;
  album: string;
  albumCover: string;
  isPlaying?: boolean;
  songUrl?: string;
  playedAt?: string;
};

export default function NowPlaying() {
  const [spotifyData, setSpotifyData] = useState<Track | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLastPlayed, setIsLastPlayed] = useState(false);
  const [albumColor, setAlbumColor] = useState<string | null>(null);

  const fetchSpotifyData = async () => {
    try {
      let response = await fetch("/api/spotify/now-playing", {
        cache: "no-store",
      });
      if (!response.ok) throw new Error("Failed to fetch Spotify data");

      let data = await response.json();

      if (!data.isPlaying) {
        if (!isLastPlayed) setIsLastPlayed(true);

        response = await fetch("/api/spotify/last-played", {
          cache: "no-store",
        });
        if (!response.ok) throw new Error("Failed to fetch last played track");

        data = await response.json();
      } else {
        if (isLastPlayed) setIsLastPlayed(false);
      }

      const trackData: Track = {
        title: data.title,
        artist: data.artist,
        album: data.album,
        albumCover: data.albumCover,
        isPlaying: data.isPlaying,
        songUrl: data.songUrl,
        playedAt: data.playedAt,
      };

      setSpotifyData(trackData);
      setLoading(false);
    } catch (err) {
      setError("Error fetching Spotify data");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSpotifyData();
    const interval = setInterval(fetchSpotifyData, 10000);

    return () => clearInterval(interval);
  }, [isLastPlayed]);

  useEffect(() => {
    if (!spotifyData?.albumCover) {
      setAlbumColor(null);
      return;
    }

    extractColor(spotifyData.albumCover)
      .then(setAlbumColor)
      .catch((error) => {
        console.error("Album colour extraction failed:", error);
        setAlbumColor(null);
      });
  }, [spotifyData?.albumCover]);

  const cardColor = albumColor ? darkenColor(albumColor, 0.25) : "#0a0a0a";

  return (
    <GradientCard
      contentClassName="flex w-full flex-1 flex-col transition-colors duration-300 hover:bg-[var(--album-color)]"
      style={
        {
          "--album-color": `color-mix(in srgb, ${cardColor} 75%, transparent)`,
        } as React.CSSProperties
      }
    >
      <h2 className="text-black-100 mb-4 flex items-center gap-2 text-base">
        <FaSpotify />
        Spotify
        <span className="text-black-300">
          - {isLastPlayed ? "Last Played" : "Currently Playing"}
        </span>
      </h2>
      <div className="mb-3 ml-3 flex flex-1 items-center">
        {spotifyData ? (
          <div className="flex items-center">
            <div className="vinyl relative">
              <div
                className={clsx([
                  isLastPlayed ? `animate-none` : `animate-spin-slow`,
                  `border-black-900/50 relative z-10 flex size-24 shrink-0 items-center justify-center rounded-full border-2 bg-[radial-gradient(circle,#000_48%,#2e2e2e_50%,#000_52%)]`,
                ])}
              >
                <img
                  src={spotifyData.albumCover}
                  alt={`${spotifyData.album} album art`}
                  className="border-black-900/50 size-12 rounded-full border"
                />
              </div>
            </div>
            <div className="ml-3">
              <h3 className="text-black-200 text-lg font-semibold">
                <a className="line-clamp-1" href={spotifyData.songUrl || "#"}>
                  {spotifyData.title}
                </a>
              </h3>
              <p>{spotifyData.artist}</p>
              <p className="line-clamp-1 text-sm text-gray-500">
                {spotifyData.album}
              </p>
            </div>
          </div>
        ) : loading ? (
          <div>Loading...</div>
        ) : (
          <div>{error}</div>
        )}
      </div>
    </GradientCard>
  );
}
