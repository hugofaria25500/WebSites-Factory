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
    <ul className="flex flex-wrap justify-center gap-6">
      {members.map(({ id, name, photo, role, areas, licence }) => (
        <li
          key={id}
          className="flex w-full max-w-xs flex-col items-center gap-2 rounded-2xl border bg-card p-6 text-center shadow-sm"
        >
          <img
            src={photo}
            alt={name}
            width={480}
            height={480}
            loading="lazy"
            className="mb-2 size-40 rounded-full object-cover"
          />
          <h3 className="text-lg font-semibold">{name}</h3>
          <p className="text-sm font-medium text-primary">{role}</p>
          {areas && <p className="text-sm text-muted-foreground">{areas}</p>}
          {licence && <p className="mt-auto pt-2 text-xs text-muted-foreground">{licence}</p>}
        </li>
      ))}
    </ul>
  );
}
