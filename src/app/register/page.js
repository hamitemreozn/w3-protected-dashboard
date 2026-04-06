"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Toast } from "primereact/toast";
import { useRef } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z
  .object({
    name: z.string().min(1, "Kullanıcı adı zorunlu"),
    email: z.string().email("Geçerli bir email giriniz"),
    password: z.string().min(6, "Parola en az 6 karakter"),
    confirmPassword: z.string().min(1, "Parola tekrarı zorunlu"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Şifreler eşleşmiyor",
    path: ["confirmPassword"],
  });

export default function RegisterPage() {
  const router = useRouter();
  const toast = useRef(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  async function onSubmit(data) {
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (!res.ok) {
      toast.current?.show({
        severity: "error",
        summary: "Kayıt Başarısız",
        detail: result.message,
        life: 3000,
      });
      reset();
      return;
    }

    toast.current?.show({
      severity: "success",
      summary: "Kayıt İşlemi Başarılı",
      detail: result.message,
      life: 3000,
    });

    reset();
    router.push("/login");
  }

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <InputText {...register("name")} placeholder="username giriniz" />
        {errors.name && <p>{errors.name.message}</p>}
        <InputText {...register("email")} placeholder="email giriniz" />
        {errors.email && <p>{errors.email.message}</p>}
        <InputText
          {...register("password")}
          placeholder="parola giriniz"
          type="password"
        />
        {errors.password && <p>{errors.password.message}</p>}
        <InputText
          {...register("confirmPassword")}
          placeholder="parolanızı tekrar giriniz"
          type="password"
        />
        {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}
        <Button type="submit" label="Kayıt Ol" />
      </form>
      <Toast ref={toast} />
    </>
  );
}
