"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";

const schema = z.object({
  email: z.string().email(),
});

type FormData = z.infer<typeof schema>;

export default function Footer() {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string>();
  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting, isDirty, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: FormData) {
    try {
      const response = await fetch("/api/add-subscriber", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const _data = await response.json();

      if (response.ok) {
        setSuccess(true);
        setError(undefined);
      } else {
        setError(_data.message);
      }
    } catch (e) {
      setError("Ooops! Algo salió mal.");
    }
  }

  return (
    <form
      className="flex w-full flex-col gap-4"
      action=""
      method="POST"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="flex h-12 items-center rounded-full border border-primary/10 py-4 pl-6 pr-4 text-primary/40 transition-colors focus-within:border-primary focus-within:text-primary">
        <div
          className={clsx(
            "flex w-full items-center justify-between gap-4 self-stretch",
            { hidden: success },
          )}
        >
          <input
            {...register("email")}
            className="w-full bg-[transparent] font-body text-body-s text-primary/60 outline-none"
            placeholder="Escribe tu email"
            autoComplete="email"
            type="email"
            required
          />
          <button
            type="submit"
            className="flex shrink-0 items-center justify-center gap-2 disabled:text-primary/60"
            disabled={!isDirty || !isValid || isSubmitting}
          >
            <div className="font-body text-body-s font-semibold">
              {isSubmitting ? "Enviando..." : "Suscribirme"}
            </div>
            <img
              src="/icons/arrow-right.svg"
              alt="Arrow Right"
              height={16}
              width={16}
            />
          </button>
        </div>
        {success && (
          <div className="w-full text-center">
            ¡Genial! Te has suscrito a Eterna Prometida
          </div>
        )}
      </div>
      {errors.email && (
        <div className="pl-6 font-body text-body-s text-secondary">
          {errors.email.message}
        </div>
      )}
      {error && (
        <div className="pl-6 font-body text-body-s text-secondary">{error}</div>
      )}
    </form>
  );
}
