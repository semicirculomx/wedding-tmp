import CoreActionBar from "@components/core/action-bar";
import Button from "@components/core/button";

interface Props {
  title: string;
  subtitle: string;
  cta: string;
  ctaUrl: string;
}

export default function CtaActionBar({ title, subtitle, cta, ctaUrl }: Props) {
  return (
    <CoreActionBar>
      <div className="flex flex-col items-center justify-center gap-4 py-4 max-tablet:pb-8 tablet:flex-row tablet:gap-8">
        <div className="flex flex-col items-center gap-2 desktop:flex-row">
          <span className="font-display text-display-2xs text-primary">
            {title}
          </span>
          <span className="text-primary/60 max-desktop:hidden">—</span>
          <span className="font-body text-body-s text-primary/60">
            {subtitle}
          </span>
        </div>
        <Button as="a" href={ctaUrl} variant="secondary">
          {cta}
        </Button>
      </div>
    </CoreActionBar>
  );
}
