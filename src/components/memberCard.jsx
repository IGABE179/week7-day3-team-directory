import ActionButton from "./actionButton.jsx"
import StatusBadge from "./statusBadge.jsx"

export default function MemberCard({ member, onSelect }) {
  // Destructuring with defaults: used when a value is missing or undefined
  const { name, role = "Team Member", city = "Kigali", skills = [], available = false } = member

  return (
    <article className="flex flex-col rounded-xl border border-slate-200 p-4">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-bold text-slate-900">{name}</h3>
        <StatusBadge available={available} />
      </div>
      <p className="mt-1 text-sm text-slate-600">
        {role} · {city}
      </p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li key={skill} className="rounded bg-slate-100 px-2 py-1 text-xs">
            {skill}
          </li>
        ))}
      </ul>
      <ActionButton onClick={() => onSelect(member)} aria-label={`View profile of ${name}`} className="mt-4 self-start">
        View profile
      </ActionButton>
    </article>
  )
}