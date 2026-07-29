import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import PublicLayout from "@/components/PublicLayout";
import RequireAuth from "@/components/admin/RequireAuth";
import AdminLayout from "@/components/admin/AdminLayout";
import Index from "./pages/Index";
import Estetica from "./pages/Estetica";
import Sobre from "./pages/Sobre";
import Contato from "./pages/Contato";
import NotFound from "./pages/NotFound";
import AdminLogin from "./pages/admin/Login";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminServicos from "./pages/admin/AdminServicos";
import AdminServicoForm from "./pages/admin/AdminServicoForm";
import AdminAgendamentos from "./pages/admin/AdminAgendamentos";
import AdminChat from "./pages/admin/AdminChat";
import AdminConteudo from "./pages/admin/AdminConteudo";
import AdminMetricas from "./pages/admin/AdminMetricas";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Index />} />
              <Route path="/estetica" element={<Estetica />} />
              <Route path="/sobre" element={<Sobre />} />
              <Route path="/contato" element={<Contato />} />
              <Route path="*" element={<NotFound />} />
            </Route>

            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin"
              element={
                <RequireAuth>
                  <AdminLayout />
                </RequireAuth>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="servicos" element={<AdminServicos />} />
              <Route path="servicos/novo" element={<AdminServicoForm />} />
              <Route path="servicos/:id/editar" element={<AdminServicoForm />} />
              <Route path="agendamentos" element={<AdminAgendamentos />} />
              <Route path="chat" element={<AdminChat />} />
              <Route path="conteudo" element={<AdminConteudo />} />
              <Route path="metricas" element={<AdminMetricas />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
