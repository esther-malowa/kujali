import { Budget } from '../budget.interface';


export interface BudgetRecord {
  
  budget: Budget;

  
  children?: { budget: Budget }[];
}
