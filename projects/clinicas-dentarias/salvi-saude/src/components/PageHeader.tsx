type PageHeaderProps = {
  title: string;
  subtitle?: string;
};

/** Title band at the top of inner pages. Holds the page's single <h1>. */
export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <header className="bg-accent">
      <div className="mx-auto max-w-6xl space-y-3 px-4 py-14 md:px-6 md:py-20">
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
        {subtitle && <p className="max-w-2xl text-lg text-muted-foreground">{subtitle}</p>}
      </div>
    </header>
  );
}
