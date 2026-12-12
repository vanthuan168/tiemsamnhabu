import { ExternalLink, PlayCircle } from 'lucide-react';

interface ProductVideoProps {
  url: string;
  title: string;
}

type ParsedVideo =
  | { type: 'youtube'; embedUrl: string; isShort: boolean }
  | { type: 'tiktok'; embedUrl: string }
  | { type: 'facebook'; embedUrl: string }
  | { type: 'direct'; src: string }
  | { type: 'link'; href: string };

function parseVideoUrl(rawUrl: string): ParsedVideo {
  const trimmed = rawUrl.trim();

  // YouTube & YouTube Shorts
  const ytShortMatch = trimmed.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/);
  if (ytShortMatch) {
    return {
      type: 'youtube',
      embedUrl: `https://www.youtube.com/embed/${ytShortMatch[1]}`,
      isShort: true,
    };
  }

  const ytMatch = trimmed.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]+)/,
  );
  if (ytMatch) {
    return {
      type: 'youtube',
      embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}`,
      isShort: false,
    };
  }

  // TikTok
  const ttMatch = trimmed.match(/tiktok\.com\/.*\/video\/(\d+)/);
  if (ttMatch) {
    return {
      type: 'tiktok',
      embedUrl: `https://www.tiktok.com/embed/v2/${ttMatch[1]}`,
    };
  }

  // Facebook Video / Reels
  if (trimmed.includes('facebook.com') || trimmed.includes('fb.watch')) {
    return {
      type: 'facebook',
      embedUrl: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(trimmed)}&show_text=false`,
    };
  }

  // Direct MP4 / WebM
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed)) {
    return { type: 'direct', src: trimmed };
  }

  return { type: 'link', href: trimmed };
}

export function ProductVideo({ url, title }: ProductVideoProps) {
  if (!url.trim()) return null;
  const parsed = parseVideoUrl(url);

  return (
    <div className="mt-10 rounded-3xl border border-cream-200 bg-white p-6 shadow-xs sm:p-8">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2
          className="flex items-center gap-2 text-lg font-bold text-earth-800"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <PlayCircle className="h-5 w-5 text-herbal-600" />
          Video giới thiệu {title}
        </h2>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-herbal-700 hover:underline"
        >
          Mở link gốc
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {parsed.type === 'youtube' && (
        <div
          className={
            parsed.isShort
              ? 'mx-auto aspect-[9/16] max-w-xs overflow-hidden rounded-2xl bg-black'
              : 'aspect-video w-full overflow-hidden rounded-2xl bg-black'
          }
        >
          <iframe
            src={parsed.embedUrl}
            title={`Video ${title}`}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}

      {parsed.type === 'tiktok' && (
        <div className="mx-auto aspect-[9/16] max-w-xs overflow-hidden rounded-2xl bg-black">
          <iframe
            src={parsed.embedUrl}
            title={`Video TikTok ${title}`}
            className="h-full w-full"
            allowFullScreen
          />
        </div>
      )}

      {parsed.type === 'facebook' && (
        <div className="mx-auto aspect-video max-w-2xl overflow-hidden rounded-2xl bg-black">
          <iframe
            src={parsed.embedUrl}
            title={`Video Facebook ${title}`}
            className="h-full w-full"
            allowFullScreen
          />
        </div>
      )}

      {parsed.type === 'direct' && (
        <video
          src={parsed.src}
          controls
          playsInline
          className="max-h-[480px] w-full rounded-2xl bg-black"
        />
      )}

      {parsed.type === 'link' && (
        <a
          href={parsed.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-cream-200 px-6 text-sm font-semibold text-earth-800 hover:bg-cream-300"
        >
          <PlayCircle className="h-4 w-4" />
          Xem video sản phẩm
        </a>
      )}
    </div>
  );
}
