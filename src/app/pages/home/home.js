import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { MessageService } from 'primeng/api';
import { ButtonDirective } from 'primeng/button';
import { DatePicker } from 'primeng/datepicker';
import { Dialog } from 'primeng/dialog';
import { InputText } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { Toast } from 'primeng/toast';
import { Api } from '../../services/api';
import { formatMoneyInput, normalizeMoneyInput } from '../../utils/money-input';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
const _c0 = () => ({ width: "min(480px, calc(100vw - 24px))" });
const _forTrack0 = ($index, $item) => $item.group_id;
function Home_Conditional_19_Conditional_108_For_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 46)(1, "div", 47)(2, "div", 48)(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "strong", 49);
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "div", 50);
    i0.ɵɵelement(10, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "div", 51)(12, "div");
    i0.ɵɵelement(13, "i", 26);
    i0.ɵɵelementStart(14, "span");
    i0.ɵɵtext(15, "Sueldos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "strong");
    i0.ɵɵtext(17);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(18, "div");
    i0.ɵɵelement(19, "i", 27);
    i0.ɵɵelementStart(20, "span");
    i0.ɵɵtext(21, "IVA");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "strong");
    i0.ɵɵtext(23);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(24, "div");
    i0.ɵɵelement(25, "i", 28);
    i0.ɵɵelementStart(26, "span");
    i0.ɵɵtext(27, "Gastos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "strong");
    i0.ɵɵtext(29);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(30, "div");
    i0.ɵɵelement(31, "i", 29);
    i0.ɵɵelementStart(32, "span");
    i0.ɵɵtext(33, "Starlink");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "strong");
    i0.ɵɵtext(35);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const group_r3 = ctx.$implicit;
    const data_r4 = i0.ɵɵnextContext(2);
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(group_r3.group_name.charAt(0).toUpperCase());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(group_r3.group_name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.formatCurrency(group_r3.total));
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("width", ctx_r1.percent(group_r3.total, ctx_r1.groupMax(data_r4)), "%");
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(ctx_r1.formatCurrency(group_r3.salaries));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r1.formatCurrency(group_r3.vat));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r1.formatCurrency(group_r3.expenses));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r1.formatCurrency(group_r3.starlink));
} }
function Home_Conditional_19_Conditional_108_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 44);
    i0.ɵɵrepeaterCreate(1, Home_Conditional_19_Conditional_108_For_2_Template, 36, 9, "article", 46, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r4 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵrepeater(data_r4.groups);
} }
function Home_Conditional_19_Conditional_109_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 45);
    i0.ɵɵelement(1, "i", 52);
    i0.ɵɵelementStart(2, "strong");
    i0.ɵɵtext(3, "No hay efectivo asignado");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "span");
    i0.ɵɵtext(5, "Configur\u00E1 gastos, reintegros o Starlink para comenzar.");
    i0.ɵɵelementEnd()();
} }
function Home_Conditional_19_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 22)(1, "div", 23);
    i0.ɵɵelement(2, "i", 24);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div")(4, "span");
    i0.ɵɵtext(5, "Efectivo total a retirar");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "strong");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "small");
    i0.ɵɵtext(9, "Sueldos + Reintegros IVA + Gastos + Starlink");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(10, "section", 25)(11, "article");
    i0.ɵɵelement(12, "i", 26);
    i0.ɵɵelementStart(13, "div")(14, "small");
    i0.ɵɵtext(15, "Sueldos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "strong");
    i0.ɵɵtext(17);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(18, "article");
    i0.ɵɵelement(19, "i", 27);
    i0.ɵɵelementStart(20, "div")(21, "small");
    i0.ɵɵtext(22, "Reintegros IVA");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "strong");
    i0.ɵɵtext(24);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(25, "article");
    i0.ɵɵelement(26, "i", 28);
    i0.ɵɵelementStart(27, "div")(28, "small");
    i0.ɵɵtext(29, "Gastos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "strong");
    i0.ɵɵtext(31);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(32, "article");
    i0.ɵɵelement(33, "i", 29);
    i0.ɵɵelementStart(34, "div")(35, "small");
    i0.ɵɵtext(36, "Starlink");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(37, "strong");
    i0.ɵɵtext(38);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(39, "button", 30);
    i0.ɵɵlistener("click", function Home_Conditional_19_Template_button_click_39_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.openStarlink()); });
    i0.ɵɵelement(40, "i", 31);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(41, "section", 32)(42, "article", 33)(43, "span", 34);
    i0.ɵɵelement(44, "i", 26);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(45, "div")(46, "small");
    i0.ɵɵtext(47, "Empleados activos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(48, "strong");
    i0.ɵɵtext(49);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(50, "span");
    i0.ɵɵtext(51);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(52, "article", 33)(53, "span", 35);
    i0.ɵɵelement(54, "i", 36);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(55, "div")(56, "small");
    i0.ɵɵtext(57, "Total sueldos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(58, "strong");
    i0.ɵɵtext(59);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(60, "span");
    i0.ɵɵtext(61);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(62, "article", 33)(63, "span", 37);
    i0.ɵɵelement(64, "i", 28);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(65, "div")(66, "small");
    i0.ɵɵtext(67, "Gastos del per\u00EDodo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(68, "strong");
    i0.ɵɵtext(69);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(70, "span");
    i0.ɵɵtext(71);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(72, "article", 33)(73, "span", 38);
    i0.ɵɵelement(74, "i", 27);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(75, "div")(76, "small");
    i0.ɵɵtext(77, "Reintegros IVA");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(78, "strong");
    i0.ɵɵtext(79);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(80, "span");
    i0.ɵɵtext(81, "Total del per\u00EDodo");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(82, "article", 33)(83, "span", 39);
    i0.ɵɵelement(84, "i", 24);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(85, "div")(86, "small");
    i0.ɵɵtext(87, "Saldo de pr\u00E9stamos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(88, "strong");
    i0.ɵɵtext(89);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(90, "span");
    i0.ɵɵtext(91);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(92, "article", 33)(93, "span", 40);
    i0.ɵɵelement(94, "i", 41);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(95, "div")(96, "small");
    i0.ɵɵtext(97, "Cobrado en pr\u00E9stamos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(98, "strong");
    i0.ɵɵtext(99);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(100, "span");
    i0.ɵɵtext(101);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(102, "section", 42)(103, "div", 43)(104, "h2");
    i0.ɵɵtext(105, "Efectivo por grupo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(106, "span");
    i0.ɵɵtext(107, "Distribuci\u00F3n de todos los importes incluidos");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(108, Home_Conditional_19_Conditional_108_Template, 3, 0, "div", 44)(109, Home_Conditional_19_Conditional_109_Template, 6, 0, "div", 45);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const data_r4 = ctx;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(ctx_r1.formatCurrency(data_r4.total_cash));
    i0.ɵɵadvance(10);
    i0.ɵɵtextInterpolate(ctx_r1.formatCurrency(data_r4.salary_cash));
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(ctx_r1.formatCurrency(data_r4.vat_cash));
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(ctx_r1.formatCurrency(data_r4.expense_cash));
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(ctx_r1.formatCurrency(data_r4.starlink));
    i0.ɵɵadvance();
    i0.ɵɵproperty("text", true)("rounded", true);
    i0.ɵɵadvance(10);
    i0.ɵɵtextInterpolate(data_r4.overview.active_employees);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", data_r4.overview.liquidated_salaries, " liquidados");
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate(ctx_r1.formatCurrency(data_r4.overview.salary_total));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", ctx_r1.formatCurrency(data_r4.overview.salary_transfer), " por transferencia");
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate(ctx_r1.formatCurrency(data_r4.overview.expenses_total));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", data_r4.overview.unpaid_expenses, " pendientes \u00B7 ", ctx_r1.formatCurrency(data_r4.overview.unpaid_expenses_total));
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate(ctx_r1.formatCurrency(data_r4.overview.vat_total));
    i0.ɵɵadvance(10);
    i0.ɵɵtextInterpolate(ctx_r1.formatCurrency(data_r4.overview.loan_outstanding));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", data_r4.overview.active_loans, " activos");
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate(ctx_r1.formatCurrency(data_r4.overview.loan_collected));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Durante ", ctx_r1.periodLabel());
    i0.ɵɵadvance(7);
    i0.ɵɵconditional(data_r4.groups.length ? 108 : 109);
} }
function Home_Conditional_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 12);
    i0.ɵɵelement(1, "i", 53);
    i0.ɵɵtext(2, " Cargando resumen...");
    i0.ɵɵelementEnd();
} }
export class Home {
    api = inject(Api);
    messages = inject(MessageService);
    periodDate = signal(new Date(new Date().getFullYear(), new Date().getMonth(), 1), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "periodDate" }] : /* istanbul ignore next */ []));
    dashboard = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "dashboard" }] : /* istanbul ignore next */ []));
    groups = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "groups" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    starlinkVisible = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "starlinkVisible" }] : /* istanbul ignore next */ []));
    starlinkAmount = '';
    starlinkGroupId = null;
    groupOptions = computed(() => [
        { label: 'Sin grupo', value: null },
        ...this.groups().map((group) => ({ label: group.nombre, value: group.id })),
    ], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "groupOptions" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        void Promise.all([this.load(), this.loadGroups()]);
    }
    async load() {
        this.loading.set(true);
        try {
            this.dashboard.set(await firstValueFrom(this.api.getHomeCashDashboard(this.period())));
        }
        catch (error) {
            this.showError(error);
        }
        finally {
            this.loading.set(false);
        }
    }
    async loadGroups() {
        try {
            const response = await firstValueFrom(this.api.getEmployeeGroups());
            this.groups.set(response.groups);
        }
        catch (error) {
            this.showError(error);
        }
    }
    changePeriod(value) {
        if (!value)
            return;
        this.periodDate.set(new Date(value.getFullYear(), value.getMonth(), 1));
        void this.load();
    }
    movePeriod(offset) {
        const value = this.periodDate();
        this.changePeriod(new Date(value.getFullYear(), value.getMonth() + offset, 1));
    }
    openStarlink() {
        const data = this.dashboard();
        this.starlinkAmount = data?.starlink ?? '';
        this.starlinkGroupId = data?.starlink_group_id ?? null;
        this.starlinkVisible.set(true);
    }
    updateStarlinkAmount(value) {
        const normalized = normalizeMoneyInput(value);
        if (normalized !== null)
            this.starlinkAmount = normalized;
    }
    formatMoneyInput(value) {
        return formatMoneyInput(value);
    }
    async saveStarlink() {
        const amount = Number(this.starlinkAmount || 0);
        if (!Number.isFinite(amount) || amount < 0) {
            this.messages.add({
                severity: 'error',
                summary: 'Error',
                detail: 'Ingresá un importe válido.',
            });
            return;
        }
        this.saving.set(true);
        try {
            await firstValueFrom(this.api.updateHomeStarlink(this.period(), amount, this.starlinkGroupId));
            this.starlinkVisible.set(false);
            await this.load();
            this.messages.add({
                severity: 'success',
                summary: 'Correcto',
                detail: 'Starlink actualizado para el período.',
            });
        }
        catch (error) {
            this.showError(error);
        }
        finally {
            this.saving.set(false);
        }
    }
    formatCurrency(value) {
        return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(Number(value ?? 0));
    }
    percent(value, total) {
        const denominator = Number(total);
        return denominator > 0 ? Math.min(100, Math.max(0, (Number(value) / denominator) * 100)) : 0;
    }
    groupMax(data) {
        return Math.max(0, ...data.groups.map((group) => Number(group.total)));
    }
    periodLabel() {
        const label = new Intl.DateTimeFormat('es-AR', { month: 'long', year: 'numeric' }).format(this.periodDate());
        return label[0].toUpperCase() + label.slice(1);
    }
    period() {
        const value = this.periodDate();
        return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}`;
    }
    showError(error) {
        this.messages.add({
            severity: 'error',
            summary: 'Error',
            detail: error instanceof HttpErrorResponse && error.error?.detail
                ? error.error.detail
                : 'No se pudo cargar la información.',
        });
    }
    static ɵfac = function Home_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || Home)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: Home, selectors: [["app-home"]], features: [i0.ɵɵProvidersFeature([MessageService])], decls: 39, vars: 18, consts: [["position", "bottom-right"], [1, "home-page"], [1, "page-header"], [1, "eyebrow"], [1, "period-selector"], ["for", "home_period"], [1, "period-navigation"], ["type", "button", "aria-label", "Mes anterior", 3, "click"], [1, "pi", "pi-chevron-left"], ["inputId", "home_period", "view", "month", "dateFormat", "mm/yy", 3, "ngModelChange", "showIcon", "readonlyInput", "ngModel"], ["type", "button", "aria-label", "Mes siguiente", 3, "click"], [1, "pi", "pi-chevron-right"], [1, "loading"], ["header", "Configurar Starlink", 3, "visibleChange", "visible", "modal", "draggable", "resizable"], [1, "starlink-form", 3, "ngSubmit"], [1, "field"], [1, "money-input"], ["pInputText", "", "name", "starlink_amount", "type", "text", "inputmode", "decimal", 3, "ngModelChange", "ngModel"], ["name", "starlink_group", "optionLabel", "label", "optionValue", "value", "appendTo", "body", 3, "ngModelChange", "options", "ngModel"], [1, "dialog-actions"], ["pButton", "", "type", "button", "severity", "secondary", 3, "click", "outlined"], ["pButton", "", "type", "submit", 3, "loading"], [1, "total-cash-card"], [1, "cash-icon"], [1, "pi", "pi-money-bill"], [1, "source-grid"], [1, "pi", "pi-users"], [1, "pi", "pi-receipt"], [1, "pi", "pi-wallet"], [1, "pi", "pi-wifi"], ["pButton", "", "type", "button", "aria-label", "Configurar Starlink", 3, "click", "text", "rounded"], [1, "pi", "pi-pencil"], [1, "overview-grid"], [1, "overview-card"], [1, "overview-icon", "employees"], [1, "overview-icon", "salaries"], [1, "pi", "pi-id-card"], [1, "overview-icon", "expenses"], [1, "overview-icon", "vat"], [1, "overview-icon", "loans"], [1, "overview-icon", "collected"], [1, "pi", "pi-check-circle"], [1, "groups-card"], [1, "section-heading"], [1, "group-list"], [1, "empty"], [1, "group-row"], [1, "group-card-head"], [1, "group-name"], [1, "group-total-value"], [1, "group-progress"], [1, "group-breakdown"], [1, "pi", "pi-chart-pie"], [1, "pi", "pi-spinner", "pi-spin"]], template: function Home_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "p-toast", 0);
            i0.ɵɵelementStart(1, "section", 1)(2, "header", 2)(3, "div")(4, "span", 3);
            i0.ɵɵtext(5, "Resumen general");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "h1");
            i0.ɵɵtext(7, "Inicio");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(8, "p");
            i0.ɵɵtext(9);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(10, "div", 4)(11, "label", 5);
            i0.ɵɵtext(12, "Per\u00EDodo");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "div", 6)(14, "button", 7);
            i0.ɵɵlistener("click", function Home_Template_button_click_14_listener() { return ctx.movePeriod(-1); });
            i0.ɵɵelement(15, "i", 8);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "p-datepicker", 9);
            i0.ɵɵlistener("ngModelChange", function Home_Template_p_datepicker_ngModelChange_16_listener($event) { return ctx.changePeriod($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(17, "button", 10);
            i0.ɵɵlistener("click", function Home_Template_button_click_17_listener() { return ctx.movePeriod(1); });
            i0.ɵɵelement(18, "i", 11);
            i0.ɵɵelementEnd()()()();
            i0.ɵɵconditionalCreate(19, Home_Conditional_19_Template, 110, 20)(20, Home_Conditional_20_Template, 3, 0, "div", 12);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "p-dialog", 13);
            i0.ɵɵlistener("visibleChange", function Home_Template_p_dialog_visibleChange_21_listener($event) { return ctx.starlinkVisible.set($event); });
            i0.ɵɵelementStart(22, "form", 14);
            i0.ɵɵlistener("ngSubmit", function Home_Template_form_ngSubmit_22_listener() { return ctx.saveStarlink(); });
            i0.ɵɵelementStart(23, "div", 15)(24, "label");
            i0.ɵɵtext(25);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(26, "div", 16)(27, "span");
            i0.ɵɵtext(28, "$");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(29, "input", 17);
            i0.ɵɵlistener("ngModelChange", function Home_Template_input_ngModelChange_29_listener($event) { return ctx.updateStarlinkAmount($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(30, "div", 15)(31, "label");
            i0.ɵɵtext(32, "Grupo");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(33, "p-select", 18);
            i0.ɵɵtwoWayListener("ngModelChange", function Home_Template_p_select_ngModelChange_33_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.starlinkGroupId, $event) || (ctx.starlinkGroupId = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(34, "div", 19)(35, "button", 20);
            i0.ɵɵlistener("click", function Home_Template_button_click_35_listener() { return ctx.starlinkVisible.set(false); });
            i0.ɵɵtext(36, " Cancelar");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(37, "button", 21);
            i0.ɵɵtext(38, "Guardar");
            i0.ɵɵelementEnd()()()();
        } if (rf & 2) {
            let tmp_5_0;
            i0.ɵɵadvance(9);
            i0.ɵɵtextInterpolate1("Efectivo necesario para ", ctx.periodLabel(), ".");
            i0.ɵɵadvance(7);
            i0.ɵɵproperty("showIcon", true)("readonlyInput", true)("ngModel", ctx.periodDate());
            i0.ɵɵcontrol();
            i0.ɵɵadvance(3);
            i0.ɵɵconditional((tmp_5_0 = ctx.dashboard()) ? 19 : ctx.loading() ? 20 : -1, tmp_5_0);
            i0.ɵɵadvance(2);
            i0.ɵɵstyleMap(i0.ɵɵpureFunction0(17, _c0));
            i0.ɵɵproperty("visible", ctx.starlinkVisible())("modal", true)("draggable", false)("resizable", false);
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate1("Importe de ", ctx.periodLabel());
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("ngModel", ctx.formatMoneyInput(ctx.starlinkAmount));
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("options", ctx.groupOptions());
            i0.ɵɵtwoWayProperty("ngModel", ctx.starlinkGroupId);
            i0.ɵɵcontrol();
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("outlined", true);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("loading", ctx.saving());
        } }, dependencies: [FormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.NgModel, i1.NgForm, ButtonDirective, DatePicker, Dialog, InputText, Select, Toast], styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n.home-page[_ngcontent-%COMP%] {\n  min-height: calc(100vh - 72px);\n  padding: 32px 32px 48px 96px;\n  color: #18181b;\n  background: #f8fafc;\n}\n.page-header[_ngcontent-%COMP%], \n.total-cash-card[_ngcontent-%COMP%], \n.source-grid[_ngcontent-%COMP%], \n.overview-grid[_ngcontent-%COMP%], \n.groups-card[_ngcontent-%COMP%] {\n  max-width: 1500px;\n  margin-left: auto;\n  margin-right: auto;\n}\n.page-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 24px;\n  margin-bottom: 24px;\n}\n.eyebrow[_ngcontent-%COMP%] {\n  color: #9810d5;\n  font-size: 0.76rem;\n  font-weight: 700;\n  text-transform: uppercase;\n}\n.page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 4px 0 5px;\n  font-size: 2rem;\n}\n.page-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #71717a;\n}\n.period-selector[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.period-selector[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  font-weight: 600;\n}\n.period-navigation[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.period-navigation[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] {\n  display: grid;\n  width: 38px;\n  height: 38px;\n  place-items: center;\n  color: #7e22ce;\n  background: #fff;\n  border: 1px solid #d8b4fe;\n  border-radius: 9px;\n}\n.period-navigation[_ngcontent-%COMP%]   p-datepicker[_ngcontent-%COMP%], \n[_nghost-%COMP%]     .period-navigation .p-datepicker {\n  width: 180px;\n}\n.total-cash-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n  padding: 25px;\n  color: #fff;\n  background: linear-gradient(120deg, #6b21a8, #b100e8);\n  border-radius: 18px;\n  box-shadow: 0 14px 30px rgba(126, 34, 206, 0.2);\n}\n.cash-icon[_ngcontent-%COMP%] {\n  display: grid;\n  width: 58px;\n  height: 58px;\n  flex: 0 0 58px;\n  place-items: center;\n  background: rgba(255, 255, 255, 0.16);\n  border-radius: 15px;\n}\n.total-cash-card[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:last-child {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n.total-cash-card[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  font-weight: 700;\n  text-transform: uppercase;\n}\n.total-cash-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 2rem;\n}\n.total-cash-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  opacity: 0.82;\n}\n.source-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 13px;\n  margin-top: 16px;\n  margin-bottom: 20px;\n}\n.source-grid[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] {\n  display: flex;\n  min-width: 0;\n  align-items: center;\n  gap: 12px;\n  padding: 16px;\n  background: #fff;\n  border: 1px solid #e4e4e7;\n  border-radius: 13px;\n}\n.source-grid[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]    > i[_ngcontent-%COMP%] {\n  display: grid;\n  width: 40px;\n  height: 40px;\n  flex: 0 0 40px;\n  place-items: center;\n  color: #9810d5;\n  background: #f5e6fb;\n  border-radius: 11px;\n}\n.source-grid[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: flex;\n  min-width: 0;\n  flex: 1;\n  flex-direction: column;\n  gap: 3px;\n}\n.source-grid[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #71717a;\n}\n.source-grid[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  overflow-wrap: anywhere;\n}\n.overview-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 13px;\n  margin-bottom: 20px;\n}\n.overview-card[_ngcontent-%COMP%] {\n  display: flex;\n  min-width: 0;\n  align-items: center;\n  gap: 13px;\n  padding: 16px;\n  background: #fff;\n  border: 1px solid #e4e4e7;\n  border-radius: 13px;\n  box-shadow: 0 2px 7px rgba(24, 24, 27, 0.03);\n}\n.overview-icon[_ngcontent-%COMP%] {\n  display: grid;\n  width: 43px;\n  height: 43px;\n  flex: 0 0 43px;\n  place-items: center;\n  border-radius: 12px;\n}\n.overview-icon.employees[_ngcontent-%COMP%] {\n  color: #7e22ce;\n  background: #f5e6fb;\n}\n.overview-icon.salaries[_ngcontent-%COMP%] {\n  color: #2563eb;\n  background: #dbeafe;\n}\n.overview-icon.expenses[_ngcontent-%COMP%] {\n  color: #c2410c;\n  background: #ffedd5;\n}\n.overview-icon.vat[_ngcontent-%COMP%] {\n  color: #0891b2;\n  background: #cffafe;\n}\n.overview-icon.loans[_ngcontent-%COMP%] {\n  color: #a16207;\n  background: #fef3c7;\n}\n.overview-icon.collected[_ngcontent-%COMP%] {\n  color: #15803d;\n  background: #dcfce7;\n}\n.overview-card[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  gap: 2px;\n}\n.overview-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #71717a;\n  font-size: 0.72rem;\n}\n.overview-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  overflow-wrap: anywhere;\n  font-size: 1rem;\n}\n.overview-card[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  color: #a1a1aa;\n  font-size: 0.67rem;\n}\n.groups-card[_ngcontent-%COMP%] {\n  overflow: hidden;\n  background: #fff;\n  border: 1px solid #e4e4e7;\n  border-radius: 15px;\n}\n.section-heading[_ngcontent-%COMP%] {\n  padding: 19px 20px;\n  border-bottom: 1px solid #e4e4e7;\n}\n.section-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 3px;\n  font-size: 1rem;\n}\n.section-heading[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #71717a;\n  font-size: 0.76rem;\n}\n.group-row[_ngcontent-%COMP%] {\n  padding: 16px;\n  background: #fff;\n  border: 1px solid #e4e4e7;\n  border-radius: 14px;\n  box-shadow: 0 2px 8px rgba(24, 24, 27, 0.035);\n}\n.group-list[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 13px;\n  padding: 16px;\n  background: #f8fafc;\n}\n.group-card-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.group-name[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.group-name[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: grid;\n  width: 34px;\n  height: 34px;\n  place-items: center;\n  color: #7e22ce;\n  background: #f5e6fb;\n  border-radius: 50%;\n}\n.group-total-value[_ngcontent-%COMP%] {\n  color: #7e22ce;\n  font-size: 1rem;\n}\n.group-progress[_ngcontent-%COMP%] {\n  overflow: hidden;\n  height: 7px;\n  margin: 14px 0;\n  background: #f4f4f5;\n  border-radius: 999px;\n}\n.group-progress[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  height: 100%;\n  background: linear-gradient(90deg, #7e22ce, #c026d3);\n  border-radius: inherit;\n  transition: width 300ms ease;\n}\n.group-breakdown[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 7px;\n}\n.group-breakdown[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 20px minmax(0, 1fr) auto;\n  align-items: center;\n  gap: 5px;\n  padding: 7px 8px;\n  background: #fafafa;\n  border-radius: 8px;\n}\n.group-breakdown[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  color: #a855f7;\n  font-size: 0.72rem;\n}\n.group-breakdown[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #71717a;\n  font-size: 0.67rem;\n}\n.group-breakdown[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n}\n.empty[_ngcontent-%COMP%], \n.loading[_ngcontent-%COMP%] {\n  display: flex;\n  min-height: 200px;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  gap: 7px;\n  color: #71717a;\n}\n.starlink-form[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 15px;\n}\n.field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.76rem;\n  font-weight: 600;\n}\n.money-input[_ngcontent-%COMP%] {\n  position: relative;\n}\n.money-input[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  left: 12px;\n  z-index: 2;\n  transform: translateY(-50%);\n}\n.money-input[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding-left: 28px;\n}\n.dialog-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 9px;\n}\n@media (max-width: 900px) {\n  .source-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .overview-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .group-list[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 768px) {\n  .home-page[_ngcontent-%COMP%] {\n    min-height: calc(100vh - 64px);\n    padding: 20px 14px 28px;\n  }\n  .page-header[_ngcontent-%COMP%] {\n    align-items: stretch;\n    flex-direction: column;\n  }\n  .period-navigation[_ngcontent-%COMP%]   p-datepicker[_ngcontent-%COMP%], \n   [_nghost-%COMP%]     .period-navigation .p-datepicker {\n    width: 100%;\n    flex: 1;\n  }\n  .total-cash-card[_ngcontent-%COMP%] {\n    padding: 18px;\n  }\n  .total-cash-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n    font-size: 1.5rem;\n  }\n  .source-grid[_ngcontent-%COMP%] {\n    gap: 10px;\n  }\n  .source-grid[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n  .group-row[_ngcontent-%COMP%] {\n    padding: 13px;\n  }\n  .overview-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 10px;\n  }\n  .group-list[_ngcontent-%COMP%] {\n    padding: 10px;\n  }\n  .group-breakdown[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(Home, [{
        type: Component,
        args: [{ selector: 'app-home', imports: [FormsModule, ButtonDirective, DatePicker, Dialog, InputText, Select, Toast], providers: [MessageService], template: "<p-toast position=\"bottom-right\" />\n<section class=\"home-page\">\n  <header class=\"page-header\">\n    <div>\n      <span class=\"eyebrow\">Resumen general</span>\n      <h1>Inicio</h1>\n      <p>Efectivo necesario para {{ periodLabel() }}.</p>\n    </div>\n    <div class=\"period-selector\">\n      <label for=\"home_period\">Per\u00EDodo</label>\n      <div class=\"period-navigation\">\n        <button type=\"button\" aria-label=\"Mes anterior\" (click)=\"movePeriod(-1)\">\n          <i class=\"pi pi-chevron-left\"></i></button\n        ><p-datepicker\n          inputId=\"home_period\"\n          view=\"month\"\n          dateFormat=\"mm/yy\"\n          [showIcon]=\"true\"\n          [readonlyInput]=\"true\"\n          [ngModel]=\"periodDate()\"\n          (ngModelChange)=\"changePeriod($event)\"\n        /><button type=\"button\" aria-label=\"Mes siguiente\" (click)=\"movePeriod(1)\">\n          <i class=\"pi pi-chevron-right\"></i>\n        </button>\n      </div>\n    </div>\n  </header>\n  @if (dashboard(); as data) {\n    <article class=\"total-cash-card\">\n      <div class=\"cash-icon\"><i class=\"pi pi-money-bill\"></i></div>\n      <div>\n        <span>Efectivo total a retirar</span><strong>{{ formatCurrency(data.total_cash) }}</strong\n        ><small>Sueldos + Reintegros IVA + Gastos + Starlink</small>\n      </div>\n    </article>\n    <section class=\"source-grid\">\n      <article>\n        <i class=\"pi pi-users\"></i>\n        <div>\n          <small>Sueldos</small><strong>{{ formatCurrency(data.salary_cash) }}</strong>\n        </div>\n      </article>\n      <article>\n        <i class=\"pi pi-receipt\"></i>\n        <div>\n          <small>Reintegros IVA</small><strong>{{ formatCurrency(data.vat_cash) }}</strong>\n        </div>\n      </article>\n      <article>\n        <i class=\"pi pi-wallet\"></i>\n        <div>\n          <small>Gastos</small><strong>{{ formatCurrency(data.expense_cash) }}</strong>\n        </div>\n      </article>\n      <article>\n        <i class=\"pi pi-wifi\"></i>\n        <div>\n          <small>Starlink</small><strong>{{ formatCurrency(data.starlink) }}</strong>\n        </div>\n        <button\n          pButton\n          type=\"button\"\n          [text]=\"true\"\n          [rounded]=\"true\"\n          aria-label=\"Configurar Starlink\"\n          (click)=\"openStarlink()\"\n        >\n          <i class=\"pi pi-pencil\"></i>\n        </button>\n      </article>\n    </section>\n    <section class=\"overview-grid\">\n      <article class=\"overview-card\">\n        <span class=\"overview-icon employees\"><i class=\"pi pi-users\"></i></span>\n        <div>\n          <small>Empleados activos</small><strong>{{ data.overview.active_employees }}</strong\n          ><span>{{ data.overview.liquidated_salaries }} liquidados</span>\n        </div>\n      </article>\n      <article class=\"overview-card\">\n        <span class=\"overview-icon salaries\"><i class=\"pi pi-id-card\"></i></span>\n        <div>\n          <small>Total sueldos</small\n          ><strong>{{ formatCurrency(data.overview.salary_total) }}</strong\n          ><span>{{ formatCurrency(data.overview.salary_transfer) }} por transferencia</span>\n        </div>\n      </article>\n      <article class=\"overview-card\">\n        <span class=\"overview-icon expenses\"><i class=\"pi pi-wallet\"></i></span>\n        <div>\n          <small>Gastos del per\u00EDodo</small\n          ><strong>{{ formatCurrency(data.overview.expenses_total) }}</strong\n          ><span\n            >{{ data.overview.unpaid_expenses }} pendientes \u00B7\n            {{ formatCurrency(data.overview.unpaid_expenses_total) }}</span\n          >\n        </div>\n      </article>\n      <article class=\"overview-card\">\n        <span class=\"overview-icon vat\"><i class=\"pi pi-receipt\"></i></span>\n        <div>\n          <small>Reintegros IVA</small><strong>{{ formatCurrency(data.overview.vat_total) }}</strong\n          ><span>Total del per\u00EDodo</span>\n        </div>\n      </article>\n      <article class=\"overview-card\">\n        <span class=\"overview-icon loans\"><i class=\"pi pi-money-bill\"></i></span>\n        <div>\n          <small>Saldo de pr\u00E9stamos</small\n          ><strong>{{ formatCurrency(data.overview.loan_outstanding) }}</strong\n          ><span>{{ data.overview.active_loans }} activos</span>\n        </div>\n      </article>\n      <article class=\"overview-card\">\n        <span class=\"overview-icon collected\"><i class=\"pi pi-check-circle\"></i></span>\n        <div>\n          <small>Cobrado en pr\u00E9stamos</small\n          ><strong>{{ formatCurrency(data.overview.loan_collected) }}</strong\n          ><span>Durante {{ periodLabel() }}</span>\n        </div>\n      </article>\n    </section>\n    <section class=\"groups-card\">\n      <div class=\"section-heading\">\n        <h2>Efectivo por grupo</h2>\n        <span>Distribuci\u00F3n de todos los importes incluidos</span>\n      </div>\n      @if (data.groups.length) {\n        <div class=\"group-list\">\n          @for (group of data.groups; track group.group_id) {\n            <article class=\"group-row\">\n              <div class=\"group-card-head\">\n                <div class=\"group-name\">\n                  <span>{{ group.group_name.charAt(0).toUpperCase() }}</span\n                  ><strong>{{ group.group_name }}</strong>\n                </div>\n                <strong class=\"group-total-value\">{{ formatCurrency(group.total) }}</strong>\n              </div>\n              <div class=\"group-progress\">\n                <span [style.width.%]=\"percent(group.total, groupMax(data))\"></span>\n              </div>\n              <div class=\"group-breakdown\">\n                <div>\n                  <i class=\"pi pi-users\"></i><span>Sueldos</span\n                  ><strong>{{ formatCurrency(group.salaries) }}</strong>\n                </div>\n                <div>\n                  <i class=\"pi pi-receipt\"></i><span>IVA</span\n                  ><strong>{{ formatCurrency(group.vat) }}</strong>\n                </div>\n                <div>\n                  <i class=\"pi pi-wallet\"></i><span>Gastos</span\n                  ><strong>{{ formatCurrency(group.expenses) }}</strong>\n                </div>\n                <div>\n                  <i class=\"pi pi-wifi\"></i><span>Starlink</span\n                  ><strong>{{ formatCurrency(group.starlink) }}</strong>\n                </div>\n              </div>\n            </article>\n          }\n        </div>\n      } @else {\n        <div class=\"empty\">\n          <i class=\"pi pi-chart-pie\"></i><strong>No hay efectivo asignado</strong\n          ><span>Configur\u00E1 gastos, reintegros o Starlink para comenzar.</span>\n        </div>\n      }\n    </section>\n  } @else if (loading()) {\n    <div class=\"loading\"><i class=\"pi pi-spinner pi-spin\"></i> Cargando resumen...</div>\n  }\n</section>\n<p-dialog\n  [visible]=\"starlinkVisible()\"\n  (visibleChange)=\"starlinkVisible.set($event)\"\n  header=\"Configurar Starlink\"\n  [modal]=\"true\"\n  [draggable]=\"false\"\n  [resizable]=\"false\"\n  [style]=\"{ width: 'min(480px, calc(100vw - 24px))' }\"\n  ><form class=\"starlink-form\" (ngSubmit)=\"saveStarlink()\">\n    <div class=\"field\">\n      <label>Importe de {{ periodLabel() }}</label>\n      <div class=\"money-input\">\n        <span>$</span\n        ><input\n          pInputText\n          name=\"starlink_amount\"\n          type=\"text\"\n          inputmode=\"decimal\"\n          [ngModel]=\"formatMoneyInput(starlinkAmount)\"\n          (ngModelChange)=\"updateStarlinkAmount($event)\"\n        />\n      </div>\n    </div>\n    <div class=\"field\">\n      <label>Grupo</label\n      ><p-select\n        name=\"starlink_group\"\n        [options]=\"groupOptions()\"\n        optionLabel=\"label\"\n        optionValue=\"value\"\n        [(ngModel)]=\"starlinkGroupId\"\n        appendTo=\"body\"\n      />\n    </div>\n    <div class=\"dialog-actions\">\n      <button\n        pButton\n        type=\"button\"\n        severity=\"secondary\"\n        [outlined]=\"true\"\n        (click)=\"starlinkVisible.set(false)\"\n      >\n        Cancelar</button\n      ><button pButton type=\"submit\" [loading]=\"saving()\">Guardar</button>\n    </div>\n  </form></p-dialog\n>\n", styles: [":host {\n  display: block;\n}\n.home-page {\n  min-height: calc(100vh - 72px);\n  padding: 32px 32px 48px 96px;\n  color: #18181b;\n  background: #f8fafc;\n}\n.page-header,\n.total-cash-card,\n.source-grid,\n.overview-grid,\n.groups-card {\n  max-width: 1500px;\n  margin-left: auto;\n  margin-right: auto;\n}\n.page-header {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 24px;\n  margin-bottom: 24px;\n}\n.eyebrow {\n  color: #9810d5;\n  font-size: 0.76rem;\n  font-weight: 700;\n  text-transform: uppercase;\n}\n.page-header h1 {\n  margin: 4px 0 5px;\n  font-size: 2rem;\n}\n.page-header p {\n  margin: 0;\n  color: #71717a;\n}\n.period-selector {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.period-selector label {\n  font-size: 0.72rem;\n  font-weight: 600;\n}\n.period-navigation {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.period-navigation > button {\n  display: grid;\n  width: 38px;\n  height: 38px;\n  place-items: center;\n  color: #7e22ce;\n  background: #fff;\n  border: 1px solid #d8b4fe;\n  border-radius: 9px;\n}\n.period-navigation p-datepicker,\n:host ::ng-deep .period-navigation .p-datepicker {\n  width: 180px;\n}\n.total-cash-card {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n  padding: 25px;\n  color: #fff;\n  background: linear-gradient(120deg, #6b21a8, #b100e8);\n  border-radius: 18px;\n  box-shadow: 0 14px 30px rgba(126, 34, 206, 0.2);\n}\n.cash-icon {\n  display: grid;\n  width: 58px;\n  height: 58px;\n  flex: 0 0 58px;\n  place-items: center;\n  background: rgba(255, 255, 255, 0.16);\n  border-radius: 15px;\n}\n.total-cash-card > div:last-child {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n.total-cash-card span {\n  font-size: 0.78rem;\n  font-weight: 700;\n  text-transform: uppercase;\n}\n.total-cash-card strong {\n  font-size: 2rem;\n}\n.total-cash-card small {\n  opacity: 0.82;\n}\n.source-grid {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 13px;\n  margin-top: 16px;\n  margin-bottom: 20px;\n}\n.source-grid article {\n  display: flex;\n  min-width: 0;\n  align-items: center;\n  gap: 12px;\n  padding: 16px;\n  background: #fff;\n  border: 1px solid #e4e4e7;\n  border-radius: 13px;\n}\n.source-grid article > i {\n  display: grid;\n  width: 40px;\n  height: 40px;\n  flex: 0 0 40px;\n  place-items: center;\n  color: #9810d5;\n  background: #f5e6fb;\n  border-radius: 11px;\n}\n.source-grid article > div {\n  display: flex;\n  min-width: 0;\n  flex: 1;\n  flex-direction: column;\n  gap: 3px;\n}\n.source-grid small {\n  color: #71717a;\n}\n.source-grid strong {\n  overflow-wrap: anywhere;\n}\n.overview-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 13px;\n  margin-bottom: 20px;\n}\n.overview-card {\n  display: flex;\n  min-width: 0;\n  align-items: center;\n  gap: 13px;\n  padding: 16px;\n  background: #fff;\n  border: 1px solid #e4e4e7;\n  border-radius: 13px;\n  box-shadow: 0 2px 7px rgba(24, 24, 27, 0.03);\n}\n.overview-icon {\n  display: grid;\n  width: 43px;\n  height: 43px;\n  flex: 0 0 43px;\n  place-items: center;\n  border-radius: 12px;\n}\n.overview-icon.employees {\n  color: #7e22ce;\n  background: #f5e6fb;\n}\n.overview-icon.salaries {\n  color: #2563eb;\n  background: #dbeafe;\n}\n.overview-icon.expenses {\n  color: #c2410c;\n  background: #ffedd5;\n}\n.overview-icon.vat {\n  color: #0891b2;\n  background: #cffafe;\n}\n.overview-icon.loans {\n  color: #a16207;\n  background: #fef3c7;\n}\n.overview-icon.collected {\n  color: #15803d;\n  background: #dcfce7;\n}\n.overview-card > div {\n  display: flex;\n  min-width: 0;\n  flex-direction: column;\n  gap: 2px;\n}\n.overview-card small {\n  color: #71717a;\n  font-size: 0.72rem;\n}\n.overview-card strong {\n  overflow-wrap: anywhere;\n  font-size: 1rem;\n}\n.overview-card > div > span {\n  color: #a1a1aa;\n  font-size: 0.67rem;\n}\n.groups-card {\n  overflow: hidden;\n  background: #fff;\n  border: 1px solid #e4e4e7;\n  border-radius: 15px;\n}\n.section-heading {\n  padding: 19px 20px;\n  border-bottom: 1px solid #e4e4e7;\n}\n.section-heading h2 {\n  margin: 0 0 3px;\n  font-size: 1rem;\n}\n.section-heading span {\n  color: #71717a;\n  font-size: 0.76rem;\n}\n.group-row {\n  padding: 16px;\n  background: #fff;\n  border: 1px solid #e4e4e7;\n  border-radius: 14px;\n  box-shadow: 0 2px 8px rgba(24, 24, 27, 0.035);\n}\n.group-list {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 13px;\n  padding: 16px;\n  background: #f8fafc;\n}\n.group-card-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.group-name {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.group-name span {\n  display: grid;\n  width: 34px;\n  height: 34px;\n  place-items: center;\n  color: #7e22ce;\n  background: #f5e6fb;\n  border-radius: 50%;\n}\n.group-total-value {\n  color: #7e22ce;\n  font-size: 1rem;\n}\n.group-progress {\n  overflow: hidden;\n  height: 7px;\n  margin: 14px 0;\n  background: #f4f4f5;\n  border-radius: 999px;\n}\n.group-progress span {\n  display: block;\n  height: 100%;\n  background: linear-gradient(90deg, #7e22ce, #c026d3);\n  border-radius: inherit;\n  transition: width 300ms ease;\n}\n.group-breakdown {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 7px;\n}\n.group-breakdown > div {\n  display: grid;\n  grid-template-columns: 20px minmax(0, 1fr) auto;\n  align-items: center;\n  gap: 5px;\n  padding: 7px 8px;\n  background: #fafafa;\n  border-radius: 8px;\n}\n.group-breakdown i {\n  color: #a855f7;\n  font-size: 0.72rem;\n}\n.group-breakdown span {\n  color: #71717a;\n  font-size: 0.67rem;\n}\n.group-breakdown strong {\n  font-size: 0.7rem;\n}\n.empty,\n.loading {\n  display: flex;\n  min-height: 200px;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  gap: 7px;\n  color: #71717a;\n}\n.starlink-form {\n  display: grid;\n  gap: 15px;\n}\n.field {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.field label {\n  font-size: 0.76rem;\n  font-weight: 600;\n}\n.money-input {\n  position: relative;\n}\n.money-input span {\n  position: absolute;\n  top: 50%;\n  left: 12px;\n  z-index: 2;\n  transform: translateY(-50%);\n}\n.money-input input {\n  width: 100%;\n  padding-left: 28px;\n}\n.dialog-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 9px;\n}\n@media (max-width: 900px) {\n  .source-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .overview-grid {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .group-list {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 768px) {\n  .home-page {\n    min-height: calc(100vh - 64px);\n    padding: 20px 14px 28px;\n  }\n  .page-header {\n    align-items: stretch;\n    flex-direction: column;\n  }\n  .period-navigation p-datepicker,\n  :host ::ng-deep .period-navigation .p-datepicker {\n    width: 100%;\n    flex: 1;\n  }\n  .total-cash-card {\n    padding: 18px;\n  }\n  .total-cash-card strong {\n    font-size: 1.5rem;\n  }\n  .source-grid {\n    gap: 10px;\n  }\n  .source-grid article {\n    padding: 12px;\n  }\n  .group-row {\n    padding: 13px;\n  }\n  .overview-grid {\n    grid-template-columns: 1fr;\n    gap: 10px;\n  }\n  .group-list {\n    padding: 10px;\n  }\n  .group-breakdown {\n    grid-template-columns: 1fr;\n  }\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(Home, { className: "Home", filePath: "src/app/pages/home/home.ts", lineNumber: 24 }); })();
