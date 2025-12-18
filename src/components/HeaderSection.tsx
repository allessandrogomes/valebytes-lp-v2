interface IHeaderSection {
  title: string;
  subtitle: string;
}

export function HeaderSection({ title, subtitle }: IHeaderSection) {
  return (
    <div>
      <h2 className="text-4xl uppercase font-bold">{title}</h2>
      <h3 className="text-black opacity-90">{subtitle}</h3>
    </div>
  );
}
