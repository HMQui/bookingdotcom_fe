export type SeatStatus = "AVAILABLE" | "RESERVING" | "BOOKED";

export interface Seat {
  id: string;
  seatCode: string;
  price: number;
  status: SeatStatus;
  version: number;
}

export interface GetSeatsByEventData {
  totalTickets: number;
  priceTypes: Record<string, number>[];
  seats: Seat[];
}

export interface GetSeatsByEventResponse {
  success: boolean;
  message: string;
  data: GetSeatsByEventData;
}
