export type FeatureItem = {
  id: string;
  title: string;
  description: string;
};

export const featureItems: FeatureItem[] = [
  {
    id: "real-time-media-native",
    title: "Real-time media native",
    description: "Low-latency infrastructure built for streams, frames, and waveforms—not generic tensors.",
  },
  {
    id: "blocks-not-black-boxes",
    title: "Blocks, not black boxes",
    description: "Swap and chain AI media blocks with transparent inputs, outputs, and controls.",
  },
  {
    id: "autoscaling-by-default",
    title: "Autoscaling by default",
    description: "Scales with stream volume automatically—no manual provisioning or warmups.",
  },
  {
    id: "decentralized-resilient",
    title: "Decentralized & resilient",
    description: "Runs on a distributed GPU network to stay performant and fault-tolerant.",
  },
];

export const pricingConfig = {
  baseRate: 0.08, // placeholder rate per 1,000 stream-seconds
  multipliers: {
    transcription: 1,
    "video-understanding": 2,
    "audio-enhancement": 1,
    llm: 0.5,
  } as Record<string, number>,
};
