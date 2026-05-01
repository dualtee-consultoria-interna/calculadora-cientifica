import { HistoryEntry } from '@calc/shared';

const MAX_ENTRIES = 100;

export class HistoryService {
  private entries: HistoryEntry[] = [];

  add(entry: HistoryEntry): void {
    if (this.entries.length >= MAX_ENTRIES) {
      this.entries.shift();
    }
    this.entries.push(entry);
  }

  getAll(): HistoryEntry[] {
    return [...this.entries].reverse();
  }

  clear(): void {
    this.entries = [];
  }
}

export const historyService = new HistoryService();
