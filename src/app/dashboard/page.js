"use client";

import { useRouter } from "next/navigation";
import { Button } from "primereact/button";
import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { Toast } from "primereact/toast";
import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dropdown } from "primereact/dropdown";

const categoryOptions = [
  { label: "Elektronik", value: "elektronik" },
  { label: "Kitap", value: "kitap" },
  { label: "Spor", value: "spor" },
];

const schema = z.object({
  title: z.string().trim().min(1, "Ürün Adı zorunludur"),
  price: z.coerce.number().min(1, "Fiyat en az 1 olmalıdır"),
  category: z.enum(["elektronik", "kitap", "spor"], {
    errorMap: () => ({ message: "Kategori seçiniz" }),
  }),
});

export default function DashboardPage() {
  const toast = useRef(null);
  const router = useRouter();
  const [visible, setVisible] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      price: "",
      category: "",
    },
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    }
  }, [router]);

  const [products, setProducts] = useState([
    {
      id: 1,
      title: "Bilgisayar",
      price: 140000,
      category: "elektronik",
    },
    {
      id: 2,
      title: "Telefon",
      price: 40000,
      category: "elektronik",
    },
    {
      id: 3,
      title: "Kulaklık",
      price: 3500,
      category: "elektronik",
    },
  ]);

  function handleDeleteItem(id) {
    setProducts((prevItems) => prevItems.filter((item) => item.id !== id));
    toast.current?.show({
      severity: "warn",
      summary: "Ürün Başarıyla Silindi",
      detail: "İşlem tamamlandı",
      life: 1000,
    });
  }

  function handleAddItem(data) {
    setProducts((prevItems) => [
      ...prevItems,
      {
        id: Date.now(),
        title: data.title,
        price: data.price,
        category: data.category,
      },
    ]);
  }

  function actionDeleteButton(rowData) {
    return <Button label="Sil" onClick={() => handleDeleteItem(rowData.id)} />;
  }

  function onSubmit(data) {
    handleAddItem(data);
    toast.current?.show({
      severity: "success",
      summary: "Ürün Başarıyla Eklendi",
      detail: "İşlem tamamlandı",
      life: 1000,
    });
    reset();
    setVisible(false);
  }

  function handleLogOut() {
    localStorage.removeItem("token");
    router.push("/login");
  }

  return (
    <>
      <Toast ref={toast} />

      <DataTable value={products}>
        <Column field="id" header="ID" />
        <Column field="title" header="Ürün" />
        <Column field="price" header="Fiyat" />
        <Column field="category" header="Kategori" />
        <Column header="İşlem" body={actionDeleteButton} />
      </DataTable>

      <Button label="Yeni Ürün Ekle" onClick={() => setVisible(true)} />

      <Dialog
        header="Ürün Ekle"
        visible={visible}
        onHide={() => setVisible(false)}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <InputText {...register("title")} placeholder="Ürün Adı" />
          {errors.title && <p>{errors.title.message}</p>}

          <InputText {...register("price")} placeholder="Ürün Fiyatı" />
          {errors.price && <p>{errors.price.message}</p>}

          <Controller
            name="category"
            control={control}
            render={({ field }) => (
              <Dropdown
                id="category"
                value={field.value}
                onChange={(e) => field.onChange(e.value)}
                options={categoryOptions}
                optionLabel="label"
                optionValue="value"
                placeholder="Kategori seç"
              />
            )}
          />
          {errors.category && <p>{errors.category.message}</p>}

          <Button type="submit" label="Ekle" />
        </form>
      </Dialog>

      <Button
        label="Çıkış Yap"
        severity="danger"
        icon="pi pi-times"
        onClick={handleLogOut}
      />
    </>
  );
}
