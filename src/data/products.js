export const products = [
  {
    slug: 'creatoraudit',
    name: 'CreatorAudit',
    tagline: 'Know what any creator is actually worth',
    description:
      'Audit any YouTube or Instagram creator in seconds engagement, audience quality, fake follower signals and a fair rate range, all from official APIs. Creators get a shareable media kit with a data-backed rate card. First audit is free.',
    url: 'https://creatoraudit.app',
    aiTag: 'AI-powered',
    tools: [
      {
        name: 'Engagement Rate Calculator',
        description: 'See any YouTube channel\'s engagement rate and trend, compared with channels of a similar size.',
        url: 'https://creatoraudit.app/tools/youtube-engagement-rate-calculator',
      },
      {
        name: 'Sponsorship Rate Calculator',
        description: 'Find out what to charge for a sponsored video based on subscribers, engagement and niche.',
        url: 'https://creatoraudit.app/tools/youtube-rate-calculator',
      },
      {
        name: 'Audience Quality Checker',
        description: 'Spot unusual engagement, subscriber spikes and low comment ratios using official YouTube data.',
        url: 'https://creatoraudit.app/tools/youtube-audience-quality-checker',
      },
      {
        name: 'Media Kit Generator',
        description: 'Enter a channel and get a shareable kit with subscribers, average views, engagement and rate range.',
        url: 'https://creatoraudit.app/tools/free-youtube-media-kit-generator',
      },
    ],
    features: [
      {
        title: 'Influencer audits from official APIs',
        description:
          'Live data from the YouTube Data API and Instagram Business Discovery API engagement scored against the creator\'s tier, posting consistency, and audience quality. No scrapers, no stale databases.',
      },
      {
        title: 'Fair rate ranges',
        description:
          'A CPM-anchored rate range adjusted for niche, platform and format dedicated video, integration, Shorts/Reels or Stories — so brands and creators negotiate from the same numbers.',
      },
      {
        title: 'Media kits with a Verified Owner badge',
        description:
          'Creators generate a shareable media kit in one click. Connect YouTube via OAuth to earn a Verified Owner badge and share real analytics like watch time and audience countries.',
      },
    ],
  },
  {
    slug: 'vlog-editor-agent',
    name: 'Vlog Editor Agent',
    tagline: 'Raw footage in, finished YouTube vlog out',
    description:
      'An open-source AI agent kit that turns your coding agent into a vlog editor. Use Claude Code, Codex or any agent that can run shell commands and look at images. Drop in your footage and get back an edited vlog with titles, chapters and thumbnail frames. Video processing runs on your own machine, and the AI sees only small preview images.',
    url: 'https://github.com/rockeykotwal/vlog-editor-agent',
    launchLabel: 'View on GitHub',
    aiTag: 'AI + Agentic',
    features: [
      {
        title: 'Bring your own AI agent',
        description:
          'Works with Claude Code, Codex or another agent that can run shell commands and view images. Clone the repo, run setup, and ask it to edit your video. Built for Mac; Linux mostly works.',
      },
      {
        title: 'A finished edit, not just cuts',
        description:
          'A highlight hook, chapter titles, cuts that land between sentences, colour boost, mood music and YouTube-ready loudness, plus title options, description, tags and thumbnail frames.',
      },
      {
        title: 'Your footage stays yours',
        description:
          'Rendering and transcription run locally with FFmpeg and Whisper. Raw files are never modified, there are no watermarks, and you can ask for a preview to approve before the final render.',
      },
    ],
  },
  {
    slug: 'backend-friend',
    name: 'Backend Friend',
    tagline: 'Catch what\'s killing your database before it kills your app',
    description:
      'An AI-powered ORM query analyzer that finds N+1 problems, missing indexes, and overfetching across every major backend language and database and gives you back the fixed ORM code and migration script, ready to paste. Not a SQL explanation. The actual fix.',
    url: 'https://backend-friend.rockeykotwal.in',
    github: 'https://github.com/rockeykotwal/backend-friend',
    aiTag: 'AI + Agentic',
    features: [
      {
        title: 'ORM-level fix, not just a SQL/No SQL diagnosis',
        description:
          'Paste your ORM query and schema — get a severity badge, the exact SQL being generated under the hood, corrected ORM code in your language, and a migration script if indexes are needed. No manual translation from SQL back to your codebase.',
      },
      {
        title: 'Agentic codebase scan',
        description:
          'Paste a GitHub repo URL or upload a local folder — the agent scans every file, finds every ORM query, analyses them all, and returns a ranked issue list with the most critical problems first.',
      },
      {
        title: 'Voice input + execution plan visual',
        description:
          'Describe your query problem out loud via voice transcription, or generate a before/after execution plan diagram to see exactly what the fix changes at the database level.',
      },
    ]
  },
  {
    slug: 'bot-workflows',
    name: 'Bot Workflows',
    tagline: 'AI pull request reviews in under 2 minutes of setup',
    description:
      'A reusable GitHub Actions workflow that reviews every pull request with AI. Add one YAML file and a free Gemini key the bot reads the diff, detects your stack, and posts a summary plus inline fix suggestions. Never blocks a PR on failure.',
    url: 'https://github.com/rockeykotwal/bot-workflows',
    launchLabel: 'View on GitHub',
    aiTag: 'AI-powered',
    features: [
      {
        title: 'Drop-in GitHub Actions workflow',
        description:
          'No fork, no code, no infrastructure. Your repo calls the shared workflow directly — open a PR and the review lands within about a minute.',
      },
      {
        title: 'Bring your own model',
        description:
          'Gemini (free), OpenAI, Anthropic, or a self-hosted Ollama server. Silently skips if the provider is down or rate-limited.',
      },
      {
        title: 'Knows your project rules',
        description:
          'Add a PROJECT_CONTEXT.md and the bot applies your architecture patterns and standards. Optionally block merges on high-severity findings.',
      },
    ],
  },
  {
    slug: 'tipjar',
    name: 'TipJar',
    tagline: 'One-tap UPI tips for my AI coding subscription',
    description:
      'A one-page site where supporters can send small tips to help fund my AI coding assistant subscription. Pick an amount, scan a UPI QR code or tap pay done. A live progress bar tracks the month\'s $20 goal.',
    url: 'https://tipjar.rockeykotwal.in',
    github: 'https://github.com/rockeykotwal/tipjar',
    features: [
      {
        title: 'One-tap UPI payments',
        description:
          'Preset amounts ($1, $3, $5, $10) or custom — generates a QR code for GPay, PhonePe, Paytm or any UPI app, with rupee equivalent shown automatically.',
      },
      {
        title: 'Live progress bar',
        description:
          'Shows how close the monthly $20 goal is in real time so every supporter knows their tip counts.',
      },
      {
        title: 'Auto rupee conversion',
        description:
          'Dollar amounts convert to INR automatically — no mental math, no friction.',
      },
    ]
  },
  {
    slug: 'upcheck',
    name: 'UpCheck',
    tagline: 'Know about outages before your users do',
    description:
      'A real-time status dashboard that monitors developer tools like GitHub, Stripe, Cloudflare and Vercel, plus any custom links you add. Checks every few minutes, keeps full incident history, and generates AI summaries of ongoing outages.',
    url: 'https://upcheck.rockeykotwal.in',
    github: 'https://github.com/rockeykotwal/upcheck-web',
    deploymentPaused: true,
    aiTag: 'AI-powered',
    features: [
      {
        title: 'Live monitoring for any link',
        description:
          'Track popular services out of the box or add your own URLs — color-coded status badges, search, and per-service incident timelines.',
      },
      {
        title: 'One-click AI incident summaries',
        description:
          'Reads recent status history and explains what\'s happening in plain English. Switch between Gemini, OpenAI, Claude or a local Ollama model.',
      },
      {
        title: 'Full incident history',
        description:
          'Every status change is logged so you can spot patterns and report to your team with confidence.',
      },
    ],
  },
]
