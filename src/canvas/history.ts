/**
 * Undo / redo over immutable snapshots. Documents share structure between
 * versions, so keeping many of them is cheap. Changes with the same `key`
 * made close together (a slider being dragged, typing) merge into one step.
 */
export class History<T> {
  private past: T[] = [];
  private future: T[] = [];
  private lastKey: string | null = null;
  private lastAt = 0;

  constructor(
    private limit = 200,
    private mergeMs = 600,
  ) {}

  /** Records `before` as an undo point for a change that has just been made. */
  push(before: T, key: string | null = null, now = Date.now()) {
    const merge =
      key !== null && key === this.lastKey && now - this.lastAt < this.mergeMs;
    if (!merge) {
      this.past.push(before);
      if (this.past.length > this.limit) this.past.shift();
    }
    this.future = [];
    this.lastKey = key;
    this.lastAt = now;
  }

  undo(current: T): T | null {
    const prev = this.past.pop();
    if (prev === undefined) return null;
    this.future.push(current);
    this.lastKey = null;
    return prev;
  }

  redo(current: T): T | null {
    const next = this.future.pop();
    if (next === undefined) return null;
    this.past.push(current);
    this.lastKey = null;
    return next;
  }

  /** Ends merging, so the next change starts a new step. */
  seal() {
    this.lastKey = null;
  }

  clear() {
    this.past = [];
    this.future = [];
    this.lastKey = null;
  }

  get canUndo() {
    return this.past.length > 0;
  }

  get canRedo() {
    return this.future.length > 0;
  }
}
