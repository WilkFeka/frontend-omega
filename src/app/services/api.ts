import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  CreateUserRequest,
  PermissionGroup,
  PermissionGroupRequest,
  SectionInfo,
  UpdateUserRequest,
  User,
  UserListResponse
} from '../models/user.model';
import { PortalSchedule, PortalSummary, PortalVacationRequest } from '../models/portal.model';

import {
  CreateEmployeeRequest,
  DeactivateEmployeeRequest,
  Employee,
  EmployeeGroup,
  EmployeeGroupListResponse,
  EmployeeGroupRequest,
  EmployeePosition,
  EmployeePositionListResponse,
  EmployeePositionRequest,
  EmployeeListResponse,
  UpdateEmployeeRequest,
} from '../models/employee.model';

import {
  CreateSalaryDiscountRequest,
  CreateSalaryAdditionalRequest,
  CreateSalaryRequest,
  EmployeeSalaryResponse,
  Salary,
  SalaryDiscount,
  SalaryAdditional,
  SalaryAdditionalListResponse,
  SalaryDiscountListResponse,
  SalaryMonthResponse,
  UpdateSalaryDiscountRequest,
  UpdateSalaryAdditionalRequest,
  UpdateSalaryRequest,
  SalaryGarnishment,
  SalaryGarnishmentRequest,
} from '../models/salary.model';
import {
  CreateInstallmentRequest,
  CreateLoanRequest,
  Loan,
  LoanListResponse,
  LoanInstallment,
  UpdateInstallmentRequest,
} from '../models/loan.model';
import {
  VatBeneficiary,
  VatBeneficiaryListResponse,
  VatBeneficiaryRequest,
  VatRefundDetail,
  VatRefundDetailListResponse,
  VatRefundDetailRequest,
} from '../models/vat-refund.model';
import {
  Expense,
  ExpenseAttachment,
  ExpenseListResponse,
  ExpenseRequest,
  PreviousExpenseResponse,
} from '../models/expense.model';
import { HomeCashDashboard } from '../models/home-dashboard.model';
import {
  CreateVacationRequest,
  VacationAction,
  VacationBalance,
  VacationRequest,
  VacationRequestListResponse,
} from '../models/vacation.model';
import {
  EmployeeScheduleResponse,
  RandomScheduleRequest,
  RandomScheduleResponse,
  ScheduleMonthResponse,
  ShiftAssignment,
} from '../models/schedule.model';

@Service()
export class Api {
  private readonly http = inject(HttpClient);

  getHomeCashDashboard(period: string): Observable<HomeCashDashboard> {
    return this.http.get<HomeCashDashboard>('/api/inicio/efectivo/', {
      params: { periodo: period },
      withCredentials: true,
    });
  }
  updateHomeStarlink(
    period: string,
    starlinkAmount: number,
    starlinkGroupId: number | null,
  ): Observable<unknown> {
    return this.http.patch(
      '/api/inicio/efectivo/',
      {
        period: `${period}-01`,
        starlink_amount: starlinkAmount,
        starlink_group_id: starlinkGroupId,
      },
      { withCredentials: true },
    );
  }

  // *====================== EXPENSES ======================*

  getExpenses(period: string): Observable<ExpenseListResponse> {
    return this.http.get<ExpenseListResponse>('/api/gastos/', {
      params: { periodo: period },
      withCredentials: true,
    });
  }
  createExpense(data: ExpenseRequest): Observable<Expense> {
    return this.http.post<Expense>('/api/gastos/', data, { withCredentials: true });
  }
  updateExpense(id: number, data: ExpenseRequest): Observable<Expense> {
    return this.http.patch<Expense>(`/api/gastos/${id}/`, data, { withCredentials: true });
  }
  getExpense(id: number): Observable<Expense> {
    return this.http.get<Expense>(`/api/gastos/${id}/`, { withCredentials: true });
  }
  uploadExpenseAttachment(id: number, file: File): Observable<ExpenseAttachment> {
    const data = new FormData();
    data.append('file', file);
    return this.http.post<ExpenseAttachment>(`/api/gastos/${id}/comprobantes/`, data, {
      withCredentials: true,
    });
  }
  deleteExpenseAttachment(expenseId: number, attachmentId: number): Observable<void> {
    return this.http.delete<void>(`/api/gastos/${expenseId}/comprobantes/${attachmentId}/`, {
      withCredentials: true,
    });
  }
  deleteExpense(id: number): Observable<void> {
    return this.http.delete<void>(`/api/gastos/${id}/`, { withCredentials: true });
  }
  getPreviousExpenses(period: string): Observable<PreviousExpenseResponse> {
    return this.http.get<PreviousExpenseResponse>('/api/gastos/copiar-anterior/', {
      params: { periodo: period },
      withCredentials: true,
    });
  }
  copyPreviousExpenses(
    period: string,
    expenseIds: number[],
  ): Observable<{ created: number; skipped: number }> {
    return this.http.post<{ created: number; skipped: number }>(
      '/api/gastos/copiar-anterior/',
      { period, expense_ids: expenseIds },
      { withCredentials: true },
    );
  }

