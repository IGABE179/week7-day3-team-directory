# NOTES: Team Directory

Week 7 · Day 3 classwork: components and props.

## Part A. Component tree, responsibilities and props

```
App
└── TeamDirectory
    ├── TeamHeader
    └── Panel
        └── MemberGrid
            └── MemberCard (one per member)
                ├── StatusBadge
                └── ActionButton
```

| Component | Responsibility | Props |
| --- | --- | --- |
| TeamDirectory | Owns the team data, the counts and the `handleSelect` callback | none |
| TeamHeader | Shows the team name and counts | `title`, `count`, `availableCount` |
| Panel | Bordered wrapper with a heading | `title`, `children` |
| MemberGrid | Shows one card per member, or an empty message | `members`, `onSelect` |
| MemberCard | Shows one member's details | `member`, `onSelect` |
| StatusBadge | Shows Available or Busy | `available` |
| ActionButton | Styled button that forwards normal button props | `variant`, `children`, `className`, `...buttonProps` |

## Part B. Data

`src/data/team.js` has six members, each with a unique `id`, `name`, `role`, `city`, `available` (boolean) and `skills` (array). The whole array goes from `TeamDirectory` to `MemberGrid`, and each member object goes to `MemberCard`. Nothing is hard-coded in the card.

## Part C. Defaults

`MemberCard` destructures `role = "Team Member"`, `city = "Kigali"`, `skills = []`, `available = false`. **Proof:** Patrick Habimana has no `city` in the data, and his card shows "DevOps Engineer · Kigali".

## Part D. Callback props, spread and purity

- **Callback:** `handleSelect` is created in `TeamDirectory`, passed as `onSelect` through `MemberGrid` into `MemberCard`. The button calls `onSelect(member)`, and the Console logs `Selected team member: <name>`.
- **Safe spread (my choice):** `ActionButton` takes `variant`, `children` and `className` out first, then spreads `...buttonProps` (here `onClick` and `aria-label`) onto the `<button>`. `type="button"` and `className` come **after** the spread, so a parent cannot accidentally overwrite them. `variant` never reaches the DOM.
- **Purity:** the counts use `team.filter(...).length`, and the Frontend and Backend lists are new arrays made by `filter()`. The original `team` array is never sorted or changed.

## Part E. Tests

- One reused `MemberCard` shows six different names, roles and skills.
- The "Test: empty list" panel passes `members={[]}` and shows "No team members yet."
- Missing optional prop: Patrick's missing city falls back to "Kigali".
- Clicking each "View profile" logs the right name, and there are no key warnings (each card uses `key={member.id}`).
- **Data path:** `team.js` → `TeamDirectory` → `MemberGrid` (`members`) → `MemberCard` (`member`) → `StatusBadge` (`available`).

**Optional challenge:** the Frontend and Backend panels reuse the same `MemberGrid` with filtered arrays, with no state.

## Self-check answers

1. **Props:** read-only inputs from a parent. Data flows down: `App` → `TeamDirectory` → `MemberGrid` → `MemberCard`.
2. **Component vs one use:** the component is the function definition. Each `<MemberCard name="Aline" />` is a separate use of it with its own props.
3. **Every type:** `<X text="Hi" count={5} active={true} user={{ name: "Aline" }} skills={["React"]} onSelect={handleSelect} heading={<strong>Team</strong>} />`
4. **`Card(props)` vs `Card({ title })`:** the first receives the whole object and uses `props.title`; the second destructures `title` directly from it.
5. **When a default applies:** only when the prop is missing or `undefined`. Not for `null`.
6. **No mutating props:** the same object or array may be used elsewhere in the app, so changing it causes hard-to-find bugs. Make copies instead: `[...members].sort(...)`.
7. **Purity:** same inputs, same output, with no changes outside the component during render. StrictMode renders twice in development, so impure code shows its bugs.
8. **children:** the content placed between `<Panel>` and `</Panel>`. A Panel uses it so the parent decides what goes inside, and Panel only decides how it looks.
9. **The three forms:** `onSelect={handleSelect}` passes the function; `onSelect={handleSelect()}` runs it immediately during render (wrong); `onClick={() => onSelect(member)}` creates a function that calls `onSelect` with the member on click.
10. **`<Badge {...props} label="New" />`:** the later `label="New"` wins over the `label` inside `props`.
11. **Keys:** a stable, unique key lets React track each item between renders. It isn't passed to the component, so `props.key` is undefined; pass the id separately (here inside `member`).