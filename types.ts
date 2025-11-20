export interface ParsedReservation {
  tourName: string;
  option: string | null;
  reservationCode: string;
  passengerName: string;
  totalPassengers: number;
  adultCount: number;
  childrenCount: number;
  infantCount: number;
  dateTime: string;
  pickupLocation: string | null;
}

export interface InputFormProps {
  onProcess: (text: string) => void;
  isLoading: boolean;
  onClear: () => void;
}

export interface ResultDisplayProps {
  data: ParsedReservation | null;
  isLoading: boolean;
  onClear: () => void;
}