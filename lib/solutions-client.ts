import {
  heroSolutions,
  listedSolutions,
  navSolutions,
  solutionsRegistry,
  type SolutionEntry,
} from "@/data/solutions";

export type { SolutionEntry };

const mockDelay = (ms = 120) => new Promise((resolve) => setTimeout(resolve, ms));

// Tiny data-access wrapper so we can later swap to a real API/fetch without touching callers.
export const solutionsClient = {
  all: (): SolutionEntry[] => solutionsRegistry,
  listed: (): SolutionEntry[] => listedSolutions,
  nav: (): SolutionEntry[] => navSolutions,
  hero: (): SolutionEntry[] => heroSolutions,
  findById: (id: string): SolutionEntry | null =>
    solutionsRegistry.find((item) => item.id === id) ?? null,
  // Async-friendly mock methods for future API integration.
  fetchAll: async (): Promise<SolutionEntry[]> => {
    await mockDelay();
    return solutionsRegistry;
  },
  fetchListed: async (): Promise<SolutionEntry[]> => {
    await mockDelay();
    return listedSolutions;
  },
  fetchById: async (id: string): Promise<SolutionEntry | null> => {
    await mockDelay();
    return solutionsClient.findById(id);
  },
};
