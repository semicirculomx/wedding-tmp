import Button from "@components/core/button";

interface Props {
  error?: string;
  isDirty?: boolean;
  isValid?: boolean;
  isSubmitting?: boolean;
  buttonDataTinaField?: string;
  buttonText?: string;
}

export default function FormFooter({
  error,
  isDirty,
  isSubmitting,
  isValid,
  buttonText,
  buttonDataTinaField,
}: Props) {
  return (
    <div className="flex flex-col gap-6">
      <div className="font-body text-body-xs text-primary">
        Al suscribirte aceptas nuestra{" "}
        <a
          href="/legal/politica-de-privacidad"
          className="font-semibold"
          target="_blank"
        >
          Política de Privacidad
        </a>
      </div>
      {error && (
        <div className="font-body text-body-xs text-secondary">{error}</div>
      )}
      <Button
        as="button"
        className="w-fit"
        type="submit"
        disabled={!isDirty || !isValid || isSubmitting}
        data-tina-field={buttonDataTinaField}
      >
        {buttonText ?? (isSubmitting ? "Enviando..." : "Enviar")}
      </Button>
    </div>
  );
}
