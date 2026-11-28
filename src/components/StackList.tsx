import { SkillIcon } from "./SkillIcon";

/** Tech used, as small logo + name items. */
export function StackList({ items, label = "Built with" }: { items: string[]; label?: string }) {
  if (items.length === 0) return null;
  return (
    <ul className="tags" aria-label={label}>
      {items.map((s) => (
        <li key={s}>
          <SkillIcon name={s} size={13} />
          {s}
        </li>
      ))}
    </ul>
  );
}
