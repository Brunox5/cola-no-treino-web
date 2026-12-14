interface ExerciseHowToListProps {
  title: string;
  items: string[];
  isOrdered?: boolean;
}

export function ExerciseHowToList({
  title,
  items,
  isOrdered = false,
}: ExerciseHowToListProps) {
  if (items.length === 0) return null;

  const ListTag = isOrdered ? "ol" : "ul";

  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-heading text-sm font-semibold text-foreground">
        {title}
      </h3>
      <ListTag
        className={`flex flex-col gap-1.5 pl-5 text-sm text-muted-foreground ${
          isOrdered ? "list-decimal" : "list-disc"
        }`}
      >
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ListTag>
    </div>
  );
}
