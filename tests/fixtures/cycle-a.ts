// Fixture for tests/import-cycle.test.ts: imports cycle-b, which imports this file.
import { b } from "./cycle-b";

export const a = (): number => b();
