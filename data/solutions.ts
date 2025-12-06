export type SolutionEntry = {
  id: string;
  title: string;
  description: string;
  endpoint: string;
  type:
    | "audio-to-text"
    | "video-to-text"
    | "audio-to-audio"
    | "video-to-audio"
    | "video-to-video"
    | "text-to-image"
    | "text-to-text"
    | "other";
  group: "realtime" | "async" | "other";
  tags?: string[];
  image?: string; // Can be a local /public path or full URL
  status?: "available" | "coming-soon";
  navFeatured?: boolean;
  heroFeatured?: boolean;
  listed?: boolean;
  navOrder?: number;
  partner?: string;
};

export const solutionsRegistry: SolutionEntry[] = [
  {
    id: "transcription",
    title: "Live transcription",
    description: "Low-latency speech-to-text with diarization and language detection.",
    endpoint: "/api/solutions/transcription",
    type: "audio-to-text",
    group: "realtime",
    tags: ["realtime", "low-latency"],
    status: "coming-soon",
    navFeatured: false,
    heroFeatured: true,
    listed: true,
    image: "https://t4.ftcdn.net/jpg/03/27/36/95/360_F_327369570_CAxxxHHLvjk6IJ3wGi1kuW6WTtqjaMpc.jpg",
  },
  {
    id: "video-understanding",
    title: "Video understanding",
    description: "Embeddings, shot detection, and content tags for live video.",
    endpoint: "/api/solutions/video-understanding",
    type: "video-to-text",
    group: "realtime",
    tags: ["embeddings", "shots"],
    status: "coming-soon",
    navFeatured: true,
    navOrder: 3,
    heroFeatured: true,
    listed: true,
    image: "https://i0.wp.com/neptune.ai/wp-content/uploads/2022/08/sample-image-with-main-objects-detected-using-YOLO-v11-model.png?resize=800%2C539&ssl=1"
  },
  {
    id: "audio-enhancement",
    title: "Audio enhancement",
    description: "Noise suppression and gain control for real-time streams.",
    endpoint: "/api/solutions/audio-enhancement",
    type: "audio-to-audio",
    group: "realtime",
    tags: ["denoise", "gain"],
    status: "coming-soon",
    navFeatured: false,
    listed: true,
    image: "https://cdn.pixabay.com/video/2020/04/25/37169-412292855_tiny.jpg",
  },
  {
    id: "transcoding",
    title: "Transcoding",
    description: "Multi-format, streaming-ready outputs at scale.",
    endpoint: "/api/solutions/transcoding",
    type: "video-to-video",
    group: "realtime",
    partner: "Frameworks",
    tags: ["multi-format", "streaming"],
    status: "coming-soon",
    navFeatured: true,
    navOrder: 1,
    listed: false,
    image: "https://cdn.pixabay.com/video/2017/11/12/12902-242487547_tiny.jpg",
  },
  {
    id: "audio-understanding",
    title: "Audio understanding",
    description: "Embeddings, event detection, and semantic tags.",
    endpoint: "/api/solutions/audio-understanding",
    type: "audio-to-text",
    group: "realtime",
    tags: ["embeddings", "events"],
    status: "coming-soon",
    navFeatured: true,
    navOrder: 4,
    listed: false,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxaXlSFFho9f9zgu9NgpVr4DQiHi_V5jkYvw&s"
  },
  {
    id: "video-augmentation",
    title: "Video augmentation",
    description: "Filters, overlays, and generative effects.",
    endpoint: "/api/solutions/video-augmentation",
    type: "video-to-video",
    group: "realtime",
    partner: "Daydream",
    tags: ["filters", "effects"],
    status: "coming-soon",
    navFeatured: true,
    navOrder: 5,
    listed: false,
    image: "https://clips.t3.storage.dev/assets/1763493977479-6ccffce6.png",
  },
  {
    id: "llm",
    title: "LLM",
    description: "Batch summarization, prompting, and task orchestration for augmenting real-time outputs.",
    endpoint: "/api/solutions/llm",
    type: "text-to-text",
    group: "async",
    tags: ["llm", "batch", "summaries"],
    status: "available",
    partner: "Livepeer Cloud",
    navFeatured: false,
    listed: true,
    image: "https://news.mit.edu/sites/default/files/styles/news_article__image_gallery/public/images/202502/MIT-Semantic-Hub-01_0.jpg?itok=hS_bdkWr",
  },
];

export const navSolutions = solutionsRegistry
  .filter((item) => item.navFeatured)
  .sort((a, b) => {
    if (a.navOrder != null && b.navOrder != null) return a.navOrder - b.navOrder;
    if (a.navOrder != null) return -1;
    if (b.navOrder != null) return 1;
    return a.title.localeCompare(b.title);
  });
export const heroSolutions = solutionsRegistry.filter((item) => item.heroFeatured);
export const listedSolutions = solutionsRegistry
  .filter((item) => item.listed)
  .sort((a, b) => {
    const bucket = (s: SolutionEntry) => {
      const isAvailable = (s.status ?? "available") === "available";
      const hasPartner = Boolean(s.partner);
      if (isAvailable && !hasPartner) return 0;
      if (isAvailable && hasPartner) return 1;
      return 2; // coming-soon any
    };
    const ra = bucket(a);
    const rb = bucket(b);
    if (ra !== rb) return ra - rb;
    return a.title.localeCompare(b.title);
  });
