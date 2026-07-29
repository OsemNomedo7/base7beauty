/* Resumo rápido do admin - próximos agendamentos, mensagens e visitas */
import { Link } from "react-router-dom";
import { CalendarCheck, Eye, MessageSquareText, CalendarClock } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { useBookings } from "@/hooks/useBookings";
import { useAnalyticsEvents, aggregateVisitsByDay } from "@/hooks/useAnalytics";
import { useUnreadChatCount } from "@/hooks/useAdminChat";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";

const visitsConfig = {
  visitas: { label: "Visitas", color: "hsl(var(--primary))" },
} satisfies ChartConfig;

const AdminDashboard = () => {
  const { data: bookings = [] } = useBookings();
  const { data: events = [] } = useAnalyticsEvents();
  const unreadChatCount = useUnreadChatCount();

  const today = new Date().toISOString().slice(0, 10);
  const visitsToday = events.filter((e) => e.event_type === "page_view" && e.created_at.startsWith(today)).length;

  const upcomingBookings = bookings
    .filter((b) => b.status !== "cancelado" && b.status !== "concluido" && b.booking_date >= today)
    .sort((a, b) => (a.booking_date + a.booking_time).localeCompare(b.booking_date + b.booking_time))
    .slice(0, 5);

  const visitsByDay = aggregateVisitsByDay(events).slice(-7);

  const cards = [
    {
      label: "Agendamentos novos",
      value: bookings.filter((b) => b.status === "novo").length,
      icon: CalendarCheck,
      link: "/admin/agendamentos",
    },
    {
      label: "Visitas hoje",
      value: visitsToday,
      icon: Eye,
      link: "/admin/metricas",
    },
    {
      label: "Mensagens não lidas",
      value: unreadChatCount,
      icon: MessageSquareText,
      link: "/admin/chat",
    },
  ];

  return (
    <div>
      <h1 className="font-serif text-2xl font-semibold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map(({ label, value, icon: Icon, link }) => (
          <Link key={label} to={link}>
            <Card className="hover:border-primary/50 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
                <Icon size={18} className="text-primary" />
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-serif font-semibold">{value}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
        <Card>
          <CardHeader className="flex flex-row items-center gap-2">
            <CalendarClock size={18} className="text-primary" />
            <CardTitle className="text-base font-medium">Próximos agendamentos</CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingBookings.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">Nenhum agendamento futuro.</p>
            ) : (
              <div className="space-y-3">
                {upcomingBookings.map((b) => (
                  <Link
                    key={b.id}
                    to="/admin/agendamentos"
                    className="flex items-center justify-between text-sm p-2 -mx-2 rounded-lg hover:bg-muted transition-colors"
                  >
                    <div>
                      <p className="font-medium">{b.customer_name}</p>
                      <p className="text-xs text-muted-foreground">{b.service_name}</p>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {new Date(`${b.booking_date}T${b.booking_time}`).toLocaleString("pt-BR", {
                        dateStyle: "short",
                        timeStyle: "short",
                      })}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base font-medium">Visitas nos últimos 7 dias</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={visitsConfig} className="aspect-auto h-48 w-full">
              <BarChart data={visitsByDay}>
                <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="date" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis tickLine={false} axisLine={false} fontSize={12} allowDecimals={false} width={30} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="visitas" fill="var(--color-visitas)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
