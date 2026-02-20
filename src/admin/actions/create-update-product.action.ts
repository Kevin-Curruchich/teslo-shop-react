import { tesloApi } from "@/api/tesloApi";
import type { Product } from "@/interfaces/product.interface";

export const createUpdateProductAction = async (
  productLike: Partial<Product> & { files?: File[] },
): Promise<Product> => {
  const { id, user, images = [], files = [], ...rest } = productLike;

  const isCreating = id === "new";

  rest.stock = Number(rest.stock || 0);
  rest.price = Number(rest.price || 0);

  // Preparar las imagenes
  if (files.length > 0) {
    const uploadedFileNames = await updateFile(files);
    images.push(...uploadedFileNames);
  }

  const imagesToSave = images.map((img) => {
    if (img.startsWith("http")) return img.split("/").pop(); // Si la imagen ya es una URL, extraemos el nombre del archivo
    return img;
  });

  const { data } = await tesloApi<Product>({
    url: isCreating ? "/products" : `/products/${id}`,
    method: isCreating ? "POST" : "PATCH",
    data: {
      ...rest,
      images: imagesToSave,
    },
  });

  return {
    ...data,
    images: images.map((img) => {
      if (img.startsWith("http")) return img; // Si la imagen ya es una URL, la dejamos tal cual
      return `${import.meta.env.VITE_API_URL}/files/products/${img}`;
    }),
  };
};

export interface FileUploadResponse {
  secureUrl: string;
  fileName: string;
}

const updateFile = async (file: File[]) => {
  const uploadPromises = file.map(async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const { data } = await tesloApi<FileUploadResponse>({
      url: "/files/product",
      method: "POST",
      data: formData,
    });

    return data.fileName;
  });

  const uploadedFileNames = await Promise.all(uploadPromises);
  return uploadedFileNames;
};
