/* Form de criação/edição de serviço */
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { useService } from "@/hooks/useService";
import { useServiceMutations } from "@/hooks/useServiceMutations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import ImageUploader from "@/components/admin/ImageUploader";

const AdminServicoForm = () => {
  const { id } = useParams();
  const isEditing = !!id;
  const navigate = useNavigate();
  const { data: existing, isLoading } = useService(id);
  const { createService, updateService } = useServiceMutations();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");
  const [image, setImage] = useState("");
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (!existing) return;
    setName(existing.name);
    setDescription(existing.description);
    setPrice(existing.price);
    setDuration(existing.duration);
    setImage(existing.image);
    setIsActive(existing.is_active ?? true);
  }, [existing]);

  if (isEditing && isLoading) {
    return <p className="text-muted-foreground text-sm">Carregando...</p>;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!image) {
      toast.error("Envie a imagem do serviço.");
      return;
    }

    const payload = {
      name,
      description,
      price,
      duration,
      icon: existing?.icon ?? "Sparkles",
      image,
      is_active: isActive,
    };

    const onSuccess = () => {
      toast.success(isEditing ? "Serviço atualizado." : "Serviço criado.");
      navigate("/admin/servicos");
    };
    const onError = () => toast.error("Falha ao salvar serviço.");

    if (isEditing && id) {
      updateService.mutate({ id, ...payload }, { onSuccess, onError });
    } else {
      createService.mutate(payload, { onSuccess, onError });
    }
  };

  const saving = createService.isPending || updateService.isPending;

  return (
    <div className="max-w-2xl">
      <Link
        to="/admin/servicos"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft size={16} />
        Voltar
      </Link>

      <h1 className="font-serif text-2xl font-semibold mb-6">
        {isEditing ? "Editar serviço" : "Novo serviço"}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-1.5">
          <Label htmlFor="name">Nome</Label>
          <Input id="name" required value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="description">Descrição</Label>
          <Textarea
            id="description"
            required
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="price">Preço (texto livre)</Label>
            <Input
              id="price"
              required
              placeholder="A partir de R$ 35"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="duration">Duração</Label>
            <Input
              id="duration"
              required
              placeholder="30 min"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            />
          </div>
        </div>

        <ImageUploader value={image} onChange={setImage} folder="services" label="Imagem do serviço" />

        <div className="flex items-center gap-3">
          <Switch checked={isActive} onCheckedChange={setIsActive} />
          <Label>Serviço ativo (visível no site)</Label>
        </div>

        <Button type="submit" disabled={saving} className="w-full">
          {saving ? "Salvando..." : isEditing ? "Salvar alterações" : "Criar serviço"}
        </Button>
      </form>
    </div>
  );
};

export default AdminServicoForm;
