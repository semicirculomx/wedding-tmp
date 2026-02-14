const services = [
  {
    plan: "fundamental-coaching",
    mode: "online",
    checkoutUrl: "https://book.stripe.com/4gwbL82gh1268WQcMM",
  },
  {
    plan: "fundamental-coaching",
    mode: "in-person",
    checkoutUrl: "https://book.stripe.com/aEU02q2gh7quc92145",
  },
  {
    plan: "premium-coaching",
    mode: "online",
    checkoutUrl: "https://book.stripe.com/28o9D0cUV3aeb4Y8wz",
  },
  {
    plan: "premium-coaching",
    mode: "in-person",
    checkoutUrl: "https://book.stripe.com/bIY7uSg77bGK1uo7su",
  },
  {
    plan: "mentoring-session",
    checkoutUrl: "https://book.stripe.com/3cs4iG1cd26a7SM5ko",
  },
  {
    plan: "mentoring-program",
    checkoutUrl: "https://book.stripe.com/00gaH47ABaCG1uo28d",
  },
];

const bookService = ({ plan, mode }: { plan: string; mode?: string }) => {
  const service = services.find(
    (service) =>
      service.plan === plan && (service.mode === mode || !service.mode),
  );

  // Open the checkout page in a new tab
  if (service) {
    window.open(service.checkoutUrl, "_blank");
  }
};

export default bookService;
