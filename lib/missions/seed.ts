import type { Mission } from "./types";
import { newId } from "./id";

export function seedMissions(now = new Date()): Mission[] {
  const createdAt = now.toISOString();
  return [
    { id: newId(), title: "Do the dishes", difficulty: "easy", recurrence: { kind: "daily" }, createdAt, archived: false },
    { id: newId(), title: "Take out the trash", difficulty: "easy", recurrence: { kind: "weekly", days: [1, 4] }, createdAt, archived: false },
    { id: newId(), title: "Vacuum the living room", difficulty: "medium", recurrence: { kind: "weekly", days: [6] }, createdAt, archived: false },
    { id: newId(), title: "Deep clean the bathroom", difficulty: "hard", recurrence: { kind: "weekly", days: [0] }, createdAt, archived: false },
    { id: newId(), title: "Clear out the garage", difficulty: "boss", recurrence: { kind: "once" }, createdAt, archived: false },
  ];
}
