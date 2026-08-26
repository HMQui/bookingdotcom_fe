import { api } from "../axios.conf";
import type { GetEventDetailResponse } from "./event.types";

export const eventApi = {
  getEventDetail: async (id: string): Promise<GetEventDetailResponse> => {
    const response = await api.get<GetEventDetailResponse>(`/events/${id}`);
    return response.data;
  },
};
