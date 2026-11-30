"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Click-to-load YouTube facades. Nothing is requested from YouTube until the
 * play button is pressed; posters are brand gradient cards, never hot-linked
 * thumbnails. Educational videos only, see lib/videos.ts.
 */

const ALLOW =
  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";

const embedUrl = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;

export type FacadeVideo = { id: string; title: string; topic: string };

/** The actual embed, mounted only after a click. Focus moves into the player. */
function Player({
  video,
  className,
  style,
}: {
  video: FacadeVideo;
  className?: string;
  style?: React.CSSProperties;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    iframeRef.current?.focus();
  }, []);
  return (
    <div className={`yt-wrap${className ? ` ${className}` : ""}`} style={style}>
      <iframe
        ref={iframeRef}
        src={embedUrl(video.id)}
        title={video.title}
        allow={ALLOW}
        allowFullScreen
      />
    </div>
  );
}

/** Wide "Dr. Saloni explains" block used inside treatment and article bodies. */
export function VideoFacade({
  video,
  eyebrow = "Dr. Saloni explains",
  text = "A short educational video from the clinic's YouTube channel. It loads only when you press play.",
}: {
  video: FacadeVideo;
  eyebrow?: string;
  text?: React.ReactNode;
}) {
  const [play, setPlay] = useState(false);
  return (
    <div className="tp-video rv">
      <div className="tp-video-txt">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="tp-h2">{video.title}</h2>
        <p>
          {text}
        </p>
      </div>
      {play ? (
        <Player video={video} className="yt-tp" />
      ) : (
        <button
          className="tp-play"
          type="button"
          aria-label={`Play video: ${video.title}`}
          onClick={() => setPlay(true)}
        >
          <span className="tp-pbtn">
            <svg viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <span className="tp-plabel">Play video</span>
        </button>
      )}
    </div>
  );
}

/** Brand-gradient poster card used on the About and Skin library pages (.vc). */
export function VideoCard({
  video,
  variant = "vc1",
  style,
}: {
  video: FacadeVideo;
  variant?: "vc1" | "vc2" | "vc3";
  style?: React.CSSProperties;
}) {
  const [play, setPlay] = useState(false);
  if (play) {
    return <Player video={video} className="yt-vc rv" style={style} />;
  }
  return (
    <button
      className={`vc ${variant} rv`}
      type="button"
      style={style}
      onClick={() => setPlay(true)}
      aria-label={`Play video: ${video.title}`}
    >
      <span className="vc-p">
        <svg viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
      <span className="vc-b">
        <span className="vc-t">
          <small>{video.topic}</small>
          {video.title}
        </span>
        <span className="vc-note">Loads from YouTube only when you press play.</span>
      </span>
    </button>
  );
}
