// Fixture for tests/import-cycle.test.ts: imports cycle-a, which imports this file.
import { a } from "./cycle-a";

export const b = (): number => a();
