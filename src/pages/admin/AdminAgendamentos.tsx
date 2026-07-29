/* Listagem de agendamentos de serviços recebidos via WhatsApp */
import { useBookings, useUpdateBookingStatus } from "@/hooks/useBookings";
import StatusSelect from "@/components/admin/StatusSelect";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";

const AdminAgendamentos = () => {
  const { data: bookings = [], isLoading } = useBookings();
  const updateStatus = useUpdateBookingStatus();

  return (
    <div>
      <h1 className="font-serif text-2xl font-semibold mb-6">Agendamentos</h1>

      {isLoading ? (
        <p className="text-muted-foreground text-sm">Carregando...</p>
      ) : (
        <div className="rounded-lg border border-border bg-background">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cliente</TableHead>
                <TableHead>Serviço</TableHead>
                <TableHead>Data/Horário</TableHead>
                <TableHead>Atendimento</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((booking) => (
                <TableRow key={booking.id}>
                  <TableCell>
                    <p className="font-medium">{booking.customer_name}</p>
                    <p className="text-xs text-muted-foreground">{booking.customer_phone}</p>
                  </TableCell>
                  <TableCell>{booking.service_name}</TableCell>
                  <TableCell className="text-sm">
                    {new Date(`${booking.booking_date}T${booking.booking_time}`).toLocaleString("pt-BR", {
                      dateStyle: "short",
                      timeStyle: "short",
                    })}
                  </TableCell>
                  <TableCell className="capitalize">{booking.attendance_type}</TableCell>
                  <TableCell>
                    <StatusSelect
                      value={booking.status}
                      onChange={(status) => updateStatus.mutate({ id: booking.id, status })}
                    />
                  </TableCell>
                </TableRow>
              ))}
              {bookings.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                    Nenhum agendamento recebido ainda.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
};

export default AdminAgendamentos;
