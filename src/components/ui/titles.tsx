export interface TitleProps {
  title: string;
}

export function MainTitle({ title }: TitleProps) {
  return (
    <h2 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
      {title}
    </h2>
  );
}

export function SecondaryTitle({ title }: TitleProps) {
  return (
    <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
      {title}
    </h2>
  );
}

export function TertiaryTitle({ title }: TitleProps) {
  return (
    <h3 className="font-display text-xl font-semibold text-ink">{title}</h3>
  );
}

const titles = { MainTitle, SecondaryTitle, TertiaryTitle };
export default titles;
