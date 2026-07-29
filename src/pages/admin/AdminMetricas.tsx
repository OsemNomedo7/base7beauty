/* Métricas simples - visitas por dia (últimos 14 dias) */
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { useAnalyticsEvents, aggregateVisitsByDay } from "@/hooks/useAnalytics";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const visitsConfig = {
  visitas: { label: "Visitas", color: "hsl(var(--primary))" },
} satisfies ChartConfig;

const AdminMetricas = () => {
  const { data: events = [], isLoading } = useAnalyticsEvents();

  const visitsByDay = aggregateVisitsByDay(events);
  const totalVisits = visitsByDay.reduce((sum, d) => sum + d.visitas, 0);

  if (isLoading) {
    return <p className="text-muted-foreground text-sm">Carregando...</p>;
  }

  return (
    <div className="space-y-6">
      <h1 className="font-serif text-2xl font-semibold">Métricas</h1>

      <Card>
        <CardHeader>
          <CardTitle className="text-base font-medium">
            Visitas nos últimos 14 dias <span className="text-muted-foreground font-normal">({totalVisits} total)</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={visitsConfig} className="aspect-auto h-64 w-full">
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
  );
};

export default AdminMetricas;