  // *====================== VAT REFUNDS ======================*

  getVatBeneficiaries(period: string): Observable<VatBeneficiaryListResponse> {
    return this.http.get<VatBeneficiaryListResponse>('/api/reintegros-iva/beneficiarios/', {
      params: { periodo: period },
      withCredentials: true,
    });
  }

  getVatBeneficiary(id: number): Observable<VatBeneficiary> {
    return this.http.get<VatBeneficiary>(`/api/reintegros-iva/beneficiarios/${id}/`, {
      withCredentials: true,
    });
  }

  createVatBeneficiary(data: VatBeneficiaryRequest): Observable<VatBeneficiary> {
    return this.http.post<VatBeneficiary>('/api/reintegros-iva/beneficiarios/', data, {
      withCredentials: true,
    });
  }

  updateVatBeneficiary(id: number, data: VatBeneficiaryRequest): Observable<VatBeneficiary> {
    return this.http.patch<VatBeneficiary>(`/api/reintegros-iva/beneficiarios/${id}/`, data, {
      withCredentials: true,
    });
  }

  deleteVatBeneficiary(id: number): Observable<void> {
    return this.http.delete<void>(`/api/reintegros-iva/beneficiarios/${id}/`, {
      withCredentials: true,
    });
  }

  getVatRefundDetails(
    beneficiaryId: number,
    period: string,
  ): Observable<VatRefundDetailListResponse> {
    return this.http.get<VatRefundDetailListResponse>(
      `/api/reintegros-iva/beneficiarios/${beneficiaryId}/detalles/`,
      { params: { periodo: period }, withCredentials: true },
    );
  }

  createVatRefundDetail(
    beneficiaryId: number,
    data: VatRefundDetailRequest,
  ): Observable<VatRefundDetail> {
    return this.http.post<VatRefundDetail>(
      `/api/reintegros-iva/beneficiarios/${beneficiaryId}/detalles/`,
      data,
      { withCredentials: true },
    );
  }

  updateVatRefundDetail(
    beneficiaryId: number,
    detailId: number,
    data: VatRefundDetailRequest,
  ): Observable<VatRefundDetail> {
    return this.http.patch<VatRefundDetail>(
      `/api/reintegros-iva/beneficiarios/${beneficiaryId}/detalles/${detailId}/`,
      data,
      { withCredentials: true },
    );
  }

  deleteVatRefundDetail(beneficiaryId: number, detailId: number): Observable<void> {
    return this.http.delete<void>(
      `/api/reintegros-iva/beneficiarios/${beneficiaryId}/detalles/${detailId}/`,
      { withCredentials: true },
    );
  }

  // *====================== LOANS ======================*

  getLoans(): Observable<LoanListResponse> {
    return this.http.get<LoanListResponse>('/api/prestamos/', { withCredentials: true });
  }

  getLoan(loanId: number): Observable<Loan> {
    return this.http.get<Loan>(`/api/prestamos/${loanId}/`, { withCredentials: true });
  }

  createLoan(data: CreateLoanRequest): Observable<Loan> {
    return this.http.post<Loan>('/api/prestamos/', data, { withCredentials: true });
  }

  updateLoan(loanId: number, data: Partial<Loan>): Observable<Loan> {
    return this.http.patch<Loan>(`/api/prestamos/${loanId}/`, data, { withCredentials: true });
  }

  deleteLoan(loanId: number): Observable<void> {
    return this.http.delete<void>(`/api/prestamos/${loanId}/`, { withCredentials: true });
  }

  updateLoanInstallment(
    loanId: number,
    installmentId: number,
    data: UpdateInstallmentRequest,
  ): Observable<LoanInstallment> {
    return this.http.patch<LoanInstallment>(
      `/api/prestamos/${loanId}/cuotas/${installmentId}/`,
      data,
      { withCredentials: true },
    );
  }

