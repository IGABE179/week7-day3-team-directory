import MemberGrid from "../components/memberGrid.jsx"
import Panel from "../components/panel.jsx"
import TeamHeader from "../components/teamHeader.jsx"
import { team, teamName } from "../data/team.js"

export default function TeamDirectory() {
  // Derived values: filter() makes new arrays, the team array is never changed
  const availableCount = team.filter((person) => person.available).length
  const frontend = team.filter((person) => person.category === "Frontend")
  const backend = team.filter((person) => person.category === "Backend")

  function handleSelect(person) {
    console.log("Selected team member:", person.name)
  }

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-6">
      <TeamHeader title={teamName} count={team.length} availableCount={availableCount} />

      <Panel title="Team directory">
        <MemberGrid members={team} onSelect={handleSelect} />
      </Panel>

      {/* Optional challenge: the same MemberGrid reused for two derived categories */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title={`Frontend (${frontend.length})`}>
          <MemberGrid members={frontend} onSelect={handleSelect} />
        </Panel>
        <Panel title={`Backend (${backend.length})`}>
          <MemberGrid members={backend} onSelect={handleSelect} />
        </Panel>
      </div>

      <Panel title="Test: empty list">
        <MemberGrid members={[]} onSelect={handleSelect} />
      </Panel>
    </main>
  )
}