import { Component, Input, Output, ViewChild, EventEmitter } from '@angular/core';
import { Budget, BudgetRecord } from '@app/model/finance/planning/budgets';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';


@Component({
  selector: 'app-budget-table',
  templateUrl: './budget-table.component.html',
  styleUrls: ['./budget-table.component.scss'],
})
export class BudgetTableComponent {
  @Input() budgets!: { overview: BudgetRecord[], budgets: Budget[] };
  @Input() canPromote = false;

  @Output() doPromote = new EventEmitter<void>();

  dataSource = new MatTableDataSource<Budget>();
  displayedColumns: string[] = ['name', 'status', 'startYear', 'duration', 'actions'];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    this.dataSource.data = this.budgets.budgets ?? [];
  }

  promote() {
    if (this.canPromote) {
      this.doPromote.emit();
    }
  }
}
