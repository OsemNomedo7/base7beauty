/* Tipos da tabela bookings (agendamentos persistidos) */
export type BookingStatus = "novo" | "contatado" | "concluido" | "cancelado";

export interface Booking {
  id: string;
  service_id: string | null;
  service_name: string;
  customer_name: string;
  customer_phone: string;
  attendance_type: "local" | "domicilio";
  address: string | null;
  booking_date: string;
  booking_time: string;
  notes: string | null;
  status: BookingStatus;
  created_at: string;
  updated_at: string;
}
