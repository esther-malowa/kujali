// libs/model/budgetting/notes/budget-notes/src/lib/domain/budget-notes.repository.ts
export interface BudgetNotesRepository {
  addNote(note: {
    budgetId: string;
    content: string;
    createdBy: string;
    createdAt: string;
  }): Promise<void>;
}
