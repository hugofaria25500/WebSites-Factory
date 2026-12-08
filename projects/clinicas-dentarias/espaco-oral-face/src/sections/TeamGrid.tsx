type Member = {
  id: string;
  name: string;
  photo: string;
  role: string;
  areas?: string;
  licence?: string;
};

/** Portraits with name and role; dentists also show their areas and licence number. */
export function TeamGrid({ members }: { members: readonly Member[] }) {
  return (
    <ul className="flex flex-wrap justify-center gap-10">
      {members.map(({ id, name, photo, role, areas, licence }) => (
        <li key={id} className="group relative flex w-full max-w-xs">
          {/* Tilted sheet behind the card, like the photo on the home page; it settles on hover. */}
          <span
            aria-hidden
            className="absolute -inset-2 rotate-2 rounded-3xl bg-highlight/30 transition-transform duration-500 ease-out motion-safe:group-hover:rotate-0"
          />
          <div className="relative flex w-full flex-col items-center gap-2 rounded-3xl border bg-card p-6 text-center shadow-sm transition-all duration-500 ease-out group-hover:border-highlight group-hover:shadow-xl motion-safe:group-hover:-translate-y-1">
            <span className="mb-2 rounded-full border-4 border-accent p-1 transition-colors duration-500 group-hover:border-highlight">
              <span className="block size-40 overflow-hidden rounded-full">
                <img
                  src={photo}
                  alt={name}
                  width={480}
                  height={480}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                />
              </span>
            </span>
            <h3 className="text-lg font-semibold">{name}</h3>
            <p className="text-sm font-medium text-primary">{role}</p>
            {areas && <p className="text-sm text-muted-foreground">{areas}</p>}
            {licence && <p className="mt-auto pt-2 text-xs text-muted-foreground">{licence}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
