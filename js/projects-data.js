window.PORTFOLIO_PROJECTS = {
  stemsolo: {
    id: "stemsolo",
    name: "StemSolo",
    tagline: "On-Device AI Stem Separator, Studio Mixer & Sing-Along Studio",
    category: "flagship",
    categoryLabel: "Flagship Android · On-Device ML & Audio DSP",
    repoUrl: "https://github.com/toby1907/StemSolo",
    summary:
      "A 100% offline Android audio workstation built with Kotlin, Jetpack Compose, and Material 3. Imports local songs (MP3, WAV, M4A, FLAC, OGG) and isolates Drums, Bass, Other, and Vocals directly on-device with zero servers, zero subscriptions, and zero FFmpeg bloat.",
    screens: [
      {
        label: "Studio Mixer",
        src: "assets/projects/stemsolo-mixer.jpg",
        alt: "StemSolo 4-stem audio mixer and waveform studio interface"
      }
    ],
    highlights: [
      "Bundled pure-TFLite 4-stem and 2-stem Spleeter neural models running on multi-core XNNPACK FP32 SIMD.",
      "Zero-OOM streaming pipeline (~28 MB constant heap) decoding via MediaExtractor + MediaCodec directly to disk-backed PCM.",
      "8-stage real-time studio vocal FX chain (4-band EQ, 6.8 kHz split-band de-esser, optical compressor, stereo doubler, plate reverb, sidechain glue) plus 3-band Master EQ.",
      "Foreground Media & Separation Service with Android 13–16 lockscreen controls, audio focus handling, synced karaoke lyrics, and 40 JVM unit tests."
    ],
    tech: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "TensorFlow Lite",
      "XNNPACK SIMD",
      "AudioTrack DSP",
      "MediaCodec",
      "Foreground Service"
    ],
    architecture: [
      {
        layer: "ML & Signal Processing",
        detail:
          "Precomputed Float32 packed stereo FFT, off-heap Direct ByteBuffer I/O, Wiener soft masking, and 64 KB sliding overlap-add rings."
      },
      {
        layer: "Real-Time Audio Engine",
        detail:
          "Single-thread serialized lockstep AudioTrack mixer with 18-segment VU meters, sample-exact A-B loops, pitch-locked tempo, and 5-take overdub vocal recording."
      },
      {
        layer: "Persistence & Export",
        detail:
          "AAC .m4a library compression (~10x smaller than raw PCM), Storage Access Framework export to 192 kbps M4A or 16-bit lossless WAV, and FileProvider sharing."
      }
    ],
    modules: [
      "TFLiteStemSeparatorEngine.kt",
      "Fft.kt",
      "StemAudioPlayer.kt",
      "VocalFxProcessor.kt",
      "MasterEqProcessor.kt",
      "StemSoloService.kt",
      "AudioExporter.kt"
    ]
  },

  jorie: {
    id: "jorie",
    name: "Jorie (VoiceJournal)",
    tagline: "Private Offline Voice & Rich-Text Journal for Android",
    category: "flagship",
    categoryLabel: "Flagship Android · Offline-First Architecture",
    repoUrl: "https://github.com/toby1907/VoiceJournal",
    summary:
      "A calm, private, offline-first journaling app (com.toby1907.jorie) pairing a tactile rich-text notebook editor with inline voice memo recording, freehand sketching, visual calendar agendas, and clean PDF/Markdown export.",
    screens: [
      {
        label: "Notes Feed",
        src: "assets/projects/jorie-home.png",
        alt: "Jorie home notes feed showing voice duration badges and filter chips"
      },
      {
        label: "Notebook Editor",
        src: "assets/projects/jorie-editor.png",
        alt: "Jorie rich-text notebook editor with formatting and voice attachments"
      },
      {
        label: "Calendar Agenda",
        src: "assets/projects/jorie-calendar.png",
        alt: "Jorie visual monthly calendar view and daily journal agenda"
      }
    ],
    highlights: [
      "Tactile rich-text & HTML/Markdown notebook editor powered by compose-rich-editor with lined/plain paper styles and freehand canvas annotations.",
      "Inline voice memo capture via MediaRecorder with a persistent top-bar audio player supporting seek, +/-5s skip, and 1x–2x playback speed.",
      "Privacy-first local architecture with PIN lock protection, folders, tags, favorites, instant search, and zero external accounts.",
      "Multi-format export (PDF, TXT, Markdown, HTML, Voice Audio) plus an opt-in offline public-domain parallel Bible companion."
    ],
    tech: [
      "Kotlin",
      "Jetpack Compose",
      "Dagger Hilt",
      "Room",
      "DataStore",
      "MediaRecorder",
      "Compose Rich Editor"
    ],
    architecture: [
      {
        layer: "Presentation & Editor Canvas",
        detail:
          "Jetpack Compose UI with custom rich-text toolbar, draggable/resizable photo layouts, quick-filter chips (All, Voice, Photos, Favorites), and Material 3 navigation."
      },
      {
        layer: "State & Dependency Graph",
        detail:
          "Unidirectional state management with lifecycle-aware ViewModels and Dagger Hilt dependency injection across note, media, and calendar features."
      },
      {
        layer: "Local Storage & Export",
        detail:
          "Room relational persistence for entries, folders, and audio attachments, Jetpack DataStore for user preferences/PIN state, and native PDF/HTML export pipeline."
      }
    ],
    modules: [
      "compose-rich-editor",
      "Room Database",
      "Dagger Hilt DI",
      "MediaRecorder Engine",
      "DataStore Preferences",
      "PDF / Markdown Exporter"
    ]
  },

  str3ky: {
    id: "str3ky",
    name: "Str3ky",
    tagline: "Structured Focus Sessions, Habit Streaks & Achievement System",
    category: "flagship",
    categoryLabel: "Flagship Android · Productivity & Background Systems",
    repoUrl: "https://github.com/toby1907/Str3ky",
    summary:
      "A habit-building and time management Android application engineered to keep users consistent through timed focus sessions, scheduled alarm reminders, streak analytics, and milestone trophies.",
    screens: [
      {
        label: "Challenges",
        src: "assets/projects/str3ky-home.jpg",
        alt: "Str3ky active challenges dashboard and daily streak progress"
      },
      {
        label: "Focus Session",
        src: "assets/projects/str3ky-focus.jpg",
        alt: "Str3ky timed focus session countdown screen"
      },
      {
        label: "Achievements",
        src: "assets/projects/str3ky-achievements.jpg",
        alt: "Str3ky unlocked streak and focus hour achievement trophies"
      }
    ],
    highlights: [
      "Structured challenge creation and timed focus sessions tracking daily completion percentages and cumulative focus hours.",
      "Reliable reminder scheduling powered by Android BroadcastReceiver and NotificationCompat for timely session nudges.",
      "Room database with production migration strategy storing goals, longest streaks, total focus hours, and achievement unlock state.",
      "Expressive dark-mode Material UI enhanced with DotLottie milestone celebrations and asynchronous DataStore preferences."
    ],
    tech: [
      "Kotlin",
      "Jetpack Compose",
      "Dagger Hilt",
      "Room",
      "DataStore",
      "BroadcastReceiver",
      "NotificationCompat",
      "Lottie"
    ],
    architecture: [
      {
        layer: "UI & Celebrations",
        detail:
          "Declarative Jetpack Compose screens for Active Challenges, Focus Setup, Live Session Timer, and Trophy Cabinet with Lottie animations."
      },
      {
        layer: "System Scheduling",
        detail:
          "BroadcastReceiver alarm receivers and NotificationCompat channels ensuring focus reminders fire reliably even when the app is closed."
      },
      {
        layer: "Persistence Layer",
        detail:
          "Room DAOs and versioned migrations preserving streak history, daily logs, and cumulative focus metrics alongside Jetpack DataStore."
      }
    ],
    modules: [
      "Challenge & Streak Engine",
      "Focus Timer ViewModel",
      "Alarm BroadcastReceiver",
      "NotificationCompat Channels",
      "Room Migrations",
      "DotLottie Milestones"
    ]
  },

  bitebuddy: {
    id: "bitebuddy",
    name: "BiteBuddy",
    tagline: "Cross-Platform Recipe Discovery App (KMP + Compose Multiplatform)",
    category: "kmp",
    categoryLabel: "Kotlin Multiplatform · Android, iOS, Desktop & Web",
    repoUrl: "https://github.com/toby1907/BiteBuddy",
    summary:
      "A Kotlin Multiplatform and Compose Multiplatform recipe discovery app sharing UI, navigation, networking, dependency injection, and local caching across Android, iOS, Desktop, and Kotlin/Wasm Web.",
    screens: [
      {
        label: "Explore Recipes",
        src: "assets/projects/bitebuddy-home.jpg",
        alt: "BiteBuddy Compose Multiplatform recipe discovery interface"
      }
    ],
    highlights: [
      "Single shared Compose Multiplatform UI and navigation graph inside commonMain targeting Android, iOS, Desktop, and Wasm.",
      "Clean Architecture separation across common, feed, and recipe detail features with dedicated local and remote data sources.",
      "Cross-platform DI via Koin modules (NetworkModule, CacheModule, DataModule, ViewModelModule) and platform-specific DatabaseFactory bindings.",
      "Offline recipe caching and favorites persistence with Multiplatform Settings and custom database entity mappers."
    ],
    tech: [
      "Kotlin Multiplatform",
      "Compose Multiplatform",
      "Koin DI",
      "Ktor Client",
      "Local Cache DB",
      "Clean Architecture"
    ],
    architecture: [
      {
        layer: "Shared UI & Design System",
        detail:
          "Unified Material theme, AppNavHost, and reusable Loader/ErrorContent components compiled natively across platforms."
      },
      {
        layer: "Multiplatform DI & Data",
        detail:
          "Koin dependency graph wiring RemoteDataSource (HttpClient) and LocalDataSource (RecipeDao / FavoriteRecipeDao) behind repository interfaces."
      },
      {
        layer: "Platform Expect/Actual",
        detail:
          "Platform-specific DatabaseFactory and MultiplatformSettingsFactory implementations cleanly isolated in androidMain and iosMain."
      }
    ],
    modules: [
      "AppNavHost.kt",
      "Koin.kt",
      "DatabaseFactory.kt",
      "RecipeDetailRepositoryImpl.kt",
      "FavoriteRecipeDao.kt",
      "MultiplatformSettingsFactory.android.kt"
    ]
  },

  whatsappclonei: {
    id: "whatsappclonei",
    name: "WhatsappClonei",
    tagline: "Real-Time Messaging & 24-Hour Ephemeral Media Status Client",
    category: "realtime",
    categoryLabel: "Android · Firebase & Media3 Streaming",
    repoUrl: "https://github.com/toby1907/WhatsappClonei",
    summary:
      "A modern Android messaging client built with Jetpack Compose and Firebase, implementing phone number verification, real-time chat sync, and 24-hour expiring text, photo, and video status stories.",
    screens: [
      {
        label: "Chats Home",
        src: "assets/projects/whatsapp-home.jpg",
        alt: "WhatsappClonei home chat list screen"
      },
      {
        label: "Chat Thread",
        src: "assets/projects/whatsapp-chat.jpg",
        alt: "WhatsappClonei real-time messaging chat screen"
      },
      {
        label: "Status Feed",
        src: "assets/projects/whatsapp-status.jpg",
        alt: "WhatsappClonei 24-hour status updates feed"
      }
    ],
    highlights: [
      "End-to-end phone authentication flow with OTP code verification powered by Firebase Authentication.",
      "Real-time text messaging and live status synchronization across active devices.",
      "Rich status creation supporting text, images, and streaming video statuses via Firebase Storage, Media3 ExoPlayer, and Coil.",
      "Automatic 24-hour status expiration paired with Room local caching and Dagger Hilt dependency injection."
    ],
    tech: [
      "Kotlin",
      "Jetpack Compose",
      "Firebase Auth",
      "Firebase Storage",
      "Media3 ExoPlayer",
      "Dagger Hilt",
      "Room",
      "Coil"
    ],
    architecture: [
      {
        layer: "Auth & Real-Time Sync",
        detail:
          "Firebase Authentication phone OTP verification paired with live cloud data listeners for instant message and status delivery."
      },
      {
        layer: "Media Playback Pipeline",
        detail:
          "Firebase Storage uploads combined with Media3 ExoPlayer for smooth video status playback and Coil for memory-efficient image rendering."
      },
      {
        layer: "Offline Caching",
        detail:
          "Room persistence layer caching conversations locally alongside ViewModel state holders injected via Dagger Hilt."
      }
    ],
    modules: [
      "Firebase Phone Auth",
      "Real-Time Chat Engine",
      "24h Ephemeral Statuses",
      "Media3 ExoPlayer",
      "Room Local Cache",
      "Dagger Hilt Graph"
    ]
  },

  onlineshoppi: {
    id: "onlineshoppi",
    name: "OnlineShoppiStor2",
    tagline: "Native Android E-Commerce Storefront with Timbu Cloud API",
    category: "realtime",
    categoryLabel: "Android · REST API & Commerce UX",
    repoUrl: "https://github.com/toby1907/OnlineShoppiStor2",
    summary:
      "A native Kotlin e-commerce Android storefront consuming the Timbu Cloud API for dynamic product catalogs, detailed item browsing, cart state management, and smooth mobile shopping flows.",
    screens: [
      {
        label: "Storefront",
        src: "assets/projects/shoppi-store1.jpg",
        alt: "OnlineShoppiStor2 product catalog storefront screen"
      },
      {
        label: "Product Details",
        src: "assets/projects/shoppi-store2.jpg",
        alt: "OnlineShoppiStor2 product details and shopping view"
      }
    ],
    highlights: [
      "Consumes live catalog endpoints from the Timbu Cloud REST API with structured model deserialization and error states.",
      "Clean storefront browsing, product inspection, and shopping cart user journeys tailored for one-handed mobile use.",
      "Packaged and shipped as an installable Android APK release for rapid device testing."
    ],
    tech: [
      "Kotlin",
      "Android SDK",
      "Timbu REST API",
      "Gradle Kotlin DSL",
      "Mobile Commerce UX"
    ],
    architecture: [
      {
        layer: "Network & Catalog Layer",
        detail:
          "Typed REST client integrating with Timbu Cloud product endpoints for live pricing, imagery, and inventory details."
      },
      {
        layer: "Shopping UI Flow",
        detail:
          "Responsive Kotlin Android screens handling catalog grids, item detail inspection, and cart management."
      }
    ],
    modules: [
      "Timbu API Client",
      "Catalog Repository",
      "Product Detail Flow",
      "Cart State Management"
    ]
  }
};
