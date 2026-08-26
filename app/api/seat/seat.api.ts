import { api } from "../axios.conf";
import type { GetSeatsByEventResponse } from "./seat.types";

export const seatApi = {
  getSeatsByEventId: async (
    eventId: string,
  ): Promise<GetSeatsByEventResponse> => {
    const response = await api.get<GetSeatsByEventResponse>(
      `/seats/event/${eventId}`,
    );
    return response.data;
  },
};
