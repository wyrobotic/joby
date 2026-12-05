---
name: clerk-patterns
description: Reusable patterns for Clerk authentication in Next.js RSC projects. Covers userMap batch-fetch for user attribution UI.
---

# Clerk Patterns — Next.js RSC

## userMap: Batch-Resolve Display Names Server-Side

**Problem:** Client components that display user attribution (avatars, author tags, "assigned to" chips) receive Clerk user IDs. Slicing the ID directly (e.g. `userId.slice(0, 2)`) produces meaningless initials like "US" from `user_2abc...`.

**Pattern:** Batch-fetch all relevant user records in the RSC page, build a `userMap`, and thread it as a prop.

```ts
// app/(workspace)/page.tsx  (or any RSC page)
import { clerkClient } from "@clerk/nextjs/server";

export default async function WorkspacePage() {
  // 1. Fetch your data rows (contributions, tasks, items with userId fields)
  const rows = await db.query.items.findMany();

  // 2. Collect unique user IDs
  const userIds = [...new Set(rows.map((r) => r.userId).filter(Boolean))];

  // 3. Batch-fetch Clerk user records
  const clerk = await clerkClient();
  const users = userIds.length
    ? await clerk.users.getUserList({ userId: userIds, limit: userIds.length })
    : { data: [] };

  // 4. Build the lookup map
  const userMap: Record<string, { name: string; initials: string }> =
    Object.fromEntries(
      users.data.map((u) => {
        const name = [u.firstName, u.lastName].filter(Boolean).join(" ") ||
          u.emailAddresses[0]?.emailAddress ||
          "Unknown";
        const initials = name
          .split(" ")
          .map((w) => w[0])
          .join("")
          .toUpperCase()
          .slice(0, 2);
        return [u.id, { name, initials }];
      })
    );

  // 5. Thread to client components
  return <WorkspaceClient rows={rows} userMap={userMap} />;
}
```

**In the client component:**

```ts
// components/WorkspaceClient.tsx
type UserInfo = { name: string; initials: string };

interface Props {
  rows: Item[];
  userMap: Record<string, UserInfo>;
}

export function WorkspaceClient({ rows, userMap }: Props) {
  return rows.map((row) => {
    const user = userMap[row.userId] ?? { name: "Unknown", initials: "?" };
    return (
      <div key={row.id}>
        <Avatar initials={user.initials} />
        <span>{user.name}</span>
      </div>
    );
  });
}
```

**Notes:**
- Call `clerkClient()` (async, v6+) not the legacy sync import
- `getUserList` accepts `limit` — always pass it to avoid default pagination truncating results
- The `?? { name: "Unknown", initials: "?" }` fallback handles deleted/missing users gracefully
- This pattern works for any entity with a `userId` field: items, comments, scan results, assignments
