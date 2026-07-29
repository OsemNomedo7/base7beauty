/* Select de status dos agendamentos */
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { BookingStatus } from "@/types/db";

const STATUS_LABELS: Record<BookingStatus, string> = {
  novo: "Novo",
  contatado: "Contatado",
  concluido: "Concluído",
  cancelado: "Cancelado",
};

interface StatusSelectProps {
  value: BookingStatus;
  onChange: (status: BookingStatus) => void;
}

const StatusSelect = ({ value, onChange }: StatusSelectProps) => (
  <Select value={value} onValueChange={(v) => onChange(v as BookingStatus)}>
    <SelectTrigger className="w-36 h-8 text-xs">
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      {(Object.keys(STATUS_LABELS) as BookingStatus[]).map((status) => (
        <SelectItem key={status} value={status}>
          {STATUS_LABELS[status]}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);

export default StatusSelect;
