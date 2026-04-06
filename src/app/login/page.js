"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Toast } from "primereact/toast";
import { useRef } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6, "Parola en az 6 karakter"),
});

export default function LoginPage() {
  const toast = useRef(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data) {
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      toast.current?.show({
        severity: "error",
        summary: "Giriş Başarısız",
        detail: "Email veya parola hatalı",
        life: 3000,
      });
      reset();
      return;
    }

    const tokenData = await res.json();
    localStorage.setItem("token", tokenData.accessToken);
    reset();

    toast.current?.show({
      severity: "success",
      summary: "Giriş Başarılı",
      detail: "İşlem tamamlandı",
      life: 3000,
    });

    router.push("/dashboard");
  }

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <InputText {...register("email")} placeholder="email giriniz" />
        {errors.email && <p>{errors.email.message}</p>}
        <InputText
          {...register("password")}
          placeholder="parola giriniz"
          type="password"
        />
        {errors.password && <p>{errors.password.message}</p>}
        <Button type="submit" label="Gönder" />
      </form>
      <Toast ref={toast} />
    </>
  );
}
