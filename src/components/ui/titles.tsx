import textTheme from "@/lib/fonts";

export interface TitleProps {
  title: string;
}

export function MainTitle({ title }: TitleProps) {
  return (
    <h2 className={`text-5xl font-bold ${textTheme.title.className}`}>
      {title}
    </h2>
  );
}

export function SecondaryTitle({ title }: TitleProps) {
  return <h3 className="text-3xl font-bold">{title}</h3>;
}

export function TertiaryTitle({ title }: TitleProps) {
  return <h4 className="text-[1.2rem] font-normal">{title}</h4>;
}

const titles = { MainTitle, SecondaryTitle, TertiaryTitle };
export default titles;
