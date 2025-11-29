import { AddNoteToBudgetCommand } from './add-note.command';
import { FunctionHandler } from '@ngfi/functions';
import { Repository } from '@iote/cqrs';
import { ICommandHandler } from './icommand-handler.interface';
import { BudgetNote } from './budget-note.model';

export interface AddNoteToBudgetResult {
  success: boolean;
  noteId?: string;
}

export class AddNoteToBudgetHandler
  extends FunctionHandler<AddNoteToBudgetCommand, AddNoteToBudgetResult>
  implements ICommandHandler<AddNoteToBudgetCommand>
{
  constructor(private readonly budgetNotesRepo: Repository<BudgetNote>) {
    super();
  }

  async execute(command: AddNoteToBudgetCommand): Promise<AddNoteToBudgetResult> {
    if (!command.content || command.content.trim() === '') {
      throw new Error('Note content cannot be empty');
    }

    const note: BudgetNote = {
      id: `note_${Math.random().toString(36).slice(2, 10)}`,
      budgetId: command.budgetId,
      content: command.content.trim(),
      createdBy: command.createdBy,
      createdAt: new Date().toISOString(),
    };

    await this.budgetNotesRepo.create(note);

    return { success: true, noteId: note.id };
  }
}
