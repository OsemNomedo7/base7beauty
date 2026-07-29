/* Modal de agendamento com formulário completo e envio via WhatsApp */
import { useState } from "react";
import { X, Calendar, Clock, Send } from "lucide-react";
import { toast } from "sonner";
import { Service } from "@/data/services";
import { supabase } from "@/lib/supabase";
import { useWhatsappNumber } from "@/hooks/useWhatsappNumber";

interface BookingModalProps {
  service: Service;
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal = ({ service, isOpen, onClose }: BookingModalProps) => {
  const whatsappNumber = useWhatsappNumber();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    type: "local", // "local" | "domicilio"
    address: "",
    date: "",
    time: "",
    notes: "",
  });

  if (!isOpen) return null;

  /* Monta a mensagem para WhatsApp */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    /* Checa se já existe agendamento ativo pra esse serviço no mesmo dia/horário.
     * Se a checagem falhar (rede/RPC fora do ar), segue em frente - a trava final
     * é o índice único no banco, tratado no catch do insert logo abaixo. */
    const { data: isAvailable, error: checkError } = await supabase.rpc(
      "is_booking_slot_available",
      { p_service_id: service.id, p_date: form.date, p_time: form.time }
    );
    if (!checkError && isAvailable === false) {
      toast.error("Esse horário já está reservado para este serviço. Escolha outro horário.");
      return;
    }

    /* Salva o agendamento no banco antes de abrir o WhatsApp - se falhar por motivo
     * de rede/banco, ainda assim abre o WhatsApp pra não travar o agendamento. Já um
     * conflito de horário (duas pessoas enviando ao mesmo tempo) bloqueia o envio. */
    const { error } = await supabase.from("bookings").insert({
      service_id: service.id,
      service_name: service.name,
      customer_name: form.name,
      customer_phone: form.phone,
      attendance_type: form.type,
      address: form.type === "domicilio" ? form.address : null,
      booking_date: form.date,
      booking_time: form.time,
      notes: form.notes || null,
    });
    if (error) {
      if (error.code === "23505") {
        toast.error("Esse horário acabou de ser reservado por outra pessoa. Escolha outro horário.");
        return;
      }
      toast.error("Não foi possível registrar o agendamento, mas o WhatsApp vai abrir normalmente.");
    }

    const message = [
      `✨ *AGENDAMENTO - BASE7WEB BEAUTY SYSTEM*`,
      ``,
      `📋 *Serviço:* ${service.name}`,
      `📅 *Data:* ${form.date}`,
      `🕐 *Horário:* ${form.time}`,
      `📍 *Atendimento:* ${form.type === "domicilio" ? "Domicílio" : "No local"}`,
      form.type === "domicilio" ? `🏠 *Endereço:* ${form.address}` : "",
      `👤 *Cliente:* ${form.name}`,
      `📱 *Telefone:* ${form.phone}`,
      form.notes ? `📝 *Observações:* ${form.notes}` : "",
      ``,
      `_(A profissional será informada pela equipe)_`,
    ]
      .filter(Boolean)
      .join("\n");

      const text = encodeURIComponent(message);
      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
    onClose();
  };

  const updateField = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm">
      <div className="bg-background rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-xl animate-fade-up">
        {/* Cabeçalho */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="font-serif text-xl font-semibold text-foreground">Agendar</h2>
            <p className="text-sm text-primary font-medium">{service.name}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-muted transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Nome */}
          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Nome</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              placeholder="Seu nome completo"
            />
          </div>

          {/* Telefone */}
          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">Telefone</label>
            <input
              type="tel"
              required
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              placeholder="(00) 00000-0000"
            />
          </div>

          {/* Tipo de atendimento */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Tipo de atendimento
            </label>
            <div className="flex gap-3">
              {[
                { value: "local", label: "No local" },
                { value: "domicilio", label: "Domicílio" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => updateField("type", opt.value)}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-all ${
                    form.type === opt.value
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-muted-foreground border-input hover:border-primary/50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Endereço (condicional) */}
          {form.type === "domicilio" && (
            <div className="animate-fade-up">
              <label className="text-sm font-medium text-foreground mb-1 block">Endereço</label>
              <input
                type="text"
                required
                value={form.address}
                onChange={(e) => updateField("address", e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                placeholder="Rua, número, bairro"
              />
            </div>
          )}

          {/* Data e Horário */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium text-foreground mb-1 flex items-center gap-1">
                <Calendar size={14} /> Data
              </label>
              <input
                type="date"
                required
                value={form.date}
                onChange={(e) => updateField("date", e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1 flex items-center gap-1">
                <Clock size={14} /> Horário
              </label>
              <input
                type="time"
                required
                value={form.time}
                onChange={(e) => updateField("time", e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </div>

          {/* Observações */}
          <div>
            <label className="text-sm font-medium text-foreground mb-1 block">
              Observações (opcional)
            </label>
            <textarea
              value={form.notes}
              onChange={(e) => updateField("notes", e.target.value)}
              rows={3}
              className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
              placeholder="Alguma informação adicional..."
            />
          </div>

          {/* Botão enviar */}
          <button
            type="submit"
            className="btn-hero w-full flex items-center justify-center gap-2"
          >
            <Send size={16} />
            Confirmar pelo WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
