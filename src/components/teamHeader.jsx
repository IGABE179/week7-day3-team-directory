export default function TeamHeader({ title, count, availableCount }) {
  return (
    <header className="mb-6">
      <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
      <p className="text-slate-600">
        {count} members · {availableCount} available
      </p>
    </header>
  )
}