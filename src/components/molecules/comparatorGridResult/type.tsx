export interface DistributionData {
  room: number;
  guests: Array<{
    age: number;
    type: string;
    guestId: number;
  }>;
}

export interface ApiResponse {
  id: number;
  hotel: string;
  region: string;
  status: string;
  country: string;
  booking_type: string;
  search_timestamp: string;
  room_type: string;
  // ... otros campos
  distribution: DistributionData[];
  check_in: string;
  check_out: string;
  pension_type: string | null;
  // ... otros campos
}


export interface TransformedData {
  action: number;
  time: string;
  estado: string;
  hotel: string;
  local: string;
  pensao: string;
  reserva: string;
  checkinCheckout: string;
  distribuicao: string;
}
