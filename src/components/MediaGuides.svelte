<script>
  import { BookOpen, Film, ShieldCheck, Layers, Wrench, Headphones, CheckCircle2 } from 'lucide-svelte';

  const guides = [
    {
      tag: 'Video Codecs',
      title: 'Why H.264 MP4 + AAC Plays Everywhere (vs. AV1 & VP9)',
      body: 'Many social platforms deliver clips in AV1 or VP9 to save bandwidth, which often triggers "Missing codec" errors in Windows Media Player, QuickTime, Premiere Pro, and older iPhones. Standardizing archives to H.264 (yuv420p) with AAC audio ensures universal playback across editing timelines, mobile galleries, and smart TVs without installing third-party codec packs.',
      icon: Film
    },
    {
      tag: 'Creator Specs',
      title: 'Vertical Video Aspect Ratios: 9:16 Reels, TikTok & Spotlight',
      body: 'Short-form social platforms optimize for 1080×1920 (9:16) vertical frames at 30fps or 60fps. When backing up your published clips for cross-posting or portfolio reels, preserving original resolution avoids double-compression artifacts, macro-blocking, and blurry text overlays.',
      icon: Layers
    },
    {
      tag: 'Audio Bitrates',
      title: 'Choosing MP3 Bitrates: 128 kbps vs. 192 kbps vs. 320 kbps',
      body: 'Social platforms typically encode video audio tracks in AAC at 128–192 kbps. Extracting speech or podcast clips at 128–192 kbps MP3 keeps file sizes compact while preserving vocal clarity, whereas 320 kbps MP3 preserves maximum high-frequency detail for music stems and sound design.',
      icon: Headphones
    },
    {
      tag: 'Troubleshooting',
      title: 'Fixing Private Links, Expired CDN URLs & Playback Glitches',
      body: 'If a link fails to parse, verify that the post is set to Public (private, followers-only, or age-gated posts cannot be fetched without account authentication). Also copy the canonical share URL rather than a temporary browser redirect link, and use H.264 MP4 if a downloaded file plays audio without video.',
      icon: Wrench
    },
    {
      tag: 'Workflow',
      title: 'Organizing Personal Creator Backups & Portfolio Archives',
      body: 'Creators frequently lose access to older drafts or high-performing posts during account migrations or platform policy shifts. Maintaining a local folder structure organized by platform, date, and aspect ratio (9:16 vertical vs. 16:9 landscape) makes repurposing clips for showreels effortless.',
      icon: BookOpen
    },
    {
      tag: 'Compliance',
      title: 'Responsible Archiving & Fair-Use Guidelines',
      body: 'LinkSaves is built for creators backing up their own published social media, educators saving public-domain or Creative Commons clips for classroom reference, and teams archiving authorized brand assets. Always respect creator rights, attribution requirements, and platform terms.',
      icon: ShieldCheck
    }
  ];

  const platformSpecs = [
    { platform: 'Instagram Reels & Posts', ratio: '9:16 / 4:5 / 1:1', resolution: 'Up to 1080×1920 (1080p)', format: 'H.264 MP4 / MP3', notes: 'Public Reels, feed videos, and carousels' },
    { platform: 'TikTok', ratio: '9:16 Vertical', resolution: 'Up to 1080×1920 (HD)', format: 'Watermark-free MP4 / MP3', notes: 'Supports vm.tiktok.com and @user/video links' },
    { platform: 'Facebook', ratio: '16:9 / 9:16 / 1:1', resolution: '720p SD to 1080p HD', format: 'MP4 / MP3', notes: 'Public Watch videos, Reels, and page posts' },
    { platform: 'Pinterest', ratio: '9:16 / 2:3', resolution: 'Original Pin HD', format: 'MP4', notes: 'Public Video Pins and Idea Pins' },
    { platform: 'LinkedIn', ratio: '16:9 / 1:1 / 9:16', resolution: 'Up to 1080p HD', format: 'MP4 / MP3', notes: 'Public feed posts and company updates' },
    { platform: 'X (Twitter)', ratio: '16:9 / 9:16 / 1:1', resolution: 'Up to 1080p HD', format: 'MP4 / MP3', notes: 'Public post videos and embedded clips' },
    { platform: 'Snapchat', ratio: '9:16 Vertical', resolution: 'Up to 1080×1920', format: 'MP4 / MP3', notes: 'Public Spotlight clips and shared stories' }
  ];
</script>

<section id="guides" class="py-16 md:py-24 bg-slate-900/30 border-t border-slate-900">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center max-w-3xl mx-auto mb-12">
      <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-4">
        <BookOpen class="w-3.5 h-3.5" />
        <span>Creator Knowledge Base</span>
      </div>
      <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
        Social Media Format &amp; Archiving Guides
      </h2>
      <p class="mt-3 text-base text-slate-400">
        Practical technical guides on video codecs, aspect ratios, audio bitrates, and safe personal media backups.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each guides as guide}
        <article class="bg-slate-900/90 border border-slate-800/90 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-4">
              <span class="px-2.5 py-1 rounded-md bg-blue-500/10 border border-blue-500/20 text-[11px] font-bold text-blue-400 uppercase tracking-wider">
                {guide.tag}
              </span>
              <svelte:component this={guide.icon} class="w-5 h-5 text-slate-400" />
            </div>
            <h3 class="text-lg font-bold text-white leading-snug mb-3">
              {guide.title}
            </h3>
            <p class="text-sm text-slate-400 leading-relaxed">
              {guide.body}
            </p>
          </div>
        </article>
      {/each}
    </div>

    <!-- Platform Technical Specifications Reference -->
    <div class="mt-14 bg-slate-900/80 border border-slate-800/90 rounded-2xl p-6 sm:p-8">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <h3 class="text-xl font-bold text-white">Supported Platform Video &amp; Audio Specifications</h3>
          <p class="text-xs sm:text-sm text-slate-400 mt-1">
            Quick reference for aspect ratios, resolutions, and output containers across supported public platforms.
          </p>
        </div>
        <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
          <CheckCircle2 class="w-4 h-4" />
          <span>Universal H.264 + AAC Standard</span>
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr class="border-b border-slate-800 text-slate-300">
              <th class="py-3 pr-4 font-semibold">Platform</th>
              <th class="py-3 px-4 font-semibold">Aspect Ratio</th>
              <th class="py-3 px-4 font-semibold">Max Resolution</th>
              <th class="py-3 px-4 font-semibold">Output Format</th>
              <th class="py-3 pl-4 font-semibold">Supported Public Links</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800/70 text-slate-400">
            {#each platformSpecs as row}
              <tr class="hover:bg-slate-800/30 transition-colors">
                <td class="py-3 pr-4 font-semibold text-white whitespace-nowrap">{row.platform}</td>
                <td class="py-3 px-4 whitespace-nowrap">{row.ratio}</td>
                <td class="py-3 px-4 whitespace-nowrap">{row.resolution}</td>
                <td class="py-3 px-4 whitespace-nowrap text-blue-300">{row.format}</td>
                <td class="py-3 pl-4">{row.notes}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</section>