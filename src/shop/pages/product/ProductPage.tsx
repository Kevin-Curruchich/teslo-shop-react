import { Navigate, useNavigate, useParams } from "react-router";

import { useProduct } from "@/admin/hooks/useProducts";
import { ProductForm } from "./ui/ProductForm";
import type { Product } from "@/interfaces/product.interface";
import { toast } from "sonner";

export const ProductPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { isError, isLoading, data: prouduct, mutation } = useProduct(id ?? "");

  const productTitle = id === "new" ? "Nuevo producto" : "Editar producto";
  const productSubtitle =
    id === "new"
      ? "Aquí puedes crear un nuevo producto."
      : "Aquí puedes editar el producto.";

  const handleSubmitForm = async (
    data: Partial<Product> & { file?: File[] },
  ) => {
    await mutation.mutateAsync(data, {
      onSuccess: (data) => {
        toast.success("Producto guardado correctamente");
        navigate(`/admin/products/${data.id}`); // Redirige al producto recién creado o editado
      },

      onError: () => {
        toast.error("Error al guardar el producto");
      },
    });
  };

  if (isError) {
    return <Navigate to="/admin/products" />;
  }

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!prouduct) {
    return <Navigate to="/admin/products" />;
  }

  return (
    <ProductForm
      product={prouduct}
      productTitle={productTitle}
      productSubtitle={productSubtitle}
      isPending={mutation.isPending}
      onSubmit={handleSubmitForm}
    />
  );
};
