/* ============================================================================
   VZONED Studio — Google Sheets Bridge + Zero-Dependency PDF 1.4 Engine
   Includes Official VZONED Branded Invoice/Quotation Format & Packages Rate Card
============================================================================ */
(function (global) {
  'use strict';

  const DEFAULT_VIDEO_PIPELINES = {
    reels: {
      label: 'High-Retention Instagram Reel',
      timelineDays: '3–4 Working Days',
      stages: [
        { step: '01', title: 'Hook & Storyboard Architecture', duration: 'Day 1', detail: '3-second scroll-stop hook script, pacing rhythm beat-map, and reference framing.' },
        { step: '02', title: 'Assembly Cut & Speed Ramping', duration: 'Day 2', detail: 'Smooth fast-to-slow speed ramps, J/L audio bridges, and clean rhythmic transitions.' },
        { step: '03', title: 'Motion Graphics & Captions', duration: 'Day 2–3', detail: 'Kinetic typography, After Effects callouts, and brand-synced lower thirds.' },
        { step: '04', title: 'Color Grade & Studio SFX Mix', duration: 'Day 3', detail: 'Skin-tone balanced LUT grade, whooshes/risers, and loudness-normalized mix.' },
        { step: '05', title: 'QA Review & 9:16 4K Export', duration: 'Day 3–4', detail: '1 revision round included; final H.264/HEVC master ready for Reels & Shorts.' }
      ]
    },
    cgi: {
      label: '3D & CGI Product Commercial',
      timelineDays: '7–12 Working Days',
      stages: [
        { step: '01', title: 'Concept, Moodboard & Shotlist', duration: 'Day 1–2', detail: 'Camera choreography, lighting bible, surface shaders, and product CAD/reference prep.' },
        { step: '02', title: '3D Modeling, Lookdev & Physics', duration: 'Day 3–6', detail: 'Blender 3D / Rigid-body / Fluid & Cloth simulations, PBR lighting & keyframing.' },
        { step: '03', title: 'Multi-Pass Render & ACES Comp', duration: 'Day 7–9', detail: 'Cryptomatte passes, depth-of-field bokeh, optical flares, and live-plate tracking.' },
        { step: '04', title: 'Color Grading & Sound Design', duration: 'Day 10–11', detail: 'Cinematic grade, bespoke foley/bass impacts, and brand sting animation.' },
        { step: '05', title: 'Multi-Aspect Delivery', duration: 'Day 12', detail: 'Delivered in 16:9 Cinema Master + 9:16 vertical cut + clean stinger variants.' }
      ]
    },
    ai: {
      label: 'AI Hybrid Brand Film (Google Flow + Edit)',
      timelineDays: '4–6 Working Days',
      stages: [
        { step: '01', title: 'Prompt Engineering & Keyframes', duration: 'Day 1', detail: 'Brand-consistent hero keyframes generated via 2026 visual prompting architecture.' },
        { step: '02', title: 'Image-to-Video & Motion Synthesis', duration: 'Day 2–3', detail: 'Google Flow / Runway motion plates upscaled and flow-stabilized at high frame rate.' },
        { step: '03', title: 'Live-Action / Voiceover Integration', duration: 'Day 4', detail: 'Seamless editorial storytelling, lip-sync/VO alignment, and pacing tightening.' },
        { step: '04', title: 'Compositing, Grain & Color Match', duration: 'Day 5', detail: '35mm film halation, optical edge unification, and spatial audio mastering.' },
        { step: '05', title: 'Final Campaign Kit Delivery', duration: 'Day 6', detail: 'Ready-to-run ad variants with tailored hook variations for performance testing.' }
      ]
    },
    film: {
      label: 'Long-Form Brand Film / Podcast Multi-Cam',
      timelineDays: '5–8 Working Days',
      stages: [
        { step: '01', title: 'Ingest, Sync & Story Assembly', duration: 'Day 1–2', detail: 'Multi-cam timecode sync, music bed licensing, and narrative selects.' },
        { step: '02', title: 'Fine Cut & B-Roll Layering', duration: 'Day 3–4', detail: 'Emotional pacing arc, archival/overlay cutaways, and title cards.' },
        { step: '03', title: 'DaVinci Resolve Color Grade', duration: 'Day 5', detail: 'Rec.709 color balance, shot matching across cameras, and filmic contrast.' },
        { step: '04', title: 'Dialogue Clean-Up & Mastering', duration: 'Day 6', detail: 'De-reverb, EQ compression, and broadcast/social LUFS loudness compliance.' },
        { step: '05', title: 'Master Export & Cutdowns', duration: 'Day 7–8', detail: 'Full 16:9 YouTube master plus highlight 9:16 teaser clips.' }
      ]
    },
    design: {
      label: 'Posters, Brandings & Key Visuals',
      timelineDays: '3–5 Working Days',
      stages: [
        { step: '01', title: 'Creative Brief & Visual Audit', duration: 'Day 1', detail: 'Typography hierarchy, palette direction, and reference silhouette exploration.' },
        { step: '02', title: 'Hero 4:5 Key Art Composition', duration: 'Day 2', detail: 'Photomanipulation, subject lighting integration, and layered Photoshop artwork.' },
        { step: '03', title: 'Typography, Badges & Print Prep', duration: 'Day 3', detail: 'Hierarchy lock, vector logos, bleed margins, and CMYK/RGB profile tuning.' },
        { step: '04', title: 'Format Adaptation Matrix', duration: 'Day 4', detail: 'Re-framing across 4:5 feed, 9:16 stories, invitations, banners, and press files.' },
        { step: '05', title: 'Source & Print Handoff', duration: 'Day 5', detail: 'Final PNG/WEBP social masters + high-res CMYK press PDF deliverables.' }
      ]
    }
  };

  /* -------------------------------------------------------------------------
     Official VZONED PACKAGES Rate Card + Initial Client Quote Presets
     (Direct from Vaibhav Patil Official PACKAGES & Quote Formats)
  ------------------------------------------------------------------------- */
  const STUDIO_PRESET_PACKAGES = [
    // VIDEO EDIT — Reels (60 Sec)
    { serviceCode: 'VZ-REEL-T1', group: 'Video Edit · Reels (60s)', title: 'Reels (60s) · Simple Cuts + Transitions', subNote: '+₹100/- added on videos over 60 Seconds', sacCode: '998386', rateInr: 1000, rateUsd: 18, preset: 'reels' },
    { serviceCode: 'VZ-REEL-T2', group: 'Video Edit · Reels (60s)', title: 'Reels (60s) · Simple Cuts + Subtitles', subNote: '+₹100/- added on videos over 60 Seconds', sacCode: '998386', rateInr: 1500, rateUsd: 25, preset: 'reels' },
    { serviceCode: 'VZ-REEL-T3', group: 'Video Edit · Reels (60s)', title: 'Reels (60s) · Effects + Motion Graphics', subNote: '+₹100/- added on videos over 60 Seconds', sacCode: '998386', rateInr: 2500, rateUsd: 40, preset: 'reels' },
    { serviceCode: 'VZ-REEL-60P', group: 'Video Edit · Reels (60s)', title: 'Over 60 Seconds Reel Add-on', subNote: 'Duration surcharge per reel', sacCode: '998386', rateInr: 100, rateUsd: 2, preset: 'reels' },

    // VIDEO EDIT — Long Form Content (4 min+)
    { serviceCode: 'VZ-LF-T1', group: 'Video Edit · Long Form (4 min+)', title: 'Long Form (4 min+) · Simple Cuts + Transitions (/min)', subNote: 'Additional revisions after 3 revisions: ₹100/- each', sacCode: '998386', rateInr: 1200, rateUsd: 20, preset: 'film' },
    { serviceCode: 'VZ-LF-T2', group: 'Video Edit · Long Form (4 min+)', title: 'Long Form (4 min+) · Simple Cuts + Subtitles + AI Content (/min)', subNote: 'Additional revisions after 3 revisions: ₹100/- each', sacCode: '998386', rateInr: 2000, rateUsd: 32, preset: 'film' },
    { serviceCode: 'VZ-LF-T3', group: 'Video Edit · Long Form (4 min+)', title: 'Long Form (4 min+) · Effects + Motion Graphics (/min)', subNote: 'Additional revisions after 3 revisions: ₹100/- each', sacCode: '998386', rateInr: 4000, rateUsd: 60, preset: 'cgi' },
    { serviceCode: 'VZ-LF-REV', group: 'Video Edit · Long Form (4 min+)', title: 'Long Form Extra Revision (Post-3 Revisions)', subNote: 'Per revision round', sacCode: '998386', rateInr: 100, rateUsd: 2, preset: 'film' },

    // VIDEO EDIT — Podcasts (45 min)
    { serviceCode: 'VZ-POD-T1', group: 'Video Edit · Podcasts (45 min)', title: 'Podcast (45 min) · Basic Intro', subNote: '45-min full podcast assembly + intro', sacCode: '998386', rateInr: 6000, rateUsd: 90, preset: 'film' },
    { serviceCode: 'VZ-POD-T2', group: 'Video Edit · Podcasts (45 min)', title: 'Podcast (45 min) · Subtitles + Motion Graphic Intro', subNote: 'Dynamic captions + custom MG opener', sacCode: '998386', rateInr: 8000, rateUsd: 120, preset: 'film' },
    { serviceCode: 'VZ-POD-T3', group: 'Video Edit · Podcasts (45 min)', title: 'Podcast (45 min) · Intro + 4 Reels + Thumbnail', subNote: 'Complete episode + 4 cutdown reels + cover art', sacCode: '998386', rateInr: 10000, rateUsd: 150, preset: 'film' },
    { serviceCode: 'VZ-POD-THM', group: 'Video Edit · Podcasts (45 min)', title: 'Podcast Standalone Thumbnail', subNote: 'Individually designed YouTube/Podcast thumbnail', sacCode: '998313', rateInr: 600, rateUsd: 10, preset: 'design' },

    // POSTERS AND GRAPHICS — Instagram Posts
    { serviceCode: 'VZ-IG-2R', group: 'Posters & Graphics · Instagram Posts', title: 'Instagram Post · 2 Revisions', subNote: 'Single feed/story static design', sacCode: '998313', rateInr: 1200, rateUsd: 20, preset: 'design' },
    { serviceCode: 'VZ-IG-4R', group: 'Posters & Graphics · Instagram Posts', title: 'Instagram Post · 4 Revisions', subNote: 'Detailed composited social creative', sacCode: '998313', rateInr: 2000, rateUsd: 32, preset: 'design' },
    { serviceCode: 'VZ-IG-CAR', group: 'Posters & Graphics · Instagram Posts', title: 'Instagram 4-Slide Carousel + 5 Revisions', subNote: '₹500/- for each extra slide', sacCode: '998313', rateInr: 3000, rateUsd: 48, preset: 'design' },
    { serviceCode: 'VZ-IG-SLD', group: 'Posters & Graphics · Instagram Posts', title: 'Extra Carousel Slide Add-on', subNote: 'Per additional slide beyond 4 slides', sacCode: '998313', rateInr: 500, rateUsd: 8, preset: 'design' },

    // POSTERS AND GRAPHICS — Invitation and Flyers
    { serviceCode: 'VZ-INV-2R', group: 'Posters & Graphics · Invitations & Flyers', title: 'Invitation / Flyer · 2 Revisions', subNote: 'Print or digital vertical layout', sacCode: '998313', rateInr: 1000, rateUsd: 16, preset: 'design' },
    { serviceCode: 'VZ-INV-4R', group: 'Posters & Graphics · Invitations & Flyers', title: 'Invitation / Flyer · Different Sizes + 4 Revisions', subNote: 'Adapted across print & social dimensions', sacCode: '998313', rateInr: 1500, rateUsd: 24, preset: 'design' },
    { serviceCode: 'VZ-INV-VID', group: 'Posters & Graphics · Invitations & Flyers', title: 'Invitation Video (30–45 Seconds)', subNote: 'Animated motion invitation 30–45 sec duration', sacCode: '998386', rateInr: 2500, rateUsd: 40, preset: 'reels' },

    // POSTERS AND GRAPHICS — Brandings
    { serviceCode: 'VZ-BRD-LOG', group: 'Posters & Graphics · Brandings', title: 'Branding · Logo Design', subNote: 'Primary wordmark / symbol exploration & vector delivery', sacCode: '998313', rateInr: 5000, rateUsd: 75, preset: 'design' },
    { serviceCode: 'VZ-BRD-SYS', group: 'Posters & Graphics · Brandings', title: 'Branding · Logo Design + Brand Designs', subNote: 'Complete visual identity, palette, & starter templates', sacCode: '998313', rateInr: 8000, rateUsd: 120, preset: 'design' },
    { serviceCode: 'VZ-BRD-ANI', group: 'Posters & Graphics · Brandings', title: 'Branding · Logo Design + Animation (10 Sec)', subNote: 'Identity design + 10-second bespoke logo intro animation', sacCode: '998386', rateInr: 12000, rateUsd: 180, preset: 'cgi' },

    // AI CONTENT
    { serviceCode: 'VZ-AI-POST', group: 'AI Content', title: 'AI Instagram Post (2 Revisions)', subNote: '₹200/- each additional revision', sacCode: '998313', rateInr: 700, rateUsd: 12, preset: 'ai' },
    { serviceCode: 'VZ-AI-REEL', group: 'AI Content', title: 'AI Reel · Storytelling (2 Revisions)', subNote: '₹200/- each additional revision', sacCode: '998386', rateInr: 1500, rateUsd: 25, preset: 'ai' },
    { serviceCode: 'VZ-AI-MG', group: 'AI Content', title: 'AI Video with Motion Graphics (Max 2 min, 2 Rev)', subNote: '₹200/- each revision · ₹500/- over 2 min', sacCode: '998386', rateInr: 2500, rateUsd: 40, preset: 'ai' },
    { serviceCode: 'VZ-AI-REV', group: 'AI Content', title: 'AI Content Extra Revision', subNote: 'Per revision round', sacCode: '998386', rateInr: 200, rateUsd: 4, preset: 'ai' },
    { serviceCode: 'VZ-AI-2MP', group: 'AI Content', title: 'AI Video Over 2 Min Add-on', subNote: 'Duration surcharge beyond 2 min', sacCode: '998386', rateInr: 500, rateUsd: 8, preset: 'ai' },

    // INITIAL QUOTES, EVENTS & MONTHLY RETAINER BUNDLES
    { serviceCode: 'VZ-RET-MON', group: 'Events & Monthly Retainers', title: 'Promotional Reels (Monthly Retainer Unit)', subNote: 'High-volume campaign reel rate', sacCode: '998386', rateInr: 1000, rateUsd: 18, preset: 'reels' },
    { serviceCode: 'VZ-RET-GFX', group: 'Events & Monthly Retainers', title: 'Brand Graphics (Monthly Retainer Unit)', subNote: 'Feed / story graphic unit rate', sacCode: '998313', rateInr: 500, rateUsd: 8, preset: 'design' },
    { serviceCode: 'VZ-EVT-AFT', group: 'Events & Monthly Retainers', title: 'After Movie Edit', subNote: 'Event highlights montage', sacCode: '998386', rateInr: 1000, rateUsd: 18, preset: 'reels' },
    { serviceCode: 'VZ-EVT-GLM', group: 'Events & Monthly Retainers', title: 'Event Glimpse / Event Reel', subNote: 'Fast turnaround event recap reel', sacCode: '998386', rateInr: 600, rateUsd: 10, preset: 'reels' },
    { serviceCode: 'VZ-EVT-PST', group: 'Events & Monthly Retainers', title: 'Post Event Reel', subNote: 'Post-event highlight cut', sacCode: '998386', rateInr: 700, rateUsd: 12, preset: 'reels' },
    { serviceCode: 'VZ-EVT-CAM', group: 'Events & Monthly Retainers', title: 'Camera Shoot (On-Site Coverage)', subNote: 'Mirrorless camera coverage', sacCode: '998386', rateInr: 2500, rateUsd: 40, preset: 'film' },
    { serviceCode: 'VZ-EVT-PHN', group: 'Events & Monthly Retainers', title: 'Phone Shoot (Quick Coverage)', subNote: 'Mobile vertical coverage', sacCode: '998386', rateInr: 1200, rateUsd: 20, preset: 'reels' },
    { serviceCode: 'VZ-LTR-DES', group: 'Events & Monthly Retainers', title: 'Lettermark Design', subNote: 'Monogram / event logo mark', sacCode: '998313', rateInr: 1000, rateUsd: 16, preset: 'design' },
    { serviceCode: 'VZ-LTR-ANI', group: 'Events & Monthly Retainers', title: 'Lettermark Animation', subNote: 'Motion monogram animation', sacCode: '998386', rateInr: 1500, rateUsd: 24, preset: 'cgi' }
  ];

  const QUOTE_TEMPLATES = [
    {
      id: 'retainer-monthly',
      label: 'Monthly Brand Retainer (8 Reels + 15 Graphics · ₹15,500)',
      clientName: 'MURPHISM',
      clientBrand: 'Murphism Creative Academy · Indore',
      deliverablesSummary: '8 Promotional Reels\n15 Graphics\nPostings',
      advanceNote: '60% Advance payment required.',
      discountType: 'flat',
      discountValue: 0,
      discountLabel: 'Discount',
      includeRetainers: true,
      retainerPlans: [
        { title: 'Monthly', lines: ['8 Promotional Reels', '15 Graphics', 'Postings'], priceText: '₹ 15500/Month' },
        { title: '6 Months', lines: ['8 Promotional Reels/Month', '15 Graphics/Month', 'Postings'], priceText: '₹ 85000/-' },
        { title: 'Yearly', lines: ['8 Promotional Reels/Month', '15 Graphics/Month', 'Postings'], priceText: '₹ 150000/-' }
      ],
      pipelinePreset: 'reels',
      lineItems: [
        { desc: 'Promotional Reels', subNote: '', sac: '998386', qty: 8, rate: 1000 },
        { desc: 'Graphics', subNote: '', sac: '998313', qty: 15, rate: 500 },
        { desc: 'Postings', subNote: 'Scheduled social publishing support', sac: '998386', qty: 0, rate: 0 }
      ]
    },
    {
      id: 'event-camera-pack',
      label: 'Event Shoot (Camera + Post Event Reel + After Movie · ₹4,000)',
      clientName: 'Tullika Event Indore',
      clientBrand: 'Tullika Event Indore',
      deliverablesSummary: 'Camera Shoot\n1 Post Event Reel\n1 After Movie',
      advanceNote: '40% Advance payment required.',
      discountType: 'flat',
      discountValue: 200,
      discountLabel: 'Discount',
      includeRetainers: false,
      pipelinePreset: 'reels',
      lineItems: [
        { desc: 'Camera Shoot', subNote: 'On-site Reels Coverage', sac: '998386', qty: 0, rate: 2500 },
        { desc: 'Post Event Reel', subNote: '', sac: '998386', qty: 1, rate: 700 },
        { desc: 'After Movie', subNote: '', sac: '998386', qty: 1, rate: 1000 }
      ]
    },
    {
      id: 'event-highlight-pack',
      label: 'Event Highlight Pack (After Movie + Glimpse + 3 Reels · ₹3,200)',
      clientName: 'Harshit Kashyap',
      clientBrand: 'Live Event Production',
      deliverablesSummary: '1 After Movie\n1 Event Glimpse\n3 Reels Production',
      advanceNote: '40% Advance payment required.',
      discountType: 'flat',
      discountValue: 200,
      discountLabel: 'Bulk Discount',
      includeRetainers: false,
      pipelinePreset: 'reels',
      lineItems: [
        { desc: 'After Movie', subNote: '', sac: '998386', qty: 1, rate: 1000 },
        { desc: 'Event Glimpse Reel', subNote: '', sac: '998386', qty: 1, rate: 600 },
        { desc: 'Event Reel', subNote: '', sac: '998386', qty: 3, rate: 600 }
      ]
    },
    {
      id: 'reels-bulk-10',
      label: '10 Reels Growth Pack (Subtitles + Basic MG · ₹6,000)',
      clientName: 'Anshika Jain',
      clientBrand: 'Creator Channel Growth',
      deliverablesSummary: '10 Reels',
      advanceNote: '60% Advance payment required.',
      discountType: 'flat',
      discountValue: 1000,
      discountLabel: 'Discount',
      includeRetainers: false,
      pipelinePreset: 'reels',
      lineItems: [
        { desc: 'Reels', subNote: 'Subtitlings+Basic motion graphics with B-Rolls and A-Rolls (60 Sec Max)', sac: '998386', qty: 10, rate: 700 }
      ]
    },
    {
      id: 'ai-storytelling-pack',
      label: 'AI Content Package (2 AI Storytelling Reels + 4 AI Posts · ₹5,800)',
      clientName: 'Home Wash',
      clientBrand: 'D2C AI Ad Campaign',
      deliverablesSummary: '2 AI Storytelling Reels\n4 AI Instagram Posts',
      advanceNote: '60% Advance payment required.',
      discountType: 'flat',
      discountValue: 0,
      discountLabel: 'Discount',
      includeRetainers: false,
      pipelinePreset: 'ai',
      lineItems: [
        { desc: 'AI Reel (Storytelling)', subNote: '2 Revisions included · ₹200/- per extra revision', sac: '998386', qty: 2, rate: 1500 },
        { desc: 'AI Instagram Posts', subNote: '2 Revisions included · ₹200/- per extra revision', sac: '998313', qty: 4, rate: 700 }
      ]
    },
    {
      id: 'podcast-branding-pro',
      label: 'Podcast & Branding Launch Kit (Podcast Full + Brand + Logo Anim)',
      clientName: 'ScaleUp.Co',
      clientBrand: 'ScaleUp.Co Studio Partner · Indore',
      deliverablesSummary: '1 Podcast (45 min) + 4 Reels + Thumbnail\nLogo Design + 10s Animation',
      advanceNote: '60% Advance payment required.',
      discountType: 'flat',
      discountValue: 0,
      discountLabel: 'Discount',
      includeRetainers: false,
      pipelinePreset: 'film',
      lineItems: [
        { desc: 'PODCAST (45 min) — Intro + 4 Reels + Thumbnail', subNote: 'Standalone thumbnails ₹600/-', sac: '998386', qty: 1, rate: 10000 },
        { desc: 'Brandings — Logo Design + Animation', subNote: 'Logo Animation 10 Sec Video', sac: '998386', qty: 1, rate: 12000 }
      ]
    }
  ];

  const PORTFOLIO_CLIENTS = [
    { name: 'Himanshu & Priya Wedding Invitation', email: '', phone: '7999033794', brand: 'Himanshu & Priya' },
    { name: 'Samxink Tattoo Studio', email: '', phone: '6262828242', brand: 'Samxink Tattoo Studio · Mahalaxmi Nagar, Indore' },
    { name: 'Nature Art Studio (Nail Art)', email: '', phone: '', brand: 'Nature Art Studio · Nail Art' },
    { name: 'Murphism', email: 'hello@murphism.com', phone: '+91-9575091584', brand: 'MURPHISM · Indore' },
    { name: 'Airbnb', email: '', phone: '', brand: 'Airbnb Campaign Proposal' },
    { name: 'ScaleUp.Co', email: 'growth@scaleup.co', phone: '', brand: 'ScaleUp.Co Studio Partner · Indore' },
    { name: 'SamXInk Studio', email: '', phone: '6262828242', brand: 'SamXInk Tattoos · Mahalaxmi Nagar, Indore' },
    { name: 'Samsung Experience Store', email: '', phone: '', brand: 'Samsung Experience Store · Scheme 140, Indore' },
    { name: 'Retro Events', email: '', phone: '9111500023', brand: 'Retro Carnival & Hospitality Events' },
    { name: 'Estairra AI', email: '', phone: '', brand: 'Estairra AI Construction SaaS' },
    { name: 'Tullika Event Indore', email: '', phone: '', brand: 'Tullika Event Indore' },
    { name: 'Harshit Kashyap', email: '', phone: '', brand: 'Harshit Kashyap Events' },
    { name: 'Anshika Jain', email: '', phone: '', brand: 'Anshika Jain Creator Brand' },
    { name: 'Pratiksha Jain', email: '', phone: '', brand: 'Pratiksha Jain Studio' },
    { name: 'Home Wash', email: '', phone: '', brand: 'Home Wash Brand' },
    { name: 'Zuper TV / Zuper', email: '', phone: '', brand: 'Zuper Entertainment' },
    { name: 'Sahab Ji', email: '', phone: '', brand: 'Sahab Ji Hospitality · Indore' },
    { name: 'Felina', email: '', phone: '', brand: 'Felina Lifestyle' },
    { name: 'Vilayti Baisa', email: '', phone: '', brand: 'Vilayti Baisa Apparel' }
  ];

  /* -------------------------------------------------------------------------
     Logo Image Preloader for Branded PDFs
  ------------------------------------------------------------------------- */
  let cachedLogoImg = null;
  let cachedDarkLogoImg = null;
  let logoLoadPromise = null;

  function loadImgSafe(src) {
    return new Promise((resolve) => {
      try {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
      } catch (_) {
        resolve(null);
      }
    });
  }

  function ensureBrandLogoLoaded() {
    if (cachedLogoImg && cachedLogoImg.complete && cachedLogoImg.naturalWidth > 0 && cachedDarkLogoImg) {
      return Promise.resolve(cachedLogoImg);
    }
    if (!logoLoadPromise) {
      logoLoadPromise = Promise.all([
        loadImgSafe('assets/logos/vzoned-primary.webp'),
        loadImgSafe('assets/logos/vzoned-mark-alt.webp')
      ]).then(([lightImg, darkImg]) => {
        cachedLogoImg = lightImg;
        cachedDarkLogoImg = darkImg;
        return lightImg;
      });
    }
    return logoLoadPromise;
  }

  if (typeof global.Image === 'function') {
    ensureBrandLogoLoaded();
  }

  /* -------------------------------------------------------------------------
     Formatting & Calculation Helpers
  ------------------------------------------------------------------------- */
  function formatNumClean(n, currency) {
    const val = Number(n) || 0;
    const isWhole = Math.abs(val - Math.round(val)) < 0.005;
    if (currency === 'USD') {
      return val.toLocaleString('en-US', {
        minimumFractionDigits: isWhole ? 0 : 2,
        maximumFractionDigits: 2
      });
    }
    return val.toLocaleString('en-IN', {
      minimumFractionDigits: isWhole ? 0 : 2,
      maximumFractionDigits: 2
    });
  }

  function formatMoney(amount, currency) {
    const n = Number(amount) || 0;
    if (currency === 'USD') return '$' + formatNumClean(n, 'USD');
    return '₹ ' + formatNumClean(n, 'INR') + '/-';
  }

  function formatMoneyPdfSafe(amount, currency) {
    const n = Number(amount) || 0;
    if (currency === 'USD') return '$' + formatNumClean(n, 'USD');
    return '₹ ' + formatNumClean(n, 'INR') + '/-';
  }

  function computeDocTotals(doc) {
    const items = Array.isArray(doc.lineItems) ? doc.lineItems : [];
    const sub = items.reduce((sum, it) => {
      const q = Number(it.qty);
      const r = Number(it.rate) || 0;
      const lineAmt = (q > 0 ? q : (r > 0 && it.qty !== undefined && Number(it.qty) === 0 ? 1 : 0)) * r;
      return sum + lineAmt;
    }, 0);

    const discMode = doc.discountType || 'pct';
    let disc = 0;
    if (discMode === 'flat') {
      disc = Math.max(0, Number(doc.discountFlat) || 0);
      doc.discountPct = sub > 0 ? Math.round((disc / sub) * 10000) / 100 : 0;
    } else {
      disc = sub * ((Number(doc.discountPct) || 0) / 100);
      doc.discountFlat = Math.round(disc * 100) / 100;
    }
    disc = Math.min(sub, disc);
    const taxable = Math.max(0, sub - disc);
    const tax = taxable * ((Number(doc.taxRate) || 0) / 100);
    const total = taxable + tax;
    doc.subtotal = Math.round(sub * 100) / 100;
    doc.discountAmount = Math.round(disc * 100) / 100;
    doc.taxAmount = Math.round(tax * 100) / 100;
    doc.totalAmount = Math.round(total * 100) / 100;
    return doc;
  }

  function lineAmountForItem(it) {
    const q = Number(it.qty);
    const r = Number(it.rate) || 0;
    if (q > 0) return q * r;
    if (r > 0 && Number(it.qty) === 0) return r;
    return 0;
  }

  function buildDeliverablesSummaryLines(doc) {
    if (doc.deliverablesSummary && String(doc.deliverablesSummary).trim()) {
      return String(doc.deliverablesSummary).split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    }
    return (doc.lineItems || []).map((it) => {
      const q = Number(it.qty) || 0;
      const d = String(it.desc || '').trim();
      if (!d) return '';
      return q > 0 ? (q + ' ' + d) : d;
    }).filter(Boolean);
  }

  /* -------------------------------------------------------------------------
     Google Apps Script Bridge (No Preflight CORS — text/plain POST + GET)
  ------------------------------------------------------------------------- */
  const VZSheetsBridge = {
    async requestGet(webAppUrl, params) {
      if (!webAppUrl) throw new Error('Google Apps Script Web App URL is not configured.');
      const url = new URL(webAppUrl.trim());
      Object.entries(params || {}).forEach(([k, v]) => {
        if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
      });
      const res = await fetch(url.toString(), { method: 'GET', redirect: 'follow' });
      if (!res.ok) throw new Error('Sheet request failed (HTTP ' + res.status + ')');
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || 'Google Sheet rejected request');
      return data;
    },

    async requestPost(webAppUrl, payload) {
      if (!webAppUrl) throw new Error('Google Apps Script Web App URL is not configured.');
      const res = await fetch(webAppUrl.trim(), {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Sheet write failed (HTTP ' + res.status + ')');
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || 'Google Sheet update failed');
      return data;
    },

    authenticate(webAppUrl, { pin, token, trustDevice, deviceLabel }) {
      return this.requestPost(webAppUrl, {
        action: 'auth',
        pin: pin || '',
        token: token || '',
        trustDevice: Boolean(trustDevice),
        deviceLabel: deviceLabel || navigator.userAgent.slice(0, 60)
      });
    },

    loadAll(webAppUrl, auth) {
      return this.requestGet(webAppUrl, { pin: auth.pin || '', token: auth.token || '' });
    },

    upsertInvoice(webAppUrl, auth, record) {
      return this.requestPost(webAppUrl, { action: 'upsertInvoice', pin: auth.pin || '', token: auth.token || '', record });
    },

    markInvoiceStatus(webAppUrl, auth, docId, status, paidAmount) {
      return this.requestPost(webAppUrl, { action: 'markInvoiceStatus', pin: auth.pin || '', token: auth.token || '', docId, status, paidAmount });
    },

    deleteInvoice(webAppUrl, auth, docId) {
      return this.requestPost(webAppUrl, { action: 'deleteInvoice', pin: auth.pin || '', token: auth.token || '', docId });
    },

    upsertProject(webAppUrl, auth, record) {
      return this.requestPost(webAppUrl, { action: 'upsertProject', pin: auth.pin || '', token: auth.token || '', record });
    },

    deleteProject(webAppUrl, auth, projectId) {
      return this.requestPost(webAppUrl, { action: 'deleteProject', pin: auth.pin || '', token: auth.token || '', projectId });
    }
  };

  /* -------------------------------------------------------------------------
     Canvas2D Drawing Primitives
  ------------------------------------------------------------------------- */
  function wrapTextLines(ctx, text, maxWidth) {
    const words = String(text || '').split(/\s+/);
    const lines = [];
    let current = '';
    words.forEach((w) => {
      const test = current ? current + ' ' + w : w;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = w;
      } else {
        current = test;
      }
    });
    if (current) lines.push(current);
    return lines.length ? lines : [''];
  }

  function roundedRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function topRoundedRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.arcTo(x + w, y, x + w, y + rad, rad);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.lineTo(x, y + rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawVzonedLogoOrFallback(ctx, x, y, maxH) {
    if (cachedLogoImg && cachedLogoImg.complete && cachedLogoImg.naturalWidth > 0) {
      const aspect = cachedLogoImg.naturalWidth / cachedLogoImg.naturalHeight;
      const drawH = maxH;
      const drawW = drawH * aspect;
      ctx.drawImage(cachedLogoImg, x, y, drawW, drawH);
      return drawW;
    }
    // Crisp vector fallback matching Vzned Turning Visions mark
    ctx.save();
    ctx.strokeStyle = '#8d3aeb';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(x + 12, y + 18);
    ctx.lineTo(x + 76, y + 18);
    ctx.lineTo(x + 44, y + 76);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = '#3b3740';
    ctx.font = '700 34px Inter, sans-serif';
    ctx.fillText('ned', x + 78, y + 66);
    ctx.font = '500 13px Inter, sans-serif';
    ctx.fillText('Turning Visions', x + 80, y + 88);
    ctx.restore();
    return 188;
  }

  function drawVzonedBrandHeader(ctx, W, doc, cfg, showMeta) {
    const logoW = drawVzonedLogoOrFallback(ctx, 84, 50, 104);
    const divX = 84 + logoW + 24;
    ctx.fillStyle = '#4f4c52';
    ctx.fillRect(divX, 46, 3, 114);

    ctx.fillStyle = '#3d3a40';
    ctx.font = '700 40px Inter, "Helvetica Neue", sans-serif';
    const maxEntityW = Math.max(180, W - 320 - (divX + 24));
    ctx.fillText(String(cfg.studioEntity || 'VAIBHAV PATIL').toUpperCase(), divX + 24, 92, maxEntityW);

    ctx.fillStyle = '#4a474d';
    ctx.font = '700 20px Inter, "Helvetica Neue", sans-serif';
    ctx.fillText('VIDEO EDITOR', divX + 24, 124);
    ctx.fillText('GRAPHIC DESIGNER', divX + 24, 150);

    if (showMeta && doc) {
      ctx.textAlign = 'right';
      ctx.fillStyle = '#6d6875';
      ctx.font = '700 15px "JetBrains Mono", monospace';
      ctx.fillText((doc.docId || '') + '  ·  ' + (doc.issueDate || ''), W - 64, 72);
      const st = String(doc.status || 'Unpaid').toUpperCase();
      const stCol = (st === 'PAID' || st === 'ACCEPTED') ? '#15803d' : (st === 'PARTIAL' ? '#b45309' : '#7e22ce');
      ctx.fillStyle = stCol;
      ctx.fillText(String(doc.docType || 'INVOICE').toUpperCase() + ' · ' + st, W - 64, 98);
      ctx.textAlign = 'left';
    }

    ctx.fillStyle = '#57555a';
    ctx.fillRect(0, 198, W, 11);
  }

  function drawVzonedCharcoalFooter(ctx, W, H, cfg) {
    const fy = H - 86;
    topRoundedRect(ctx, 0, fy, W, 86, 22);
    ctx.fillStyle = '#57555a';
    ctx.fill();

    const phoneStr = cfg.studioPhone || '+91-9575091584, +91-9303731642';
    const emailStr = cfg.studioEmail || 'patilvaibhav5619@gmail.com';
    const igStr = cfg.studioInstagram || '@vzoned & @__paav';

    const items = [
      { x: 92, icon: 'P', text: phoneStr },
      { x: 562, icon: 'M', text: emailStr },
      { x: 916, icon: 'I', text: igStr }
    ];

    items.forEach((it) => {
      ctx.beginPath();
      ctx.arc(it.x, fy + 44, 18, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      ctx.strokeStyle = '#6f2dbd';
      ctx.lineWidth = 2.2;
      if (it.icon === 'P') {
        ctx.beginPath();
        ctx.arc(it.x, fy + 44, 7, Math.PI * 0.2, Math.PI * 1.3);
        ctx.stroke();
      } else if (it.icon === 'M') {
        ctx.strokeRect(it.x - 8, fy + 38, 16, 12);
        ctx.beginPath();
        ctx.moveTo(it.x - 8, fy + 38);
        ctx.lineTo(it.x, fy + 45);
        ctx.lineTo(it.x + 8, fy + 38);
        ctx.stroke();
      } else {
        roundedRect(ctx, it.x - 8, fy + 36, 16, 16, 4);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(it.x, fy + 44, 4, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = '#ffffff';
      ctx.font = '600 18px Inter, sans-serif';
      ctx.fillText(it.text, it.x + 28, fy + 50);
    });
  }

  /* -------------------------------------------------------------------------
     Official VZONED Branded Format Renderer (PDF Page 1)
  ------------------------------------------------------------------------- */
  function drawVzonedBrandPage1(doc, cfg) {
    const W = 1240;
    const H = 1754;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    computeDocTotals(doc);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    drawVzonedBrandHeader(ctx, W, doc, cfg, true);

    // 2-Column Customer & Deliverables Strip
    ctx.fillStyle = '#4a474d';
    ctx.font = '500 18px Inter, sans-serif';
    ctx.fillText(doc.docType === 'Quotation' ? 'CUSTOMER' : 'BILLED TO / CUSTOMER', 112, 260);
    ctx.fillText('DELIVERABLES:', 730, 260);

    ctx.fillStyle = '#18181b';
    ctx.font = '600 22px Inter, sans-serif';
    ctx.fillText(doc.clientName || doc.clientBrand || 'Valued Client', 112, 294);
    ctx.fillStyle = '#52525b';
    ctx.font = '400 17px Inter, sans-serif';
    let custY = 322;
    if (doc.clientBrand && doc.clientBrand !== doc.clientName) {
      ctx.fillText(doc.clientBrand, 112, custY);
      custY += 24;
    }
    const contactLine = [doc.clientEmail, doc.clientPhone].filter(Boolean).join(' · ');
    if (contactLine) {
      ctx.fillText(contactLine, 112, custY);
      custY += 24;
    }
    if (doc.clientGst) {
      ctx.fillText('GSTIN: ' + doc.clientGst, 112, custY);
    }

    const delivLines = buildDeliverablesSummaryLines(doc);
    ctx.fillStyle = '#18181b';
    ctx.font = '500 20px Inter, sans-serif';
    delivLines.slice(0, 5).forEach((ln, idx) => {
      ctx.fillText(ln.length > 36 ? ln.slice(0, 35) + '…' : ln, 730, 294 + idx * 30);
    });

    // Main Soft Lavender Card + Floating Purple Pill Headers
    const items = Array.isArray(doc.lineItems) ? doc.lineItems : [];
    const cur = doc.currency || 'INR';
    let itemsHeight = 0;
    const preparedRows = items.slice(0, 8).map((it) => {
      const wrappedDesc = wrapTextLines(ctx, it.desc || 'Creative Deliverable', 490).slice(0, 4);
      const hasSub = Boolean(it.subNote && String(it.subNote).trim());
      const wrappedSub = hasSub ? wrapTextLines(ctx, it.subNote, 490).slice(0, 3) : [];
      const rowH = (wrappedDesc.length * 25 + 14) + (wrappedSub.length * 23);
      itemsHeight += rowH;
      return { it, wrappedDesc, wrappedSub, rowH };
    });

    const cardTop = 446;
    const totalsBlockH = 210;
    const cardHeight = Math.max(410, 94 + itemsHeight + 30 + totalsBlockH);

    roundedRect(ctx, 58, cardTop, W - 116, cardHeight, 44);
    ctx.fillStyle = '#efe8f9';
    ctx.fill();

    // Floating Purple Pill Headers
    const pillY = cardTop - 25;
    const pillDefs = [
      { x: 120, w: 540, label: 'Deliverables' },
      { x: 694, w: 96, label: 'Qty' },
      { x: 822, w: 126, label: 'Price' },
      { x: 966, w: 152, label: 'Total' }
    ];
    pillDefs.forEach((pd) => {
      roundedRect(ctx, pd.x, pillY, pd.w, 50, 25);
      ctx.fillStyle = '#8b3ae8';
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 22px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(pd.label, pd.x + pd.w / 2, pillY + 33);
    });
    ctx.textAlign = 'left';

    // Line Items Rows
    let ry = cardTop + 82;
    preparedRows.forEach(({ it, wrappedDesc, wrappedSub, rowH }) => {
      ctx.fillStyle = '#18181b';
      ctx.font = '600 19px Inter, sans-serif';
      wrappedDesc.forEach((ln, li) => {
        ctx.fillText(ln, 134, ry + li * 25);
      });
      if (wrappedSub.length) {
        ctx.fillStyle = '#3f3f46';
        ctx.font = '400 16.5px Inter, sans-serif';
        const baseSubY = ry + wrappedDesc.length * 25 + 2;
        wrappedSub.forEach((sln, si) => ctx.fillText(sln, 134, baseSubY + si * 22));
      }

      ctx.textAlign = 'center';
      ctx.fillStyle = '#18181b';
      ctx.font = '600 19px Inter, sans-serif';
      const qtyLabel = Number(it.qty) > 0 ? String(it.qty) : '-';
      ctx.fillText(qtyLabel, 742, ry);

      const rateVal = Number(it.rate) || 0;
      ctx.fillText(rateVal > 0 ? formatMoneyPdfSafe(rateVal, cur) : '-', 885, ry);

      const amt = lineAmountForItem(it);
      ctx.fillText(amt > 0 ? formatMoneyPdfSafe(amt, cur) : '-', 1042, ry);
      ctx.textAlign = 'left';

      ry += rowH;
    });

    // Divider line inside Lavender Card
    const divY = Math.max(ry + 12, cardTop + cardHeight - totalsBlockH - 18);
    ctx.strokeStyle = '#6f677d';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(132, divY);
    ctx.lineTo(W - 132, divY);
    ctx.stroke();

    // Advance Requirement Left + Payment Info
    ctx.fillStyle = '#27272a';
    ctx.font = '500 22px Inter, sans-serif';
    let leftY = divY + 64;
    if (doc.advanceNote && String(doc.advanceNote).trim()) {
      const advLines = wrapTextLines(ctx, doc.advanceNote, 520);
      advLines.slice(0, 2).forEach((ln, idx) => ctx.fillText(ln, 118, leftY + idx * 28));
      leftY += advLines.slice(0, 2).length * 28 + 12;
    }
    if (Number(doc.paidAmount) > 0) {
      ctx.fillStyle = '#15803d';
      ctx.font = '600 17px Inter, sans-serif';
      ctx.fillText('Paid / Advance Received: ' + formatMoneyPdfSafe(doc.paidAmount, cur), 118, leftY);
      leftY += 24;
    }
    if (doc.docType !== 'Quotation' && cfg.upiId) {
      ctx.fillStyle = '#52525b';
      ctx.font = '500 15px Inter, sans-serif';
      ctx.fillText('UPI: ' + cfg.upiId + (cfg.bankInfo ? '  ·  ' + cfg.bankInfo : ''), 118, leftY);
    }

    // Subtotal / Discount / GST / Grand Total Right
    let sumY = divY + 42;
    ctx.fillStyle = '#18181b';
    ctx.font = '600 18px Inter, sans-serif';
    ctx.fillText('Subtotal', 762, sumY);
    ctx.textAlign = 'right';
    ctx.font = '700 24px Inter, sans-serif';
    ctx.fillText(formatMoneyPdfSafe(doc.subtotal, cur), 1106, sumY);
    ctx.textAlign = 'left';
    sumY += 42;

    if ((Number(doc.discountAmount) || 0) > 0) {
      ctx.font = '600 18px Inter, sans-serif';
      ctx.fillText(doc.discountLabel || 'Discount', 762, sumY);
      ctx.textAlign = 'right';
      ctx.font = '700 22px Inter, sans-serif';
      ctx.fillText('- ' + formatMoneyPdfSafe(doc.discountAmount, cur), 1106, sumY);
      ctx.textAlign = 'left';
      sumY += 40;
    }

    if ((Number(doc.taxRate) || 0) > 0) {
      ctx.font = '600 18px Inter, sans-serif';
      ctx.fillText('GST (' + doc.taxRate + '%)', 762, sumY);
      ctx.textAlign = 'right';
      ctx.font = '700 22px Inter, sans-serif';
      ctx.fillText(formatMoneyPdfSafe(doc.taxAmount, cur), 1106, sumY);
      ctx.textAlign = 'left';
      sumY += 38;
    }

    ctx.strokeStyle = '#6f677d';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(756, sumY - 12);
    ctx.lineTo(1112, sumY - 12);
    ctx.stroke();

    const finalAmount = doc.docType === 'Quotation'
      ? doc.totalAmount
      : Math.max(0, (Number(doc.totalAmount) || 0) - (Number(doc.paidAmount) || 0));

    ctx.fillStyle = '#18181b';
    ctx.font = '700 20px Inter, sans-serif';
    ctx.fillText((doc.docType !== 'Quotation' && (Number(doc.paidAmount) || 0) > 0 && finalAmount > 0) ? 'Balance Due' : 'Grand Total', 762, sumY + 34);
    ctx.textAlign = 'right';
    ctx.font = '700 32px Inter, sans-serif';
    ctx.fillText(formatMoneyPdfSafe(doc.docType === 'Quotation' ? doc.totalAmount : (finalAmount > 0 ? finalAmount : doc.totalAmount), cur), 1112, sumY + 36);
    ctx.textAlign = 'left';

    // Centered Confirmation Prompt
    const promptY = cardTop + cardHeight + 48;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#18181b';
    ctx.font = '500 18px Inter, sans-serif';
    const promptLine = doc.docType === 'Quotation'
      ? 'PLEASE CONFIRM YOUR ACCEPTANCE OF THIS QUOTE:'
      : (String(doc.status).toLowerCase() === 'paid'
        ? 'PAYMENT RECEIVED IN FULL — THANK YOU FOR CHOOSING VZONED'
        : 'PLEASE SETTLE BY DUE DATE VIA UPI OR BANK TRANSFER:');
    ctx.fillText(promptLine, W / 2, promptY);
    ctx.textAlign = 'left';

    // Optional 3 Retainer Plan Cards (Monthly / 6 Months / Yearly)
    if (doc.includeRetainers && Array.isArray(doc.retainerPlans) && doc.retainerPlans.length) {
      const rTop = promptY + 70;
      const cardW = 342;
      const gap = 36;
      const startX = (W - (cardW * 3 + gap * 2)) / 2;
      doc.retainerPlans.slice(0, 3).forEach((plan, idx) => {
        const cx = startX + idx * (cardW + gap);
        roundedRect(ctx, cx, rTop, cardW, 290, 34);
        ctx.fillStyle = '#efe8f9';
        ctx.fill();

        roundedRect(ctx, cx + 68, rTop - 22, cardW - 136, 46, 23);
        ctx.fillStyle = '#8b3ae8';
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 22px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(plan.title || 'Plan', cx + cardW / 2, rTop + 8);
        ctx.textAlign = 'left';

        ctx.fillStyle = '#18181b';
        ctx.font = '500 19px Inter, sans-serif';
        (plan.lines || []).slice(0, 4).forEach((ln, li) => {
          ctx.fillText(ln, cx + 30, rTop + 66 + li * 30);
        });

        ctx.strokeStyle = '#6f677d';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(cx + 38, rTop + 198);
        ctx.lineTo(cx + cardW - 38, rTop + 198);
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.fillStyle = '#18181b';
        ctx.font = '700 28px Inter, sans-serif';
        ctx.fillText(plan.priceText || '', cx + cardW / 2, rTop + 252);
        ctx.textAlign = 'left';
      });
    } else if (doc.notes && String(doc.notes).trim()) {
      ctx.fillStyle = '#52525b';
      ctx.font = '400 17px Inter, sans-serif';
      const nLines = wrapTextLines(ctx, doc.notes, W - 260);
      ctx.textAlign = 'center';
      nLines.slice(0, 3).forEach((ln, li) => ctx.fillText(ln, W / 2, promptY + 42 + li * 26));
      ctx.textAlign = 'left';
    }

    drawVzonedCharcoalFooter(ctx, W, H, cfg);
    return canvas;
  }

  /* -------------------------------------------------------------------------
     Alternative Studio Format Renderers (Obsidian / Murphism / GST / Director)
  ------------------------------------------------------------------------- */
  function drawAltThemePage1(doc, cfg) {
    const W = 1240;
    const H = 1754;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    computeDocTotals(doc);

    const tpl = doc.templateStyle || 'obsidian';
    const isLightTpl = tpl === 'gst-formal' || tpl === 'murphism';
    const isPipeline = tpl === 'pipeline-quote';

    const bg = isLightTpl ? '#ffffff' : (isPipeline ? '#080a12' : '#090b10');
    const ink = isLightTpl ? '#0f172a' : '#f8fafc';
    const muted = isLightTpl ? '#475569' : '#94a3b8';
    const border = isLightTpl ? '#cbd5e1' : 'rgba(255,255,255,0.14)';
    const panelBg = isLightTpl ? '#f8fafc' : 'rgba(255,255,255,0.045)';
    const accent = tpl === 'murphism' ? '#7c3aed' : (tpl === 'gst-formal' ? '#1e293b' : (isPipeline ? '#38bdf8' : '#c084fc'));
    const accentSoft = tpl === 'murphism' ? '#ede9fe' : (tpl === 'gst-formal' ? '#f1f5f9' : 'rgba(157, 80, 187, 0.16)');

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    if (!isLightTpl) {
      const grad = ctx.createLinearGradient(0, 0, W, 240);
      grad.addColorStop(0, tpl === 'pipeline-quote' ? '#0f172a' : '#1b1130');
      grad.addColorStop(1, '#090b10');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, 250);
    } else if (tpl === 'murphism') {
      const grad = ctx.createLinearGradient(0, 0, W, 0);
      grad.addColorStop(0, '#7c3aed');
      grad.addColorStop(0.55, '#c084fc');
      grad.addColorStop(1, '#38bdf8');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, 14);
    } else {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, W, 14);
    }

    ctx.fillStyle = accent;
    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.fillText('VZONED STUDIO · ' + String(cfg.studioEntity || 'VAIBHAV PATIL').toUpperCase(), 72, 86);

    ctx.fillStyle = ink;
    ctx.font = '700 48px "Bebas Neue", "Helvetica Neue", sans-serif';
    ctx.fillText(doc.docType === 'Quotation' ? 'PROJECT QUOTATION' : (doc.docType === 'Proforma' ? 'PROFORMA INVOICE' : 'STUDIO TAX INVOICE'), 72, 142);

    ctx.fillStyle = muted;
    ctx.font = '400 19px Inter, sans-serif';
    ctx.fillText((cfg.studioTagline || 'Video Editor • Graphic Designer · Indore, MP'), 72, 178);
    ctx.fillText('Email: ' + (cfg.studioEmail || 'patilvaibhav5619@gmail.com') + '   |   Ph: ' + (cfg.studioPhone || '+91-9575091584'), 72, 206);

    ctx.textAlign = 'right';
    ctx.fillStyle = ink;
    ctx.font = '700 28px "JetBrains Mono", monospace';
    ctx.fillText(doc.docId || 'VZ-INV-2026-001', W - 72, 92);

    ctx.fillStyle = muted;
    ctx.font = '500 18px "JetBrains Mono", monospace';
    ctx.fillText('ISSUE: ' + (doc.issueDate || '-'), W - 72, 128);
    ctx.fillText((doc.docType === 'Quotation' ? 'VALID UNTIL: ' : 'DUE DATE: ') + (doc.dueDate || '-'), W - 72, 156);

    const statusText = String(doc.status || 'Unpaid').toUpperCase();
    const isPaid = statusText === 'PAID' || statusText === 'ACCEPTED';
    const badgeColor = isPaid ? '#22c55e' : (statusText === 'PARTIAL' ? '#f59e0b' : '#ef4444');
    roundedRect(ctx, W - 252, 174, 180, 42, 21);
    ctx.fillStyle = badgeColor;
    ctx.globalAlpha = 0.16;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = badgeColor;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = badgeColor;
    ctx.font = '700 19px "JetBrains Mono", monospace';
    ctx.fillText(statusText, W - 162, 202);
    ctx.textAlign = 'left';

    ctx.strokeStyle = border;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(72, 250);
    ctx.lineTo(W - 72, 250);
    ctx.stroke();

    roundedRect(ctx, 72, 282, 540, 186, 18);
    ctx.fillStyle = panelBg;
    ctx.fill();
    ctx.strokeStyle = border;
    ctx.stroke();

    roundedRect(ctx, 628, 282, 540, 186, 18);
    ctx.fillStyle = panelBg;
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.font = '700 16px "JetBrains Mono", monospace';
    ctx.fillText(doc.docType === 'Quotation' ? 'PREPARED FOR' : 'BILLED TO CLIENT', 100, 318);
    ctx.fillStyle = ink;
    ctx.font = '700 25px Inter, sans-serif';
    ctx.fillText(doc.clientName || 'Client Name', 100, 356);
    ctx.fillStyle = muted;
    ctx.font = '400 18px Inter, sans-serif';
    ctx.fillText(doc.clientBrand || '', 100, 386);
    ctx.fillText([doc.clientEmail, doc.clientPhone].filter(Boolean).join('  •  '), 100, 414);
    if (doc.clientGst) ctx.fillText('GSTIN / Tax ID: ' + doc.clientGst, 100, 444);

    ctx.fillStyle = accent;
    ctx.font = '700 16px "JetBrains Mono", monospace';
    ctx.fillText('STUDIO & PAYMENT DETAILS', 656, 318);
    ctx.fillStyle = ink;
    ctx.font = '600 19px Inter, sans-serif';
    ctx.fillText(cfg.studioEntity || 'Vaibhav Patil (VZONED)', 656, 356);
    ctx.fillStyle = muted;
    ctx.font = '400 18px Inter, sans-serif';
    ctx.fillText('UPI / Pay ID: ' + (cfg.upiId || '9575091584@ybl'), 656, 388);
    ctx.fillText('Bank: ' + (cfg.bankInfo || 'HDFC / Studio Business A/C'), 656, 416);
    if (cfg.studioGst) ctx.fillText('Studio GSTIN: ' + cfg.studioGst, 656, 444);

    let y = 508;
    roundedRect(ctx, 72, y, W - 144, 52, 12);
    ctx.fillStyle = isLightTpl ? (tpl === 'gst-formal' ? '#0f172a' : '#7c3aed') : accentSoft;
    ctx.fill();

    ctx.fillStyle = isLightTpl ? '#ffffff' : ink;
    ctx.font = '700 16px "JetBrains Mono", monospace';
    ctx.fillText('DELIVERABLE / SCOPE', 96, y + 32);
    ctx.fillText('SAC', 670, y + 32);
    ctx.textAlign = 'right';
    ctx.fillText('QTY', 810, y + 32);
    ctx.fillText('RATE', 980, y + 32);
    ctx.fillText('AMOUNT', W - 96, y + 32);
    ctx.textAlign = 'left';

    y += 72;
    const items = Array.isArray(doc.lineItems) ? doc.lineItems : [];
    const cur = doc.currency || 'INR';
    items.slice(0, 7).forEach((item, idx) => {
      if (idx % 2 === 1) {
        ctx.fillStyle = isLightTpl ? '#f8fafc' : 'rgba(255,255,255,0.025)';
        ctx.fillRect(72, y - 24, W - 144, 56);
      }
      const lineTitle = String(item.desc || 'Creative Deliverable');
      ctx.fillStyle = ink;
      ctx.font = '600 19px Inter, sans-serif';
      const wrapped = wrapTextLines(ctx, lineTitle, 540);
      ctx.fillText(wrapped[0], 96, y + 6);
      if (item.subNote || wrapped[1]) {
        ctx.fillStyle = muted;
        ctx.font = '400 16px Inter, sans-serif';
        ctx.fillText(String(item.subNote || wrapped[1]).slice(0, 62), 96, y + 28);
      }

      ctx.fillStyle = muted;
      ctx.font = '500 17px "JetBrains Mono", monospace';
      ctx.fillText(item.sac || '998386', 670, y + 6);

      ctx.textAlign = 'right';
      ctx.fillStyle = ink;
      ctx.fillText(Number(item.qty) > 0 ? String(item.qty) : '-', 810, y + 6);
      ctx.fillText(formatMoneyPdfSafe(item.rate || 0, cur), 980, y + 6);
      ctx.font = '700 19px "JetBrains Mono", monospace';
      ctx.fillText(formatMoneyPdfSafe(lineAmountForItem(item), cur), W - 96, y + 6);
      ctx.textAlign = 'left';

      y += (item.subNote || wrapped[1]) ? 74 : 58;
    });

    y = Math.max(y + 18, 980);
    ctx.strokeStyle = border;
    ctx.beginPath();
    ctx.moveTo(72, y);
    ctx.lineTo(W - 72, y);
    ctx.stroke();

    const summaryY = y + 32;
    ctx.fillStyle = accent;
    ctx.font = '700 16px "JetBrains Mono", monospace';
    ctx.fillText('TERMS & DELIVERABLES NOTES', 72, summaryY + 10);
    ctx.fillStyle = muted;
    ctx.font = '400 17px Inter, sans-serif';
    const fullNoteText = [doc.advanceNote, doc.notes].filter(Boolean).join(' · ') || '60% Advance payment required. Remaining balance prior to final 4K export.';
    const noteLines = wrapTextLines(ctx, fullNoteText, 540);
    noteLines.slice(0, 5).forEach((ln, idx) => ctx.fillText(ln, 72, summaryY + 44 + idx * 26));

    roundedRect(ctx, 680, summaryY - 12, W - 752, 240, 18);
    ctx.fillStyle = panelBg;
    ctx.fill();
    ctx.strokeStyle = border;
    ctx.stroke();

    const discDesc = doc.discountType === 'flat'
      ? (doc.discountLabel || 'Discount') + ' (Flat)'
      : (doc.discountLabel || 'Discount') + ' (' + (doc.discountPct || 0) + '%)';

    const rows = [
      ['Subtotal', formatMoneyPdfSafe(doc.subtotal, cur), muted],
      [discDesc, '-' + formatMoneyPdfSafe(doc.discountAmount || 0, cur), muted],
      ['GST (' + (doc.taxRate || 0) + '%)', formatMoneyPdfSafe(doc.taxAmount, cur), muted],
      ['Paid / Advance', formatMoneyPdfSafe(doc.paidAmount || 0, cur), '#22c55e']
    ];
    rows.forEach((r, idx) => {
      const ry = summaryY + 26 + idx * 36;
      ctx.fillStyle = r[2];
      ctx.font = '500 18px Inter, sans-serif';
      ctx.fillText(r[0], 710, ry);
      ctx.textAlign = 'right';
      ctx.font = '600 18px "JetBrains Mono", monospace';
      ctx.fillText(r[1], W - 100, ry);
      ctx.textAlign = 'left';
    });

    const balanceDue = Math.max(0, (Number(doc.totalAmount) || 0) - (Number(doc.paidAmount) || 0));
    ctx.strokeStyle = accent;
    ctx.beginPath();
    ctx.moveTo(710, summaryY + 170);
    ctx.lineTo(W - 100, summaryY + 170);
    ctx.stroke();

    ctx.fillStyle = ink;
    ctx.font = '700 22px Inter, sans-serif';
    ctx.fillText(doc.docType === 'Quotation' ? 'GRAND TOTAL' : 'BALANCE DUE', 710, summaryY + 206);
    ctx.textAlign = 'right';
    ctx.fillStyle = accent;
    ctx.font = '700 26px "JetBrains Mono", monospace';
    ctx.fillText(formatMoneyPdfSafe(doc.docType === 'Quotation' ? doc.totalAmount : balanceDue, cur), W - 100, summaryY + 206);
    ctx.textAlign = 'left';

    ctx.strokeStyle = border;
    ctx.beginPath();
    ctx.moveTo(72, H - 110);
    ctx.lineTo(W - 72, H - 110);
    ctx.stroke();
    ctx.fillStyle = muted;
    ctx.font = '500 16px "JetBrains Mono", monospace';
    ctx.fillText('VZONED · TURNING VISIONS · ' + (cfg.studioInstagram || '@vzoned & @__paav'), 72, H - 68);
    ctx.textAlign = 'right';
    ctx.fillText('Vaibhav Patil · ' + (cfg.studioPhone || '+91-9575091584'), W - 72, H - 68);
    ctx.textAlign = 'left';

    return canvas;
  }

  function drawDocPage1(doc, cfg) {
    if ((doc.templateStyle || 'vzoned-brand') === 'vzoned-brand') {
      return drawVzonedBrandPage1(doc, cfg || {});
    }
    return drawAltThemePage1(doc, cfg || {});
  }

  function drawPipelinePage2(doc, cfg) {
    const W = 1240;
    const H = 1754;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const tpl = doc.templateStyle || 'vzoned-brand';
    const isVzBrand = tpl === 'vzoned-brand';
    const isLight = isVzBrand || tpl === 'gst-formal' || tpl === 'murphism';
    const bg = '#ffffff';
    const pageBg = isLight ? bg : '#080a12';
    const ink = isLight ? '#18181b' : '#f8fafc';
    const muted = isLight ? '#52525b' : '#94a3b8';
    const panelBg = isVzBrand ? '#efe8f9' : (isLight ? '#f8fafc' : 'rgba(255,255,255,0.045)');
    const border = isVzBrand ? '#e2d5f6' : (isLight ? '#cbd5e1' : 'rgba(255,255,255,0.14)');
    const accent = isVzBrand ? '#8b3ae8' : (tpl === 'murphism' ? '#7c3aed' : (tpl === 'gst-formal' ? '#1e293b' : '#38bdf8'));

    ctx.fillStyle = pageBg;
    ctx.fillRect(0, 0, W, H);

    let yStart = 240;
    if (isVzBrand) {
      drawVzonedBrandHeader(ctx, W, doc, cfg || {}, true);
      ctx.fillStyle = '#8b3ae8';
      ctx.font = '700 18px "JetBrains Mono", monospace';
      ctx.fillText('HOW YOUR VIDEO IS CREATED — STUDIO WORKFLOW', 72, 260);
      yStart = 340;
    } else {
      ctx.fillStyle = accent;
      ctx.font = '700 17px "JetBrains Mono", monospace';
      ctx.fillText('PRODUCTION ARCHITECTURE · ' + (doc.docId || ''), 72, 92);

      ctx.fillStyle = ink;
      ctx.font = '700 46px "Bebas Neue", sans-serif';
      ctx.fillText('HOW YOUR VIDEO IS CREATED — STUDIO WORKFLOW', 72, 146);
    }

    const pipe = doc.videoPipeline || DEFAULT_VIDEO_PIPELINES.reels;
    ctx.fillStyle = muted;
    ctx.font = '500 20px Inter, sans-serif';
    ctx.fillText('Workflow: ' + (pipe.label || 'Custom Production') + '   •   Estimated Window: ' + (pipe.timelineDays || '4–6 Working Days'), 72, isVzBrand ? 298 : 186);

    let y = yStart;
    (pipe.stages || []).forEach((st, idx) => {
      roundedRect(ctx, 72, y, W - 144, 210, isVzBrand ? 32 : 22);
      ctx.fillStyle = panelBg;
      ctx.fill();
      ctx.strokeStyle = border;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      roundedRect(ctx, 102, y + 32, 74, 74, 37);
      ctx.fillStyle = accent;
      ctx.globalAlpha = isVzBrand ? 1 : 0.16;
      ctx.fill();
      ctx.globalAlpha = 1;
      if (!isVzBrand) {
        ctx.strokeStyle = accent;
        ctx.stroke();
      }

      ctx.fillStyle = isVzBrand ? '#ffffff' : accent;
      ctx.font = '700 24px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(st.step || ('0' + (idx + 1)), 139, y + 77);
      ctx.textAlign = 'left';

      ctx.fillStyle = accent;
      ctx.font = '700 16px "JetBrains Mono", monospace';
      ctx.fillText(String(st.duration || ('STAGE ' + (idx + 1))).toUpperCase(), 204, y + 52);

      ctx.fillStyle = ink;
      ctx.font = '700 27px Inter, sans-serif';
      ctx.fillText(st.title || '', 204, y + 92);

      ctx.fillStyle = muted;
      ctx.font = '400 19px Inter, sans-serif';
      const lines = wrapTextLines(ctx, st.detail || '', W - 320);
      lines.slice(0, 3).forEach((ln, li) => {
        ctx.fillText(ln, 204, y + 132 + li * 28);
      });

      y += 238;
    });

    if (isVzBrand) {
      drawVzonedCharcoalFooter(ctx, W, H, cfg || {});
    } else {
      ctx.fillStyle = muted;
      ctx.font = '500 16px "JetBrains Mono", monospace';
      ctx.fillText('VZONED STUDIO · PRODUCTION ROADMAP & DELIVERABLES GUARANTEE', 72, H - 68);
    }
    return canvas;
  }

  /* -------------------------------------------------------------------------
     Pure PDF 1.4 Binary Encoder & Export Helpers
  ------------------------------------------------------------------------- */
  function dataUrlToUint8Array(dataUrl) {
    const b64 = dataUrl.split(',')[1] || '';
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function buildPdfBlobFromCanvases(canvases) {
    const encoder = new TextEncoder();
    const chunks = [];
    const offsets = [];
    let bytePos = 0;

    const pushBytes = (bytes) => { chunks.push(bytes); bytePos += bytes.length; };
    const pushStr = (str) => pushBytes(encoder.encode(str));

    pushStr('%PDF-1.4\n');
    pushBytes(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));

    const startObj = (num) => { offsets[num] = bytePos; pushStr(num + ' 0 obj\n'); };
    const endObj = () => pushStr('\nendobj\n');

    const n = canvases.length;
    const kidsRefs = [];
    for (let i = 0; i < n; i++) kidsRefs.push((3 + i * 3) + ' 0 R');

    startObj(1);
    pushStr('<< /Type /Catalog /Pages 2 0 R >>');
    endObj();

    startObj(2);
    pushStr('<< /Type /Pages /Kids [ ' + kidsRefs.join(' ') + ' ] /Count ' + n + ' >>');
    endObj();

    for (let i = 0; i < n; i++) {
      const cv = canvases[i];
      const imgBytes = dataUrlToUint8Array(cv.toDataURL('image/jpeg', 0.93));
      const pageObj = 3 + i * 3;
      const contentObj = 4 + i * 3;
      const imgObj = 5 + i * 3;
      const imgName = '/Im' + (i + 1);
      const streamCmd = 'q\n595.28 0 0 841.89 0 0 cm\n' + imgName + ' Do\nQ\n';

      startObj(pageObj);
      pushStr('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << ' + imgName + ' ' + imgObj + ' 0 R >> >> /Contents ' + contentObj + ' 0 R >>');
      endObj();

      startObj(contentObj);
      pushStr('<< /Length ' + streamCmd.length + ' >>\nstream\n' + streamCmd + 'endstream');
      endObj();

      startObj(imgObj);
      pushStr('<< /Type /XObject /Subtype /Image /Width ' + cv.width + ' /Height ' + cv.height + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + imgBytes.length + ' >>\nstream\n');
      pushBytes(imgBytes);
      pushStr('\nendstream');
      endObj();
    }

    const totalObjs = 2 + n * 3;
    const xrefPos = bytePos;
    pushStr('xref\n0 ' + (totalObjs + 1) + '\n0000000000 65535 f \n');
    for (let id = 1; id <= totalObjs; id++) {
      pushStr(String(offsets[id]).padStart(10, '0') + ' 00000 n \n');
    }
    pushStr('trailer\n<< /Size ' + (totalObjs + 1) + ' /Root 1 0 R >>\nstartxref\n' + xrefPos + '\n%%EOF');

    return new Blob(chunks, { type: 'application/pdf' });
  }

  /* -------------------------------------------------------------------------
     Redesigned 2-Page Client Price List & Studio Workflow Dossier (PDF)
  ------------------------------------------------------------------------- */
  function rateCardPalette(mode) {
    const isNoir = mode === 'noir';
    return {
      isNoir,
      bg: isNoir ? '#0a0b12' : '#faf8ff',
      headerBg: isNoir ? '#131122' : '#14121d',
      cardBg: isNoir ? '#131522' : '#ffffff',
      highlightBg: isNoir ? '#1a142d' : '#f2ebfc',
      ink: isNoir ? '#f8fafc' : '#14121d',
      muted: isNoir ? '#9ca3af' : '#57526a',
      hairline: isNoir ? 'rgba(192, 132, 252, 0.20)' : '#e4ddf3',
      accent: isNoir ? '#c084fc' : '#7c3aed',
      accentSoft: isNoir ? '#e9d5ff' : '#5b21b6'
    };
  }

  function drawRateCardMasthead(ctx, W, pal, cfg, pageLabel, kicker, headline, subline) {
    ctx.fillStyle = pal.headerBg;
    ctx.fillRect(0, 0, W, 204);

    // Subtle top amethyst architectural accent line
    const grad = ctx.createLinearGradient(0, 0, W, 0);
    grad.addColorStop(0, '#7c3aed');
    grad.addColorStop(0.55, '#c084fc');
    grad.addColorStop(1, '#38bdf8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, 8);

    // Dark-background Vzned Turning Visions mark
    const markImg = cachedDarkLogoImg && cachedDarkLogoImg.complete && cachedDarkLogoImg.naturalWidth > 0 ? cachedDarkLogoImg : null;
    if (markImg) {
      const h = 84;
      const w = h * (markImg.naturalWidth / markImg.naturalHeight);
      ctx.drawImage(markImg, 64, 34, w, h);
    } else {
      ctx.fillStyle = '#c084fc';
      ctx.font = '700 28px Inter, sans-serif';
      ctx.fillText('VZONED', 76, 86);
    }

    // Center-Left Title Block
    ctx.fillStyle = '#c084fc';
    ctx.font = '700 14px "JetBrains Mono", monospace';
    ctx.fillText(kicker, 212, 60);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 42px "Bebas Neue", "Helvetica Neue", sans-serif';
    ctx.fillText(headline, 212, 110);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '400 17px Inter, sans-serif';
    const subLines = wrapTextLines(ctx, subline, 760);
    subLines.slice(0, 2).forEach((ln, i) => ctx.fillText(ln, 212, 144 + i * 24));

    // Top-right Edition Meta
    ctx.textAlign = 'right';
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '700 15px "JetBrains Mono", monospace';
    ctx.fillText(String(cfg.studioEntity || 'VAIBHAV PATIL').toUpperCase(), W - 76, 62);
    ctx.fillStyle = '#c084fc';
    ctx.fillText('2026 RATE CARD · ' + pageLabel, W - 76, 88);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '400 14px "JetBrains Mono", monospace';
    ctx.fillText('INDORE · GLOBAL REMOTE', W - 76, 114);
    ctx.textAlign = 'left';
  }

  function drawRateCardCategoryBlock(ctx, x, y, w, pal, numTag, title, subNote, rows, currency) {
    // Section Header
    ctx.fillStyle = pal.accent;
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.fillText(numTag, x, y);

    ctx.fillStyle = pal.ink;
    ctx.font = '700 20px Inter, sans-serif';
    ctx.fillText(title, x + 36, y);

    if (subNote) {
      ctx.fillStyle = pal.muted;
      ctx.font = '400 14px Inter, sans-serif';
      ctx.fillText(subNote, x, y + 22);
    }

    let ry = y + (subNote ? 42 : 24);
    rows.forEach((r) => {
      roundedRect(ctx, x, ry, w, 58, 12);
      ctx.fillStyle = pal.cardBg;
      ctx.fill();
      ctx.strokeStyle = pal.hairline;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = pal.ink;
      ctx.font = '600 16px Inter, sans-serif';
      ctx.fillText(r.name, x + 16, ry + 25);

      ctx.fillStyle = pal.muted;
      ctx.font = '400 13.5px Inter, sans-serif';
      ctx.fillText(r.scope, x + 16, ry + 46);

      ctx.textAlign = 'right';
      ctx.fillStyle = pal.accentSoft;
      ctx.font = '700 19px "JetBrains Mono", monospace';
      const pTxt = currency === 'USD' ? ('$' + r.usd) : r.inrText;
      ctx.fillText(pTxt, x + w - 16, ry + 36);
      ctx.textAlign = 'left';

      ry += 66;
    });

    return ry;
  }

  function drawRateCardFooter(ctx, W, H, pal, cfg, hintText) {
    const fy = H - 84;
    ctx.fillStyle = pal.headerBg;
    ctx.fillRect(0, fy, W, 84);

    ctx.fillStyle = '#c084fc';
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.fillText(hintText, 76, fy + 32);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '500 15px Inter, sans-serif';
    const contactStr = (cfg.studioPhone || '+91-9575091584, +91-9303731642') +
      '   ·   ' + (cfg.studioEmail || 'patilvaibhav5619@gmail.com') +
      '   ·   ' + (cfg.studioInstagram || '@vzoned & @__paav');
    ctx.fillText(contactStr, 76, fy + 58);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText('vzoned.github.io/vzonedportfolio', W - 76, fy + 48);
    ctx.textAlign = 'left';
  }

  function drawRateCardPage1(cfg, options) {
    const W = 1240;
    const H = 1754;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const opts = options || {};
    const pal = rateCardPalette(opts.mode || 'atelier');
    const cur = opts.currency || 'INR';

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, W, H);

    drawRateCardMasthead(
      ctx, W, pal, cfg, '01 / 02',
      'VZONED STUDIO · SERVICE & INVESTMENT DOSSIER',
      'CREATIVE SERVICES & RATE ARCHITECTURE',
      'Curated production tiers spanning short-form retention reels, YouTube narratives, podcasts, brand design systems, and AI media production.'
    );

    const colW = 524;
    const leftX = 76;
    const rightX = 640;

    // LEFT COLUMN — VIDEO EDITING & PODCASTS
    let ly = 248;
    ly = drawRateCardCategoryBlock(ctx, leftX, ly, colW, pal, '01', 'REELS & SHORT-FORM (60 SEC)', 'Extended runtime (+60s): +₹ 100/- per reel', [
      { name: 'Essential Cut', scope: 'Simple cuts, pace alignment & clean transitions', inrText: '₹ 1,000/-', usd: '18' },
      { name: 'Retention Edit', scope: 'Dynamic pacing cuts + styled kinetic subtitles', inrText: '₹ 1,500/-', usd: '25' },
      { name: 'Signature Motion', scope: 'Sound design, visual effects & custom motion graphics', inrText: '₹ 2,500/-', usd: '40' }
    ], cur);

    ly += 24;
    ly = drawRateCardCategoryBlock(ctx, leftX, ly, colW, pal, '02', 'LONG-FORM CONTENT (4 MIN+)', 'Per finished minute · Extra rev post-3: ₹ 100/- each', [
      { name: 'Narrative Assembly', scope: 'Simple cuts, A/B storytelling & seamless transitions', inrText: '₹ 1,200/min', usd: '20/min' },
      { name: 'Story + AI Hybrid', scope: 'Cuts + clean subtitles + AI generated B-roll plates', inrText: '₹ 2,000/min', usd: '32/min' },
      { name: 'Cinema Motion Cut', scope: 'Full effects, compositing & bespoke motion graphics', inrText: '₹ 4,000/min', usd: '60/min' }
    ], cur);

    ly += 24;
    drawRateCardCategoryBlock(ctx, leftX, ly, colW, pal, '03', 'PODCASTS (45 MIN EPISODE)', 'Standalone custom cover thumbnail available at ₹ 600/-', [
      { name: 'Core Episode Edit', scope: '45-min multi-cam sync, clean audio & basic intro', inrText: '₹ 6,000/-', usd: '90' },
      { name: 'Subtitled + Motion Intro', scope: 'Full captions, speaker framing & motion graphic intro', inrText: '₹ 8,000/-', usd: '120' },
      { name: 'Full Podcast Growth Suite', scope: 'Custom intro + 4 viral short reels + YouTube thumbnail', inrText: '₹ 10,000/-', usd: '150' }
    ], cur);

    // RIGHT COLUMN — POSTERS, BRANDING & AI LAB
    let ry = 248;
    ry = drawRateCardCategoryBlock(ctx, rightX, ry, colW, pal, '04', 'INSTAGRAM POSTS & CAROUSELS', 'Extra carousel slide: ₹ 500/- per additional slide', [
      { name: 'Social Post · Standard', scope: 'Single high-impact feed creative · 2 revision rounds', inrText: '₹ 1,200/-', usd: '20' },
      { name: 'Social Post · Editorial', scope: 'Custom retouching & layered art · 4 revision rounds', inrText: '₹ 2,000/-', usd: '32' },
      { name: '4-Slide Carousel System', scope: 'Cohesive storytelling swipe deck · 5 revision rounds', inrText: '₹ 3,000/-', usd: '48' }
    ], cur);

    ry += 24;
    ry = drawRateCardCategoryBlock(ctx, rightX, ry, colW, pal, '05', 'INVITATIONS, FLYERS & MOTION', 'Event & launch stationery + animated invites', [
      { name: 'Print / Digital Invite', scope: 'Bespoke flyer or vertical card · 2 revision rounds', inrText: '₹ 1,000/-', usd: '16' },
      { name: 'Multi-Size Adaptation Kit', scope: 'Feed, Story & print variants · 4 revision rounds', inrText: '₹ 1,500/-', usd: '24' },
      { name: 'Animated Video Invitation', scope: '30–45 second kinetic & audio-synced invitation film', inrText: '₹ 2,500/-', usd: '40' }
    ], cur);

    ry += 24;
    ry = drawRateCardCategoryBlock(ctx, rightX, ry, colW, pal, '06', 'BRAND IDENTITY & AI CONTENT LAB', 'AI extras: ₹ 200/- per revision · AI > 2 min: +₹ 500/-', [
      { name: 'Logo Design · Identity Core', scope: 'Custom vector logo mark & wordmark', inrText: '₹ 5,000/-', usd: '75' },
      { name: 'Logo + Brand Collateral Kit', scope: 'Primary identity + color/type + brand design suite', inrText: '₹ 8,000/-', usd: '120' },
      { name: 'Logo + 10s Motion Reveal', scope: 'Full logo identity + bespoke 10-second animated sting', inrText: '₹ 12,000/-', usd: '180' },
      { name: 'AI Social Post (2 Rev)', scope: 'Concept-prompted brand key visual via AI pipeline', inrText: '₹ 700/-', usd: '12' },
      { name: 'AI Reel · Storytelling (2 Rev)', scope: 'Scripted generative storytelling reel craft', inrText: '₹ 1,500/-', usd: '25' },
      { name: 'AI Film + Motion Graphics', scope: 'Max 2 min runtime · 2 revision rounds included', inrText: '₹ 2,500/-', usd: '40' }
    ], cur);

    // FULL-WIDTH RETAINER BENCHMARK CALLOUT BAND
    const bandY = 1368;
    roundedRect(ctx, 76, bandY, W - 152, 214, 22);
    ctx.fillStyle = pal.highlightBg;
    ctx.fill();
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.fillStyle = pal.accent;
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.fillText('07 · RETAINER PARTNERSHIPS (8 PROMOTIONAL REELS + 15 GRAPHICS + POSTINGS SUPPORT / MONTH)', 106, bandY + 34);

    const tiers = [
      { tag: 'MONTHLY PARTNER', price: cur === 'USD' ? '$240 / mo' : '₹ 15,500 / mo', sub: 'Flexible month-to-month studio velocity' },
      { tag: '6-MONTH RETENTION', price: cur === 'USD' ? '$1,320' : '₹ 85,000 /-', sub: 'Consistent brand growth + priority turnaround' },
      { tag: 'ANNUAL STUDIO PARTNER', price: cur === 'USD' ? '$2,300' : '₹ 1,50,000 /-', sub: 'Full-year production lock · Maximum savings' }
    ];
    const tw = (W - 152 - 60) / 3;
    tiers.forEach((tr, idx) => {
      const tx = 106 + idx * tw;
      if (idx > 0) {
        ctx.strokeStyle = pal.hairline;
        ctx.beginPath();
        ctx.moveTo(tx - 16, bandY + 58);
        ctx.lineTo(tx - 16, bandY + 188);
        ctx.stroke();
      }
      ctx.fillStyle = pal.muted;
      ctx.font = '700 13px "JetBrains Mono", monospace';
      ctx.fillText(tr.tag, tx, bandY + 78);

      ctx.fillStyle = pal.ink;
      ctx.font = '700 32px "JetBrains Mono", monospace';
      ctx.fillText(tr.price, tx, bandY + 124);

      ctx.fillStyle = pal.muted;
      ctx.font = '400 14.5px Inter, sans-serif';
      const wLines = wrapTextLines(ctx, tr.sub, tw - 30);
      wLines.slice(0, 2).forEach((ln, li) => ctx.fillText(ln, tx, bandY + 154 + li * 20));
    });

    drawRateCardFooter(ctx, W, H, pal, cfg, '60% ADVANCE BOOKING REQUIRED · PAGE 01 OF 02 — TURN PAGE FOR CLIENT WORKFLOW & TERMS →');
    return canvas;
  }

  function drawRateCardPage2(cfg, options) {
    const W = 1240;
    const H = 1754;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const opts = options || {};
    const pal = rateCardPalette(opts.mode || 'atelier');

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, W, H);

    drawRateCardMasthead(
      ctx, W, pal, cfg, '02 / 02',
      'VZONED CLIENT EXPERIENCE · HOW WE WORK',
      'FROM FIRST BRIEF TO FINAL 4K MASTER',
      'Transparent production architecture designed so brands always know exact deliverables, milestones, review gates, and delivery timelines.'
    );

    const stages = [
      {
        num: '01',
        tag: 'DAY 01 · ALIGNMENT & CREATIVE BRIEF',
        title: 'Discovery, Hook Strategy & Visual Moodboard',
        detail: 'Before editing begins, we lock target audience pacing hooks, visual references, color tone, aspect ratios (9:16, 4:5, 16:9), and exact deliverables.'
      },
      {
        num: '02',
        tag: 'SLOT CONFIRMATION · 60% STUDIO ADVANCE',
        title: 'Calendar Lock & Structured Project Onboarding',
        detail: 'Upon quote sign-off and 60% booking advance, dedicated studio dates are reserved on the priority tracker with clear target dates.'
      },
      {
        num: '03',
        tag: 'PRODUCTION SPRINT · CORE CRAFT',
        title: 'Narrative Edit, Motion Design, 3D CGI or AI Lab',
        detail: 'Speed-ramped A/B cut assembly, Blender 3D simulation or Google Flow keyframes, branded kinetic typography, and bespoke studio SFX layering.'
      },
      {
        num: '04',
        tag: 'REVIEW LOOP · PRECISION REFINEMENT',
        title: 'Time-Coded Preview & Structured Revisions',
        detail: 'Private review links keep revision notes timestamped and organized so your included revision rounds wrap cleanly with zero back-and-forth delays.'
      },
      {
        num: '05',
        tag: 'MASTERING & RELEASE · 40% BALANCE',
        title: 'Color Grade, Audio LUFS Mix & Final 4K Delivery',
        detail: 'Final Rec.709 / stylized grade, normalized audio mastering, and multi-format clean exports delivered immediately upon remaining 40% settlement.'
      }
    ];

    // Vertical Process Spine
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(118, 290);
    ctx.lineTo(118, 980);
    ctx.stroke();

    let sy = 250;
    stages.forEach((st) => {
      roundedRect(ctx, 184, sy, W - 260, 146, 18);
      ctx.fillStyle = pal.cardBg;
      ctx.fill();
      ctx.strokeStyle = pal.hairline;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Node Circle on Spine
      ctx.beginPath();
      ctx.arc(118, sy + 72, 30, 0, Math.PI * 2);
      ctx.fillStyle = pal.accent;
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 20px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(st.num, 118, sy + 79);
      ctx.textAlign = 'left';

      ctx.fillStyle = pal.accent;
      ctx.font = '700 13px "JetBrains Mono", monospace';
      ctx.fillText(st.tag, 218, sy + 36);

      ctx.fillStyle = pal.ink;
      ctx.font = '700 22px Inter, sans-serif';
      ctx.fillText(st.title, 218, sy + 68);

      ctx.fillStyle = pal.muted;
      ctx.font = '400 16px Inter, sans-serif';
      const dLines = wrapTextLines(ctx, st.detail, W - 336);
      dLines.slice(0, 2).forEach((ln, li) => ctx.fillText(ln, 218, sy + 98 + li * 24));

      sy += 166;
    });

    // Bottom 2 Architectural Guide Cards
    const cardY = 1118;
    const cardW = 524;

    roundedRect(ctx, 76, cardY, cardW, 384, 20);
    ctx.fillStyle = pal.cardBg;
    ctx.fill();
    ctx.strokeStyle = pal.hairline;
    ctx.stroke();

    ctx.fillStyle = pal.accent;
    ctx.font = '700 14px "JetBrains Mono", monospace';
    ctx.fillText('CLIENT ONBOARDING · HOW TO PREPARE', 108, cardY + 42);
    ctx.fillStyle = pal.ink;
    ctx.font = '700 22px Inter, sans-serif';
    ctx.fillText('4 Things That Make Projects Fly', 108, cardY + 76);

    const onboard = [
      ['1. Footage Link', 'Share Google Drive / Frame.io folder sorted by shots or dates.'],
      ['2. Brand Kit', 'Vector logo (SVG/PNG), brand fonts, and official hex colors.'],
      ['3. Visual Benchmark', '1–2 reference reels or posters showing the desired energy.'],
      ['4. Launch Window', 'Target go-live date & aspect ratios (9:16, 4:5, 16:9).']
    ];
    onboard.forEach(([k, v], idx) => {
      const oy = cardY + 122 + idx * 62;
      ctx.fillStyle = pal.accentSoft;
      ctx.font = '700 16px Inter, sans-serif';
      ctx.fillText(k, 108, oy);
      ctx.fillStyle = pal.muted;
      ctx.font = '400 14.5px Inter, sans-serif';
      const ls = wrapTextLines(ctx, v, cardW - 68);
      ls.slice(0, 2).forEach((ln, li) => ctx.fillText(ln, 108, oy + 22 + li * 19));
    });

    roundedRect(ctx, 640, cardY, cardW, 384, 20);
    ctx.fillStyle = pal.highlightBg;
    ctx.fill();
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.fillStyle = pal.accent;
    ctx.font = '700 14px "JetBrains Mono", monospace';
    ctx.fillText('BOOKING POLICY · TERMS & SLA', 672, cardY + 42);
    ctx.fillStyle = pal.ink;
    ctx.font = '700 22px Inter, sans-serif';
    ctx.fillText('Clear Terms & Production SLA', 672, cardY + 76);

    const terms = [
      ['Payment Split', '60% Advance payment required to begin; 40% before final master delivery.'],
      ['Standard Speed', 'Reels & Social Art in 3–4 working days; Full Films / Podcasts 5–8 days.'],
      ['Revisions', 'Feedback consolidated per round. Extra rounds billed at listed package rate.'],
      ['Custom Campaigns', 'Need mixed Reels + CGI + Branding? Request a custom bundled quote.']
    ];
    terms.forEach(([k, v], idx) => {
      const ty = cardY + 122 + idx * 62;
      ctx.fillStyle = pal.ink;
      ctx.font = '700 16px Inter, sans-serif';
      ctx.fillText(k, 672, ty);
      ctx.fillStyle = pal.muted;
      ctx.font = '400 14.5px Inter, sans-serif';
      const ls = wrapTextLines(ctx, v, cardW - 68);
      ls.slice(0, 2).forEach((ln, li) => ctx.fillText(ln, 672, ty + 22 + li * 19));
    });

    // Bottom Invitation Banner
    roundedRect(ctx, 76, 1532, W - 152, 92, 18);
    ctx.fillStyle = pal.cardBg;
    ctx.fill();
    ctx.strokeStyle = pal.hairline;
    ctx.stroke();

    ctx.fillStyle = pal.ink;
    ctx.font = '700 21px Inter, sans-serif';
    ctx.fillText('Ready to lock your next reel, campaign, or monthly retainer?', 110, 1572);
    ctx.fillStyle = pal.muted;
    ctx.font = '400 16px Inter, sans-serif';
    ctx.fillText('Message on WhatsApp (+91-9575091584 / +91-9303731642) or email patilvaibhav5619@gmail.com for a tailored project proposal.', 110, 1602);

    drawRateCardFooter(ctx, W, H, pal, cfg, 'VZONED · TURNING VISIONS — DESIGNED FOR BRAND CLARITY & HIGH RETENTION');
    return canvas;
  }

  async function downloadRateCardPdf(studioConfig, options) {
    await ensureBrandLogoLoaded();
    const cfg = studioConfig || {};
    const opts = options || { mode: 'atelier', currency: 'INR' };
    const p1 = drawRateCardPage1(cfg, opts);
    const p2 = drawRateCardPage2(cfg, opts);
    const blob = buildPdfBlobFromCanvases([p1, p2]);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'VZONED-Studio-Rate-Card-2026-' + ((opts.mode || 'atelier') === 'noir' ? 'Noir' : 'Editorial') + '.pdf';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    return blob;
  }

  async function downloadPdfDocument(doc, studioConfig) {
    await ensureBrandLogoLoaded();
    const page1 = drawDocPage1(doc, studioConfig || {});
    const pages = [page1];
    if (doc.includePipelinePage === true || (doc.includePipelinePage !== false && (doc.docType === 'Quotation' || doc.templateStyle === 'pipeline-quote'))) {
      pages.push(drawPipelinePage2(doc, studioConfig || {}));
    }
    const blob = buildPdfBlobFromCanvases(pages);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = (doc.docId || 'VZONED-Document') + '.pdf';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    return blob;
  }

  function toCsvCell(val) {
    const s = typeof val === 'object' && val !== null ? JSON.stringify(val) : String(val ?? '');
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function downloadCsvFile(filename, headers, rows) {
    const lines = [headers.map(toCsvCell).join(',')];
    rows.forEach((r) => lines.push(headers.map((h) => toCsvCell(r[h])).join(',')));
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
  }

  global.VZPdfEngine = {
    DEFAULT_VIDEO_PIPELINES,
    STUDIO_PRESET_PACKAGES,
    QUOTE_TEMPLATES,
    PORTFOLIO_CLIENTS,
    formatMoney,
    computeDocTotals,
    lineAmountForItem,
    buildDeliverablesSummaryLines,
    buildPdfBlobFromCanvases,
    downloadPdfDocument,
    downloadRateCardPdf,
    downloadCsvFile
  };
  global.VZSheetsBridge = VZSheetsBridge;
})(window);
