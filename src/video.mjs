// Shared metadata for the same original video on the homepage and watch page.
// Publication date is the owner's estimate, not the rebuild date.
export const introVideo = {
  path: '/video',
  name: 'Meet Capital Generations in 60 seconds',
  description: 'An introduction to Capital Generations and its managed outsourced SDR teams, account executives, and full sales team support for growing B2B companies.',
  src: '/assets/video/capital-generations-intro-v1.mp4',
  poster: '/assets/video/capital-generations-intro-poster.webp',
  uploadDate: '2026-10-30',
  duration: 'PT58.944S',
  durationSeconds: 59,
  width: 1920,
  height: 1080,
};

export function videoSchema(site) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    '@id': `${site.url}${introVideo.path}#video`,
    name: introVideo.name,
    description: introVideo.description,
    thumbnailUrl: [`${site.url}${introVideo.poster}`],
    uploadDate: introVideo.uploadDate,
    duration: introVideo.duration,
    contentUrl: `${site.url}${introVideo.src}`,
    url: `${site.url}${introVideo.path}`,
    inLanguage: 'en',
    creator: { '@id': `${site.url}/#organization` },
    publisher: { '@id': `${site.url}/#organization` },
    mainEntityOfPage: { '@id': `${site.url}${introVideo.path}/#webpage` },
    isFamilyFriendly: true,
  };
}

export function introPlayer({ homepage = false } = {}) {
  return `<div class="intro-video${homepage ? ' intro-video--homepage' : ''}" data-intro-video>
    <div class="intro-video__stage">
      <video data-intro-player src="${introVideo.src}" poster="${introVideo.poster}" preload="none" playsinline controls width="${introVideo.width}" height="${introVideo.height}" aria-label="Capital Generations introduction">
        <p><a href="${introVideo.src}">Watch the Capital Generations introduction</a>.</p>
      </video>
      ${homepage ? `<button class="intro-video__preview" type="button" data-video-play aria-label="Play the Capital Generations introduction, 60 seconds" hidden>
        <span class="intro-video__play"><span aria-hidden="true">▶</span> Watch the video <small>1:00</small></span>
      </button>` : ''}
    </div>
    <p class="video-fallback">Having trouble playing? <a href="${introVideo.src}">Open the video directly</a>.</p>
    <p hidden data-video-error role="status">The video could not play here. Use the direct video link above.</p>
  </div>`;
}