  createLoanInstallment(
    loanId: number,
    data: CreateInstallmentRequest,
  ): Observable<LoanInstallment> {
    return this.http.post<LoanInstallment>(`/api/prestamos/${loanId}/cuotas/`, data, {
      withCredentials: true,
    });
  }

  deleteLoanInstallment(loanId: number, installmentId: number): Observable<void> {
    return this.http.delete<void>(`/api/prestamos/${loanId}/cuotas/${installmentId}/`, {
      withCredentials: true,
    });
  }

  // *====================== USERS ======================*

  getUsers(): Observable<UserListResponse> {
    return this.http.get<UserListResponse>('/api/users/', { withCredentials: true });
  }

  getUser(userId: number): Observable<User> {
    return this.http.get<User>(`/api/users/${userId}/`, { withCredentials: true });
  }

  createUser(data: CreateUserRequest): Observable<User> {
    return this.http.post<User>('/api/users/', data, { withCredentials: true });
  }

  updateUser(userId: number, data: UpdateUserRequest): Observable<User> {
    return this.http.patch<User>(`/api/users/${userId}/`, data, { withCredentials: true });
  }

  deactivateUser(userId: number): Observable<void> {
    return this.http.delete<void>(`/api/users/${userId}/`, { withCredentials: true });
  }

  // *====================== PERMISOS ======================*

  getSections(): Observable<{ secciones: SectionInfo[] }> {
    return this.http.get<{ secciones: SectionInfo[] }>('/api/permisos/secciones/', { withCredentials: true });
  }

  getPermissionGroups(): Observable<{ count: number; groups: PermissionGroup[] }> {
    return this.http.get<{ count: number; groups: PermissionGroup[] }>('/api/permisos/grupos/', { withCredentials: true });
  }

  createPermissionGroup(data: PermissionGroupRequest): Observable<PermissionGroup> {
    return this.http.post<PermissionGroup>('/api/permisos/grupos/', data, { withCredentials: true });
  }

  updatePermissionGroup(groupId: number, data: PermissionGroupRequest): Observable<PermissionGroup> {
    return this.http.patch<PermissionGroup>(`/api/permisos/grupos/${groupId}/`, data, { withCredentials: true });
  }

  deletePermissionGroup(groupId: number): Observable<void> {
    return this.http.delete<void>(`/api/permisos/grupos/${groupId}/`, { withCredentials: true });
  }

  // *====================== PORTAL DEL EMPLEADO ======================*

  getPortal(): Observable<PortalSummary> {
    return this.http.get<PortalSummary>('/api/portal/', { withCredentials: true });
  }

  getPortalSchedule(month: string): Observable<PortalSchedule> {
    return this.http.get<PortalSchedule>('/api/portal/horarios/', { params: { mes: month }, withCredentials: true });
  }

  createPortalVacation(data: PortalVacationRequest): Observable<VacationRequest> {
    return this.http.post<VacationRequest>('/api/portal/vacaciones/', data, { withCredentials: true });
  }

  cancelPortalVacation(requestId: number): Observable<VacationRequest> {
    return this.http.post<VacationRequest>(`/api/portal/vacaciones/${requestId}/cancelar/`, {}, { withCredentials: true });
  }

  // *====================== EMPLOYEES ======================*

  getEmployees(): Observable<EmployeeListResponse> {
    return this.http.get<EmployeeListResponse>('/api/empleados/', { withCredentials: true });
  }

  getEmployee(employeeId: number): Observable<Employee> {
    return this.http.get<Employee>(`/api/empleados/${employeeId}/`, { withCredentials: true });
  }

  createEmployee(data: CreateEmployeeRequest): Observable<Employee> {
    return this.http.post<Employee>('/api/empleados/', data, { withCredentials: true });
  }

  updateEmployee(employeeId: number, data: UpdateEmployeeRequest): Observable<Employee> {
    return this.http.patch<Employee>(`/api/empleados/${employeeId}/`, data, {
      withCredentials: true,
    });
  }

  /** CU-001-003: baja lógica, conserva el legajo y sus antecedentes. */
  deactivateEmployee(employeeId: number, data: DeactivateEmployeeRequest = {}): Observable<Employee> {
    return this.http.post<Employee>(`/api/empleados/${employeeId}/baja/`, data, {
      withCredentials: true,
    });
  }

