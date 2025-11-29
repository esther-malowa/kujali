import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BudgetTableComponent } from './budget-table.component';
import { BudgetRecord } from '@app/model/finance/planning/budgets';

describe('BudgetTableComponent (Signals)', () => {
  let component: BudgetTableComponent;
  let fixture: ComponentFixture<BudgetTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BudgetTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BudgetTableComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should accept budgets input and update dataSource', () => {
    const mockBudgets: BudgetRecord[] = [
      { budget: { id: '1', name: 'Test Budget' }, children: [] } as any,
    ];

    
    component.budgets = {
  overview: mockBudgets,
  budgets: [{ id: '1', name: 'Test Budget' } as any],
};

component.canPromote = true;

    component.promote();

    expect(component.doPromote.emit).toHaveBeenCalled();
  });
});
