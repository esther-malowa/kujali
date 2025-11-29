
import { IObject } from '@iote/bricks';

export interface BudgetNote extends IObject {
  id: string;
  budgetId: string;
  content: string;
  createdBy: string;
  createdAt: string;
}
