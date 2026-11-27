import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  inject
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';
import { I18nService } from '../../../core/i18n/i18n.service';

export type VideoSourceType = 'youtube' | 'drive' | 'vimeo' | 'direct' | 'hosted' | 'unknown';

export interface VideoItem {
  rawUrl: string;
  youtubeId: string | null;
  thumbnailUrl: string | null;
  label: string;
  type: VideoSourceType;
  embedUrl?: string | null;
}

export type ParsedVideoSpec = Pick<VideoItem, 'youtubeId' | 'thumbnailUrl' | 'type' | 'embedUrl'>;

interface VideoProviderStrategy {
  tryParse(url: URL, normalizedHost: string): ParsedVideoSpec | null;
}

const YOUTUBE_HOSTS = new Set(['youtube.com', 'm.youtube.com', 'youtube-nocookie.com', 'youtu.be']);
const YOUTUBE_ID_PATTERN = /^[\w-]{11}$/;
const DIRECT_VIDEO_EXTENSION_PATTERN = /\.(mp4|webm|ogg|mov|m4v)$/i;

const youTubeProviderStrategy: VideoProviderStrategy = {
  tryParse(url: URL, host: string): ParsedVideoSpec | null {
    if (!YOUTUBE_HOSTS.has(host)) return null;

    let id: string | null = null;
    if (host === 'youtu.be') {
      id = url.pathname.split('/').filter(Boolean)[0] ?? null;
    } else if (url.pathname === '/watch') {
      id = url.searchParams.get('v');
    } else if (/^\/(embed|v|shorts|live)\//.test(url.pathname)) {
      id = url.pathname.split('/')[2] ?? null;
    }

    if (!id || !YOUTUBE_ID_PATTERN.test(id)) return null;

    const origin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost';
    const embedUrl =
      `https://www.youtube-nocookie.com/embed/${id}` +
      `?autoplay=1&rel=0&controls=1&showinfo=0` +
      `&iv_load_policy=3&disablekb=0&fs=1&playsinline=1&color=white` +
      `&enablejsapi=0&origin=${encodeURIComponent(origin)}`;

    return {
      youtubeId: id,
      thumbnailUrl: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
      type: 'youtube',
      embedUrl
    };
  }
};

const googleDriveProviderStrategy: VideoProviderStrategy = {
  tryParse(url: URL, host: string): ParsedVideoSpec | null {
    if (host !== 'drive.google.com') return null;
    const id = url.pathname.match(/^\/file\/d\/([\w-]+)(?:\/|$)/)?.[1];
    if (!id) return null;
    return {
      youtubeId: null,
      thumbnailUrl: null,
      type: 'drive',
      embedUrl: `https://drive.google.com/file/d/${id}/preview?usp=sharing`
    };
  }
};

const vimeoProviderStrategy: VideoProviderStrategy = {
  tryParse(url: URL, host: string): ParsedVideoSpec | null {
    if (host !== 'vimeo.com' && host !== 'player.vimeo.com') return null;
    const id = url.pathname.match(/^\/(?:video\/)?(\d+)(?:\/|$)/)?.[1];
    if (!id) return null;
    return {
      youtubeId: null,
      thumbnailUrl: null,
      type: 'vimeo',
      embedUrl: `https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0&color=C9974A`
    };
  }
};

const directMediaProviderStrategy: VideoProviderStrategy = {
  tryParse(url: URL): ParsedVideoSpec | null {
    if (!DIRECT_VIDEO_EXTENSION_PATTERN.test(url.pathname)) return null;
    return {
      youtubeId: null,
      thumbnailUrl: null,
      type: 'direct',
      embedUrl: null
    };
  }
};

const VIDEO_PROVIDER_STRATEGIES: readonly VideoProviderStrategy[] = [
  youTubeProviderStrategy,
  googleDriveProviderStrategy,
  vimeoProviderStrategy,
  directMediaProviderStrategy
];

/**
 * Evaluates a candidate video URL against the Chain of Responsibility of trusted video providers.
 */
export function parseSupportedVideoUrl(input: string): ParsedVideoSpec | null {
  if (input.startsWith('platform-video:') && input.length > 'platform-video:'.length) {
    return { youtubeId: null, thumbnailUrl: null, type: 'hosted', embedUrl: null };
  }

  let url: URL;
  try {
    url = new URL(input);
  } catch {
    return null;
  }

  if (url.protocol !== 'https:') return null;
  const normalizedHost = url.hostname.toLowerCase().replace(/^www\./, '');

  for (const strategy of VIDEO_PROVIDER_STRATEGIES) {
    const match = strategy.tryParse(url, normalizedHost);
    if (match) return match;
  }

  return null;
}

