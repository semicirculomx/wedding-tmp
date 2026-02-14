export const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("es-ES", {
    year: "2-digit",
    month: "short",
    day: "2-digit",
  });
};
