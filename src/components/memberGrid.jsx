import MemberCard from "./memberCard.jsx"

export default function MemberGrid({ members = [], onSelect }) {
  if (members.length === 0) return <p className="text-slate-500">No team members yet.</p>

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {members.map((member) => (
        // key goes where map() is called; the card reads the id from member, not from props.key
        <MemberCard key={member.id} member={member} onSelect={onSelect} />
      ))}
    </div>
  )
}