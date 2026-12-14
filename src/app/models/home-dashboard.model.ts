export interface HomeCashGroup {
  group_id: number | null;
  group_name: string;
  salaries: string;
  vat: string;
  expenses: string;
  starlink: string;
  total: string;
}

export interface HomeCashDashboard {
  period: string;
  salary_cash: string;
  vat_cash: string;
  expense_cash: string;
  starlink: string;
  starlink_group_id: number | null;
  total_cash: string;
  groups: HomeCashGroup[];
  overview: {
    active_employees: number;
    liquidated_salaries: number;
    salary_total: string;
    salary_transfer: string;
    expenses_total: string;
    unpaid_expenses: number;
    unpaid_expenses_total: string;
    vat_total: string;
    active_loans: number;
    loan_outstanding: string;
    loan_collected: string;
  };
}