@Component({
  selector: 'app-video-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './video-modal.component.html',
  styleUrls: ['./video-modal.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class VideoModalComponent implements OnChanges {
  @Input() isOpen = false;
  @Input() videoUrl = '';
  @Input() videoUrls: string[] = [];
  @Input() playerName = '';
  @Output() close = new EventEmitter<void>();

  public safeEmbedUrl: SafeResourceUrl | null = null;
  public isDirectVideo = false;
  public selectedIndex = 0;
  public currentRawUrl = '';
  public videoItems: VideoItem[] = [];
  public showPoster = true;
  public currentThumbnail: string | null = null;

  public get activeVideoList(): string[] {
    return this.videoItems.map((item) => item.rawUrl);
  }

  private readonly sanitizer = inject(DomSanitizer);
  private readonly http = inject(HttpClient);
  private readonly cdr = inject(ChangeDetectorRef);
  public readonly i18n = inject(I18nService);

  public onPosterThumbError(event: Event): void {
    const img = event.target as HTMLImageElement | null;
    if (img) img.src = '';
  }

  public onPlaylistThumbError(event: Event): void {
    const img = event.target as HTMLImageElement | null;
    img?.parentElement?.classList.add('no-thumb');
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isOpen'] && this.isOpen) {
      this.showPoster = true;
    }
    this.buildVideoItems();
    if (this.videoItems.length > 0) {
      this.selectVideo(0);
    } else {
      this.resetPlaybackState();
    }
  }

  public selectVideo(index: number): void {
    this.selectedIndex = index;
    this.showPoster = true;
    this.isDirectVideo = false;
    this.safeEmbedUrl = null;

    const item = this.videoItems[index];
    if (!item) return;

    this.currentRawUrl = item.rawUrl;
    this.currentThumbnail = item.thumbnailUrl;

    if (item.type === 'hosted') {
      this.resolveHostedVideoStream(item, index);
    } else {
      this.applyParsedPlaybackMode(item);
    }
  }

  public playVideo(): void {
    this.showPoster = false;
  }

  public closeModal(): void {
    this.showPoster = true;
    this.close.emit();
  }

  @HostListener('document:keydown.escape')
  public handleEscape(): void {
    if (this.isOpen) this.closeModal();
  }

  private resetPlaybackState(): void {
    this.currentRawUrl = '';
    this.safeEmbedUrl = null;
    this.isDirectVideo = false;
    this.currentThumbnail = null;
  }

  private resolveHostedVideoStream(item: VideoItem, index: number): void {
    const key = item.rawUrl.substring('platform-video:'.length);
    this.http.get<{ success: boolean; data: string }>('/api/v1/players/videos', { params: { key } }).subscribe({
      next: (res) => {
        if (this.selectedIndex === index && res.success) {
          this.currentRawUrl = res.data;
          this.isDirectVideo = true;
          this.cdr.markForCheck();
        }
      },
      error: () => {
        if (this.selectedIndex === index) {
          this.currentRawUrl = '';
          this.cdr.markForCheck();
        }
      }
    });
  }

  private applyParsedPlaybackMode(item: VideoItem): void {
    if (item.type === 'direct') {
      this.isDirectVideo = true;
      return;
    }
    if (item.embedUrl) {
      this.safeEmbedUrl = this.sanitizer.bypassSecurityTrustResourceUrl(item.embedUrl);
    }
  }

  private buildVideoItems(): void {
    const rawList: string[] = [];
    if (this.videoUrls && this.videoUrls.length > 0) {
      rawList.push(...this.videoUrls);
    }
    if (rawList.length === 0 && this.videoUrl?.trim()) {
      rawList.push(this.videoUrl.trim());
    }

    const items: VideoItem[] = [];
    const seen = new Set<string>();
    let counter = 1;

    for (const raw of rawList) {
      const trimmed = raw?.trim();
      if (!trimmed || seen.has(trimmed)) continue;
      seen.add(trimmed);
      items.push(this.toVideoItem(trimmed, counter++));
    }

    this.videoItems = items;
  }

  private toVideoItem(url: string, idx: number): VideoItem {
    const parsed = parseSupportedVideoUrl(url);
    const clipPrefix = this.i18n.isRtl() ? 'مقطع' : 'Clip';
    return {
      rawUrl: url,
      youtubeId: parsed?.youtubeId ?? null,
      thumbnailUrl: parsed?.thumbnailUrl ?? null,
      label: `${clipPrefix} ${idx}`,
      type: parsed?.type ?? 'unknown',
      embedUrl: parsed?.embedUrl ?? null
    };
  }
}