  reactivateEmployee(employeeId: number): Observable<Employee> {
    return this.http.post<Employee>(`/api/empleados/${employeeId}/reincorporar/`, {}, {
      withCredentials: true,
    });
  }

  // *====================== VACACIONES ======================*

  getVacationRequests(): Observable<VacationRequestListResponse> {
    return this.http.get<VacationRequestListResponse>('/api/vacaciones/', { withCredentials: true });
  }

  getVacationRequest(requestId: number): Observable<VacationRequest> {
    return this.http.get<VacationRequest>(`/api/vacaciones/${requestId}/`, { withCredentials: true });
  }

  createVacationRequest(data: CreateVacationRequest): Observable<VacationRequest> {
    return this.http.post<VacationRequest>('/api/vacaciones/', data, { withCredentials: true });
  }

  resolveVacationRequest(
    requestId: number,
    action: VacationAction,
    motivo?: string,
  ): Observable<VacationRequest> {
    return this.http.post<VacationRequest>(
      `/api/vacaciones/${requestId}/${action}/`,
      motivo ? { motivo } : {},
      { withCredentials: true },
    );
  }

  updateVacationBalance(employeeId: number, anio: number, diasAsignados: number): Observable<VacationBalance> {
    return this.http.patch<VacationBalance>(
      `/api/vacaciones/saldos/${employeeId}/${anio}/`,
      { dias_asignados: diasAsignados },
      { withCredentials: true },
    );
  }

  // *====================== HORARIOS ======================*

  getScheduleMonth(month: string): Observable<ScheduleMonthResponse> {
    return this.http.get<ScheduleMonthResponse>('/api/horarios/', {
      params: { mes: month },
      withCredentials: true,
    });
  }

  saveEmployeeSchedule(
    employeeId: number,
    month: string,
    asignaciones: ShiftAssignment[],
  ): Observable<EmployeeScheduleResponse> {
    return this.http.put<EmployeeScheduleResponse>(
      `/api/horarios/empleado/${employeeId}/`,
      { asignaciones },
      { params: { mes: month }, withCredentials: true },
    );
  }

  clearScheduleMonth(month: string): Observable<{ mes: string; eliminados: number }> {
    return this.http.delete<{ mes: string; eliminados: number }>('/api/horarios/', {
      params: { mes: month },
      withCredentials: true,
    });
  }

  createRandomSchedule(data: RandomScheduleRequest): Observable<RandomScheduleResponse> {
    return this.http.post<RandomScheduleResponse>('/api/horarios/aleatorio/', data, {
      withCredentials: true,
    });
  }

  getEmployeeGroups(): Observable<EmployeeGroupListResponse> {
    return this.http.get<EmployeeGroupListResponse>('/api/empleados/grupos/', {
      withCredentials: true,
    });
  }

  createEmployeeGroup(data: EmployeeGroupRequest): Observable<EmployeeGroup> {
    return this.http.post<EmployeeGroup>('/api/empleados/grupos/', data, { withCredentials: true });
  }

  updateEmployeeGroup(groupId: number, data: EmployeeGroupRequest): Observable<EmployeeGroup> {
    return this.http.patch<EmployeeGroup>(`/api/empleados/grupos/${groupId}/`, data, {
      withCredentials: true,
    });
  }

  deleteEmployeeGroup(groupId: number): Observable<void> {
    return this.http.delete<void>(`/api/empleados/grupos/${groupId}/`, { withCredentials: true });
  }

  getEmployeePositions(): Observable<EmployeePositionListResponse> {
    return this.http.get<EmployeePositionListResponse>('/api/empleados/cargos/', {
      withCredentials: true,
    });
  }

  createEmployeePosition(data: EmployeePositionRequest): Observable<EmployeePosition> {
    return this.http.post<EmployeePosition>('/api/empleados/cargos/', data, {
      withCredentials: true,
    });
  }

  updateEmployeePosition(
    positionId: number,
    data: EmployeePositionRequest,
  ): Observable<EmployeePosition> {
    return this.http.patch<EmployeePosition>(`/api/empleados/cargos/${positionId}/`, data, {
      withCredentials: true,
    });
  }

  deleteEmployeePosition(positionId: number): Observable<void> {
    return this.http.delete<void>(`/api/empleados/cargos/${positionId}/`, {
      withCredentials: true,
    });
  }

  // *====================== SALARIES ======================*

