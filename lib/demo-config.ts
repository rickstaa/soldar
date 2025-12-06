// Centralized demo endpoints and placeholders for the example app.
export const demoConfig = {
  apiBase: "https://api.name.io",
  ingestPrefix: "rtmp://demo.name.io",
  assetBase: "https://assets.name.io",
  webhookBase: "https://demo.name.io",
  apiKeyEnvVar: "NAME_API_KEY",
};

export const demoDefaults = {
  sourceUrl: `${demoConfig.ingestPrefix}/live/studio-42`,
  assetUrl: `${demoConfig.assetBase}/reference/body-mesh.glb`,
  webhookUrl: `${demoConfig.webhookBase}/hooks/mesh-events`,
};
