import React from 'react';
import { mizanVideo } from '@/data/mizan';

export function DemoPlayer() {
  const videoRef = React.useRef<HTMLVideoElement>(null);

  return (
    <figure className="mzn-player">
      <video
        ref={videoRef}
        className="mzn-player-video"
        controls
        playsInline
        preload="none"
        poster={mizanVideo.poster}
        width={1920}
        height={1080}
        aria-label={mizanVideo.title}
      >
        <source src={mizanVideo.src} type="video/mp4" />
        Your browser cannot play this MP4. Open the
        <a href={mizanVideo.src}> MIZAN demo video</a> directly.
      </video>
      <figcaption>
        {mizanVideo.title}. {mizanVideo.durationLabel}. Synthetic Northstar Commerce data. Audio does
        not start until you press play.
      </figcaption>
    </figure>
  );
}