  getSalaries(periodo: string): Observable<SalaryMonthResponse> {
    return this.http.get<SalaryMonthResponse>('/api/salarios/', {
      params: { periodo },
      withCredentials: true,
    });
  }

  getSalary(salaryId: number): Observable<Salary> {
    return this.http.get<Salary>(`/api/salarios/${salaryId}/`, { withCredentials: true });
  }

  getEmployeeSalary(employeeId: number, periodo: string): Observable<EmployeeSalaryResponse> {
    return this.http.get<EmployeeSalaryResponse>(`/api/salarios/empleado/${employeeId}/`, {
      params: { periodo },
      withCredentials: true,
    });
  }

  createSalary(data: CreateSalaryRequest): Observable<Salary> {
    return this.http.post<Salary>('/api/salarios/', data, { withCredentials: true });
  }

  updateSalary(salaryId: number, data: UpdateSalaryRequest): Observable<Salary> {
    return this.http.patch<Salary>(`/api/salarios/${salaryId}/`, data, { withCredentials: true });
  }

  deleteSalary(salaryId: number): Observable<void> {
    return this.http.delete<void>(`/api/salarios/${salaryId}/`, { withCredentials: true });
  }

  // *====================== SALARY DISCOUNTS ======================*

  getSalaryDiscounts(salaryId: number): Observable<SalaryDiscountListResponse> {
    return this.http.get<SalaryDiscountListResponse>(`/api/salarios/${salaryId}/descuentos/`, {
      withCredentials: true,
    });
  }

  createSalaryDiscount(
    salaryId: number,
    data: CreateSalaryDiscountRequest,
  ): Observable<SalaryDiscount> {
    return this.http.post<SalaryDiscount>(`/api/salarios/${salaryId}/descuentos/`, data, {
      withCredentials: true,
    });
  }

  updateSalaryDiscount(
    salaryId: number,
    discountId: number,
    data: UpdateSalaryDiscountRequest,
  ): Observable<SalaryDiscount> {
    return this.http.patch<SalaryDiscount>(
      `/api/salarios/${salaryId}/descuentos/${discountId}/`,
      data,
      { withCredentials: true },
    );
  }

  deleteSalaryDiscount(salaryId: number, discountId: number): Observable<void> {
    return this.http.delete<void>(`/api/salarios/${salaryId}/descuentos/${discountId}/`, {
      withCredentials: true,
    });
  }

  // *====================== SALARY ADDITIONALS ======================*

  getSalaryAdditionals(salaryId: number): Observable<SalaryAdditionalListResponse> {
    return this.http.get<SalaryAdditionalListResponse>(`/api/salarios/${salaryId}/adicionales/`, {
      withCredentials: true,
    });
  }

  createSalaryAdditional(
    salaryId: number,
    data: CreateSalaryAdditionalRequest,
  ): Observable<SalaryAdditional> {
    return this.http.post<SalaryAdditional>(`/api/salarios/${salaryId}/adicionales/`, data, {
      withCredentials: true,
    });
  }

  updateSalaryAdditional(
    salaryId: number,
    additionalId: number,
    data: UpdateSalaryAdditionalRequest,
  ): Observable<SalaryAdditional> {
    return this.http.patch<SalaryAdditional>(
      `/api/salarios/${salaryId}/adicionales/${additionalId}/`,
      data,
      { withCredentials: true },
    );
  }

  deleteSalaryAdditional(salaryId: number, additionalId: number): Observable<void> {
    return this.http.delete<void>(`/api/salarios/${salaryId}/adicionales/${additionalId}/`, {
      withCredentials: true,
    });
  }

  createSalaryGarnishment(
    salaryId: number,
    data: SalaryGarnishmentRequest,
  ): Observable<SalaryGarnishment> {
    return this.http.post<SalaryGarnishment>(`/api/salarios/${salaryId}/embargos/`, data, {
      withCredentials: true,
    });
  }
  updateSalaryGarnishment(
    salaryId: number,
    garnishmentId: number,
    data: SalaryGarnishmentRequest,
  ): Observable<SalaryGarnishment> {
    return this.http.patch<SalaryGarnishment>(
      `/api/salarios/${salaryId}/embargos/${garnishmentId}/`,
      data,
      { withCredentials: true },
    );
  }
  deleteSalaryGarnishment(salaryId: number, garnishmentId: number): Observable<void> {
    return this.http.delete<void>(`/api/salarios/${salaryId}/embargos/${garnishmentId}/`, {
      withCredentials: true,
    });
  }
}
