import type { EventLayoutData } from "../event/event.types";

export const layoutApi = {
  getEventLayout: async (url: string): Promise<EventLayoutData> => {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(
          `Failed to fetch layout data. Status: ${response.status}`,
        );
      }

      return await response.json();
    } catch (error) {
      console.error("Error fetching layout:", error);
      throw error;
    }
  },
};
