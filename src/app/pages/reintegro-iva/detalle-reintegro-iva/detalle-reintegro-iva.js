import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { ButtonDirective } from 'primeng/button';
import { Dialog } from 'primeng/dialog';
import { DatePicker } from 'primeng/datepicker';
import { InputText } from 'primeng/inputtext';
import { MessageService } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { Textarea } from 'primeng/textarea';
import { Toast } from 'primeng/toast';
import { Select } from 'primeng/select';
import { Api } from '../../../services/api';
import { formatMoneyInput, normalizeMoneyInput } from '../../../utils/money-input';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "primeng/table";
const _c0 = () => ({ width: "min(540px, calc(100vw - 32px))" });
const _c1 = () => ({ width: "min(450px, calc(100vw - 32px))" });
const _forTrack0 = ($index, $item) => $item.id;
function DetalleReintegroIva_ng_template_49_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "th");
    i0.ɵɵtext(2, "#");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "th");
    i0.ɵɵtext(4, "Per\u00EDodo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "th", 42);
    i0.ɵɵtext(6, "Observaci\u00F3n ");
    i0.ɵɵelement(7, "p-sort-icon", 43);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "th", 44);
    i0.ɵɵtext(9, "Importe ");
    i0.ɵɵelement(10, "p-sort-icon", 45);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(11, "th");
    i0.ɵɵelementEnd();
} }
function DetalleReintegroIva_ng_template_51_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "td");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "td");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "td", 46);
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "td")(10, "div", 47)(11, "button", 48);
    i0.ɵɵlistener("click", function DetalleReintegroIva_ng_template_51_Template_button_click_11_listener() { const item_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r3 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r3.openEdit(item_r3)); });
    i0.ɵɵelement(12, "i", 49);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "button", 50);
    i0.ɵɵlistener("click", function DetalleReintegroIva_ng_template_51_Template_button_click_13_listener() { const item_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r3 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r3.askDelete(item_r3)); });
    i0.ɵɵelement(14, "i", 51);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const index_r5 = ctx.rowIndex;
    const ctx_r3 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(index_r5 + 1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r3.formatPeriod());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r3.observation || "Sin observaci\u00F3n");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r3.formatCurrency(item_r3.amount));
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("text", true)("rounded", true);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("text", true)("rounded", true);
} }
function DetalleReintegroIva_ng_template_53_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 52)(2, "div", 53);
    i0.ɵɵelement(3, "i", 54);
    i0.ɵɵelementStart(4, "strong");
    i0.ɵɵtext(5, "No hay detalles en este per\u00EDodo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "span");
    i0.ɵɵtext(7, "Agreg\u00E1 un importe para comenzar.");
    i0.ɵɵelementEnd()()()();
} }
function DetalleReintegroIva_ng_template_55_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr", 55)(1, "td", 56);
    i0.ɵɵtext(2, "Total");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "td");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(5, "td");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r3 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r3.formatCurrency(ctx_r3.total()));
} }
function DetalleReintegroIva_For_59_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article", 27)(1, "div", 57)(2, "div", 58);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div")(5, "small");
    i0.ɵɵtext(6, "Per\u00EDodo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "strong");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(9, "div", 59)(10, "div")(11, "small");
    i0.ɵɵtext(12, "Observaci\u00F3n");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "strong");
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(15, "div")(16, "small");
    i0.ɵɵtext(17, "Importe");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "strong", 60);
    i0.ɵɵtext(19);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(20, "div", 61)(21, "button", 62);
    i0.ɵɵlistener("click", function DetalleReintegroIva_For_59_Template_button_click_21_listener() { const item_r7 = i0.ɵɵrestoreView(_r6).$implicit; const ctx_r3 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r3.openEdit(item_r7)); });
    i0.ɵɵelement(22, "i", 49);
    i0.ɵɵtext(23, " Editar");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "button", 63);
    i0.ɵɵlistener("click", function DetalleReintegroIva_For_59_Template_button_click_24_listener() { const item_r7 = i0.ɵɵrestoreView(_r6).$implicit; const ctx_r3 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r3.askDelete(item_r7)); });
    i0.ɵɵelement(25, "i", 51);
    i0.ɵɵtext(26, " Eliminar ");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const item_r7 = ctx.$implicit;
    const ɵ$index_166_r8 = ctx.$index;
    const ctx_r3 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ɵ$index_166_r8 + 1);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r3.formatPeriod());
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(item_r7.observation || "Sin observaci\u00F3n");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r3.formatCurrency(item_r7.amount));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("outlined", true);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("text", true);
} }
function DetalleReintegroIva_ForEmpty_60_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 28);
    i0.ɵɵelement(1, "i", 54);
    i0.ɵɵelementStart(2, "strong");
    i0.ɵɵtext(3, "No hay detalles en este per\u00EDodo");
    i0.ɵɵelementEnd()();
} }
function DetalleReintegroIva_Conditional_74_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    const _r10 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 31)(1, "label");
    i0.ɵɵtext(2, "Grupo para el KPI");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p-select", 66);
    i0.ɵɵtwoWayListener("ngModelChange", function DetalleReintegroIva_Conditional_74_Conditional_7_Template_p_select_ngModelChange_3_listener($event) { i0.ɵɵrestoreView(_r10); const ctx_r3 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r3.form.cash_group_id, $event) || (ctx_r3.form.cash_group_id = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r3 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("options", ctx_r3.groupOptions());
    i0.ɵɵtwoWayProperty("ngModel", ctx_r3.form.cash_group_id);
    i0.ɵɵcontrol();
} }
function DetalleReintegroIva_Conditional_74_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label", 64)(1, "input", 65);
    i0.ɵɵtwoWayListener("ngModelChange", function DetalleReintegroIva_Conditional_74_Template_input_ngModelChange_1_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r3 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r3.form.include_in_home_cash, $event) || (ctx_r3.form.include_in_home_cash = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵcontrolCreate();
    i0.ɵɵelementStart(2, "span")(3, "strong");
    i0.ɵɵtext(4, "Incluir en el efectivo de Inicio");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "small");
    i0.ɵɵtext(6, "Este importe formar\u00E1 parte del total a retirar.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(7, DetalleReintegroIva_Conditional_74_Conditional_7_Template, 4, 2, "div", 31);
} if (rf & 2) {
    const ctx_r3 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtwoWayProperty("ngModel", ctx_r3.form.include_in_home_cash);
    i0.ɵɵcontrol();
    i0.ɵɵadvance(6);
    i0.ɵɵconditional(ctx_r3.form.include_in_home_cash ? 7 : -1);
} }
export class DetalleReintegroIva {
    api = inject(Api);
    route = inject(ActivatedRoute);
    router = inject(Router);
    messages = inject(MessageService);
    beneficiary = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "beneficiary" }] : /* istanbul ignore next */ []));
    details = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "details" }] : /* istanbul ignore next */ []));
    total = signal('0', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []));
    loading = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    saving = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    dialogVisible = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "dialogVisible" }] : /* istanbul ignore next */ []));
    confirmVisible = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "confirmVisible" }] : /* istanbul ignore next */ []));
    editing = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "editing" }] : /* istanbul ignore next */ []));
    toDelete = signal(null, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "toDelete" }] : /* istanbul ignore next */ []));
    groups = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "groups" }] : /* istanbul ignore next */ []));
    beneficiaryId = Number(this.route.snapshot.paramMap.get('beneficiaryId'));
    periodDate = signal(this.initialPeriod(), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "periodDate" }] : /* istanbul ignore next */ []));
    form = {
        amount: '',
        observation: '',
        include_in_home_cash: false,
        cash_group_id: null,
    };
    groupOptions = () => [
        { label: 'Sin grupo', value: null },
        ...this.groups().map((group) => ({ label: group.nombre, value: group.id })),
    ];
    ngOnInit() {
        if (!this.beneficiaryId)
            void this.back();
        else
            void Promise.all([this.load(), this.loadGroups()]);
    }
    async loadGroups() {
        try {
            const response = await firstValueFrom(this.api.getEmployeeGroups());
            this.groups.set(response.groups);
        }
        catch (error) {
            this.error(error);
        }
    }
    async load() {
        this.loading.set(true);
        try {
            const response = await firstValueFrom(this.api.getVatRefundDetails(this.beneficiaryId, this.period()));
            this.beneficiary.set(response.beneficiary);
            this.details.set(response.details);
            this.total.set(response.total);
        }
        catch (error) {
            this.error(error);
        }
        finally {
            this.loading.set(false);
        }
    }
    openCreate() {
        this.editing.set(null);
        this.form = { amount: '', observation: '', include_in_home_cash: false, cash_group_id: null };
        this.dialogVisible.set(true);
    }
    openEdit(item) {
        this.editing.set(item);
        this.form = {
            amount: item.amount,
            observation: item.observation,
            include_in_home_cash: item.include_in_home_cash,
            cash_group_id: item.cash_group?.id ?? null,
        };
        this.dialogVisible.set(true);
    }
    async save() {
        if (Number(this.form.amount) <= 0) {
            this.showError('Ingresá un importe mayor a cero.');
            return;
        }
        const canInclude = this.beneficiary()?.delivery_method === 'EFECTIVO';
        const payload = {
            period: `${this.period()}-01`,
            amount: Number(this.form.amount),
            observation: this.form.observation.trim(),
            include_in_home_cash: canInclude && this.form.include_in_home_cash,
            cash_group_id: canInclude && this.form.include_in_home_cash ? this.form.cash_group_id : null,
        };
        this.saving.set(true);
        try {
            const item = this.editing();
            if (item)
                await firstValueFrom(this.api.updateVatRefundDetail(this.beneficiaryId, item.id, payload));
            else
                await firstValueFrom(this.api.createVatRefundDetail(this.beneficiaryId, payload));
            this.dialogVisible.set(false);
            await this.load();
            this.success(item ? 'Detalle actualizado.' : 'Detalle agregado.');
        }
        catch (error) {
            this.error(error);
        }
        finally {
            this.saving.set(false);
        }
    }
    askDelete(item) {
        this.toDelete.set(item);
        this.confirmVisible.set(true);
    }
    async delete() {
        const item = this.toDelete();
        if (!item)
            return;
        this.saving.set(true);
        try {
            await firstValueFrom(this.api.deleteVatRefundDetail(this.beneficiaryId, item.id));
            this.confirmVisible.set(false);
            this.toDelete.set(null);
            await this.load();
            this.success('Detalle eliminado.');
        }
        catch (error) {
            this.error(error);
        }
        finally {
            this.saving.set(false);
        }
    }
    changePeriodDate(value) {
        if (!value)
            return;
        this.periodDate.set(new Date(value.getFullYear(), value.getMonth(), 1));
        void this.router.navigate([], {
            relativeTo: this.route,
            queryParams: { periodo: this.period() },
            replaceUrl: true,
        });
        void this.load();
    }
    movePeriod(offset) {
        const value = this.periodDate();
        this.changePeriodDate(new Date(value.getFullYear(), value.getMonth() + offset, 1));
    }
    back() {
        return this.router.navigate(['/reintegro-iva'], { queryParams: { periodo: this.period() } });
    }
    formatCurrency(value) {
        return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(Number(value ?? 0));
    }
    formatMoneyInput(value) {
        return formatMoneyInput(value);
    }
    updateAmount(value) {
        const normalized = normalizeMoneyInput(value);
        if (normalized !== null)
            this.form.amount = normalized;
    }
    formatPeriod() {
        const label = new Intl.DateTimeFormat('es-AR', { month: 'long', year: 'numeric' }).format(this.periodDate());
        return label[0].toUpperCase() + label.slice(1);
    }
    period() {
        const value = this.periodDate();
        return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}`;
    }
    initialPeriod() {
        const value = this.route.snapshot.queryParamMap.get('periodo');
        if (value && /^\d{4}-\d{2}$/.test(value)) {
            const [year, month] = value.split('-').map(Number);
            return new Date(year, month - 1, 1);
        }
        const now = new Date();
        return new Date(now.getFullYear(), now.getMonth(), 1);
    }
    error(error) {
        this.showError(error instanceof HttpErrorResponse && error.error?.detail
            ? error.error.detail
            : 'Ocurrió un error inesperado.');
    }
    success(detail) {
        this.messages.add({ severity: 'success', summary: 'Correcto', detail });
    }
    showError(detail) {
        this.messages.add({ severity: 'error', summary: 'Error', detail });
    }
    static ɵfac = function DetalleReintegroIva_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || DetalleReintegroIva)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: DetalleReintegroIva, selectors: [["app-detalle-reintegro-iva"]], features: [i0.ɵɵProvidersFeature([MessageService])], decls: 93, vars: 37, consts: [["header", ""], ["body", ""], ["emptymessage", ""], ["footer", ""], ["position", "bottom-right"], [1, "detail-page"], [1, "detail-header"], [1, "header-left"], ["type", "button", "aria-label", "Volver", 1, "back-button", 3, "click"], [1, "pi", "pi-arrow-left"], [1, "eyebrow"], [1, "period-selector"], ["for", "vat_detail_period"], [1, "period-navigation"], ["type", "button", "aria-label", "Mes anterior", 3, "click"], [1, "pi", "pi-chevron-left"], ["inputId", "vat_detail_period", "view", "month", "dateFormat", "mm/yy", 3, "ngModelChange", "showIcon", "readonlyInput", "ngModel"], ["type", "button", "aria-label", "Mes siguiente", 3, "click"], [1, "pi", "pi-chevron-right"], [1, "summary"], [1, "total"], [1, "table-card"], [1, "table-toolbar"], ["pButton", "", "type", "button", 3, "click"], [1, "pi", "pi-plus"], ["styleClass", "vat-detail-table", 1, "desktop-data-table", 3, "value", "loading", "paginator", "rows"], [1, "mobile-record-list"], ["tabindex", "0", 1, "mobile-record-card"], [1, "mobile-record-empty"], [3, "visibleChange", "visible", "header", "modal", "draggable", "resizable"], [1, "form", 3, "ngSubmit"], [1, "field"], [1, "money-input"], ["pInputText", "", "name", "amount", "type", "text", "inputmode", "decimal", 3, "ngModelChange", "ngModel"], ["pTextarea", "", "name", "observation", "rows", "3", "placeholder", "Opcional", 3, "ngModelChange", "ngModel"], [1, "dialog-actions"], ["pButton", "", "type", "button", "severity", "secondary", 3, "click", "outlined"], ["pButton", "", "type", "submit", 3, "loading"], ["header", "Eliminar detalle", 3, "visibleChange", "visible", "modal", "draggable", "resizable"], [1, "confirm"], [1, "pi", "pi-exclamation-triangle"], ["pButton", "", "type", "button", "severity", "danger", 3, "click", "loading"], ["pSortableColumn", "observation"], ["field", "observation"], ["pSortableColumn", "amount"], ["field", "amount"], [1, "amount"], [1, "actions"], ["pButton", "", "type", "button", "title", "Editar", 3, "click", "text", "rounded"], [1, "pi", "pi-pencil"], ["pButton", "", "type", "button", "severity", "danger", "title", "Eliminar", 3, "click", "text", "rounded"], [1, "pi", "pi-trash"], ["colspan", "5"], [1, "empty"], [1, "pi", "pi-receipt"], [1, "total-row"], ["colspan", "3"], [1, "mobile-record-header"], [1, "mobile-record-avatar"], [1, "mobile-record-grid"], [1, "mobile-record-positive"], [1, "mobile-record-actions"], ["pButton", "", "type", "button", "severity", "secondary", "size", "small", 3, "click", "outlined"], ["pButton", "", "type", "button", "severity", "danger", "size", "small", 3, "click", "text"], [1, "cash-kpi-control"], ["type", "checkbox", "name", "include_in_home_cash", 3, "ngModelChange", "ngModel"], ["name", "cash_group_id", "optionLabel", "label", "optionValue", "value", "appendTo", "body", "placeholder", "Seleccionar grupo", 3, "ngModelChange", "options", "ngModel"]], template: function DetalleReintegroIva_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelement(0, "p-toast", 4);
            i0.ɵɵelementStart(1, "section", 5)(2, "header", 6)(3, "div", 7)(4, "button", 8);
            i0.ɵɵlistener("click", function DetalleReintegroIva_Template_button_click_4_listener() { return ctx.back(); });
            i0.ɵɵelement(5, "i", 9);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "div")(7, "span", 10);
            i0.ɵɵtext(8, "Reintegro IVA");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "h1");
            i0.ɵɵtext(10);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "p");
            i0.ɵɵtext(12, "Detalles que componen el total del per\u00EDodo.");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(13, "div", 11)(14, "label", 12);
            i0.ɵɵtext(15, "Per\u00EDodo");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "div", 13)(17, "button", 14);
            i0.ɵɵlistener("click", function DetalleReintegroIva_Template_button_click_17_listener() { return ctx.movePeriod(-1); });
            i0.ɵɵelement(18, "i", 15);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "p-datepicker", 16);
            i0.ɵɵlistener("ngModelChange", function DetalleReintegroIva_Template_p_datepicker_ngModelChange_19_listener($event) { return ctx.changePeriodDate($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementStart(20, "button", 17);
            i0.ɵɵlistener("click", function DetalleReintegroIva_Template_button_click_20_listener() { return ctx.movePeriod(1); });
            i0.ɵɵelement(21, "i", 18);
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(22, "section", 19)(23, "div")(24, "small");
            i0.ɵɵtext(25, "Per\u00EDodo");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(26, "strong");
            i0.ɵɵtext(27);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(28, "div")(29, "small");
            i0.ɵɵtext(30, "Cantidad de detalles");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(31, "strong");
            i0.ɵɵtext(32);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(33, "div", 20)(34, "small");
            i0.ɵɵtext(35, "Total reintegro");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(36, "strong");
            i0.ɵɵtext(37);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(38, "section", 21)(39, "div", 22)(40, "div")(41, "h2");
            i0.ɵɵtext(42, "Composici\u00F3n del reintegro");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(43, "span");
            i0.ɵɵtext(44);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(45, "button", 23);
            i0.ɵɵlistener("click", function DetalleReintegroIva_Template_button_click_45_listener() { return ctx.openCreate(); });
            i0.ɵɵelement(46, "i", 24);
            i0.ɵɵtext(47, " Agregar importe ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(48, "p-table", 25);
            i0.ɵɵtemplate(49, DetalleReintegroIva_ng_template_49_Template, 12, 0, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor)(51, DetalleReintegroIva_ng_template_51_Template, 15, 8, "ng-template", null, 1, i0.ɵɵtemplateRefExtractor)(53, DetalleReintegroIva_ng_template_53_Template, 8, 0, "ng-template", null, 2, i0.ɵɵtemplateRefExtractor)(55, DetalleReintegroIva_ng_template_55_Template, 6, 1, "ng-template", null, 3, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(57, "div", 26);
            i0.ɵɵrepeaterCreate(58, DetalleReintegroIva_For_59_Template, 27, 6, "article", 27, _forTrack0, false, DetalleReintegroIva_ForEmpty_60_Template, 4, 0, "div", 28);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(61, "p-dialog", 29);
            i0.ɵɵlistener("visibleChange", function DetalleReintegroIva_Template_p_dialog_visibleChange_61_listener($event) { return ctx.dialogVisible.set($event); });
            i0.ɵɵelementStart(62, "form", 30);
            i0.ɵɵlistener("ngSubmit", function DetalleReintegroIva_Template_form_ngSubmit_62_listener() { return ctx.save(); });
            i0.ɵɵelementStart(63, "div", 31)(64, "label");
            i0.ɵɵtext(65, "Importe *");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(66, "div", 32)(67, "span");
            i0.ɵɵtext(68, "$");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(69, "input", 33);
            i0.ɵɵlistener("ngModelChange", function DetalleReintegroIva_Template_input_ngModelChange_69_listener($event) { return ctx.updateAmount($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(70, "div", 31)(71, "label");
            i0.ɵɵtext(72, "Observaci\u00F3n");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(73, "textarea", 34);
            i0.ɵɵtwoWayListener("ngModelChange", function DetalleReintegroIva_Template_textarea_ngModelChange_73_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.form.observation, $event) || (ctx.form.observation = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵcontrolCreate();
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(74, DetalleReintegroIva_Conditional_74_Template, 8, 2);
            i0.ɵɵelementStart(75, "div", 35)(76, "button", 36);
            i0.ɵɵlistener("click", function DetalleReintegroIva_Template_button_click_76_listener() { return ctx.dialogVisible.set(false); });
            i0.ɵɵtext(77, " Cancelar");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(78, "button", 37);
            i0.ɵɵtext(79, "Guardar");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(80, "p-dialog", 38);
            i0.ɵɵlistener("visibleChange", function DetalleReintegroIva_Template_p_dialog_visibleChange_80_listener($event) { return ctx.confirmVisible.set($event); });
            i0.ɵɵelementStart(81, "div", 39);
            i0.ɵɵelement(82, "i", 40);
            i0.ɵɵelementStart(83, "div")(84, "strong");
            i0.ɵɵtext(85, "\u00BFEliminar este importe?");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(86, "p");
            i0.ɵɵtext(87);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(88, "div", 35)(89, "button", 36);
            i0.ɵɵlistener("click", function DetalleReintegroIva_Template_button_click_89_listener() { return ctx.confirmVisible.set(false); });
            i0.ɵɵtext(90, " Cancelar");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(91, "button", 41);
            i0.ɵɵlistener("click", function DetalleReintegroIva_Template_button_click_91_listener() { return ctx.delete(); });
            i0.ɵɵtext(92, " Eliminar ");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(10);
            i0.ɵɵtextInterpolate2("", ctx.beneficiary()?.apellido, ", ", ctx.beneficiary()?.nombre);
            i0.ɵɵadvance(9);
            i0.ɵɵproperty("showIcon", true)("readonlyInput", true)("ngModel", ctx.periodDate());
            i0.ɵɵcontrol();
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate(ctx.formatPeriod());
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.details().length);
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.formatCurrency(ctx.total()));
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate1("", ctx.details().length, " detalles");
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("value", ctx.details())("loading", ctx.loading())("paginator", ctx.details().length > 10)("rows", 10);
            i0.ɵɵadvance(10);
            i0.ɵɵrepeater(ctx.details());
            i0.ɵɵadvance(3);
            i0.ɵɵstyleMap(i0.ɵɵpureFunction0(35, _c0));
            i0.ɵɵproperty("visible", ctx.dialogVisible())("header", ctx.editing() ? "Editar importe" : "Agregar importe")("modal", true)("draggable", false)("resizable", false);
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("ngModel", ctx.formatMoneyInput(ctx.form.amount));
            i0.ɵɵcontrol();
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.form.observation);
            i0.ɵɵcontrol();
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.beneficiary()?.delivery_method === "EFECTIVO" ? 74 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("outlined", true);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("loading", ctx.saving());
            i0.ɵɵadvance(2);
            i0.ɵɵstyleMap(i0.ɵɵpureFunction0(36, _c1));
            i0.ɵɵproperty("visible", ctx.confirmVisible())("modal", true)("draggable", false)("resizable", false);
            i0.ɵɵadvance(7);
            i0.ɵɵtextInterpolate1("", ctx.formatCurrency(ctx.toDelete()?.amount), " dejar\u00E1 de formar parte del total mensual.");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("outlined", true);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("loading", ctx.saving());
        } }, dependencies: [FormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.CheckboxControlValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.NgModel, i1.NgForm, ButtonDirective,
            DatePicker,
            Dialog,
            InputText,
            Select,
            TableModule, i2.Table, i2.SortableColumn, i2.SortIcon, Textarea,
            Toast], styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n.detail-page[_ngcontent-%COMP%] {\n  min-height: calc(100vh - 72px);\n  padding: 32px 32px 48px 96px;\n  background: #f8fafc;\n  color: #18181b;\n}\n.detail-header[_ngcontent-%COMP%], \n.summary[_ngcontent-%COMP%], \n.table-card[_ngcontent-%COMP%] {\n  max-width: 1500px;\n  margin-left: auto;\n  margin-right: auto;\n}\n.detail-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n  margin-bottom: 24px;\n}\n.header-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.header-left[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 3px 0 4px;\n  font-size: 1.8rem;\n  letter-spacing: -0.035em;\n}\n.header-left[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #71717a;\n  font-size: 0.8rem;\n}\n.eyebrow[_ngcontent-%COMP%] {\n  display: block;\n  color: #9810d5;\n  font-size: 0.75rem;\n  font-weight: 700;\n  text-transform: uppercase;\n}\n.back-button[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 42px;\n  height: 42px;\n  flex: 0 0 42px;\n  padding: 0;\n  color: #52525b;\n  background: #fff;\n  border: 1px solid #e4e4e7;\n  border-radius: 10px;\n  cursor: pointer;\n}\n.back-button[_ngcontent-%COMP%]:hover {\n  color: #9810d5;\n  background: #faf5ff;\n}\n.period-selector[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.period-selector[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  color: #52525b;\n  font-size: 0.72rem;\n  font-weight: 600;\n}\n.period-navigation[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.period-navigation[_ngcontent-%COMP%]   p-datepicker[_ngcontent-%COMP%] {\n  display: inline-flex;\n  width: 180px;\n  margin: 0 4px;\n}\n.period-navigation[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 38px;\n  height: 38px;\n  color: #7e22ce;\n  background: #fff;\n  border: 1px solid #d8b4fe;\n  border-radius: 9px;\n}\n.period-navigation[_ngcontent-%COMP%]    > button[_ngcontent-%COMP%]:hover {\n  background: #faf5ff;\n  border-color: #a855f7;\n}\n[_nghost-%COMP%]     .period-selector .p-datepicker {\n  width: 180px;\n}\n[_nghost-%COMP%]     .period-selector .p-datepicker-input {\n  width: 1%;\n  min-width: 0;\n  flex: 1 1 auto;\n}\n.summary[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 14px;\n  margin-bottom: 20px;\n}\n.summary[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  padding: 18px;\n  background: #fff;\n  border: 1px solid #e4e4e7;\n  border-radius: 14px;\n}\n.summary[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  color: #71717a;\n  margin-bottom: 5px;\n}\n.summary[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 1.05rem;\n}\n.summary[_ngcontent-%COMP%]   .total[_ngcontent-%COMP%] {\n  border-color: #bbf7d0;\n  background: #f0fdf4;\n}\n.summary[_ngcontent-%COMP%]   .total[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #15803d;\n  font-size: 1.2rem;\n}\n.table-card[_ngcontent-%COMP%] {\n  overflow: hidden;\n  background: #fff;\n  border: 1px solid #e4e4e7;\n  border-radius: 14px;\n}\n.table-toolbar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 20px;\n  border-bottom: 1px solid #e4e4e7;\n}\n.table-toolbar[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 4px;\n  font-size: 1rem;\n}\n.table-toolbar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #71717a;\n  font-size: 0.76rem;\n}\n.amount[_ngcontent-%COMP%] {\n  color: #15803d;\n  font-weight: 700;\n}\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 2px;\n}\n.empty[_ngcontent-%COMP%] {\n  display: flex;\n  min-height: 240px;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  gap: 7px;\n  color: #71717a;\n}\n.total-row[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.total-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:nth-child(2) {\n  color: #15803d;\n}\n.form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.cash-kpi-control[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  padding: 13px;\n  background: #faf5ff;\n  border: 1px solid #ead5f5;\n  border-radius: 10px;\n  cursor: pointer;\n}\n.cash-kpi-control[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  accent-color: #9810d5;\n}\n.cash-kpi-control[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.cash-kpi-control[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #71717a;\n  font-size: 0.72rem;\n}\n.field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.field[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.money-input[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n}\n.money-input[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 50%;\n  left: 12px;\n  z-index: 2;\n  color: #71717a;\n  transform: translateY(-50%);\n}\n.money-input[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding-left: 28px;\n}\n.dialog-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  margin-top: 20px;\n}\n.confirm[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n}\n.confirm[_ngcontent-%COMP%]    > i[_ngcontent-%COMP%] {\n  color: #dc2626;\n  font-size: 1.3rem;\n}\n.confirm[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #71717a;\n  font-size: 0.82rem;\n}\n@media (max-width: 768px) {\n  .detail-page[_ngcontent-%COMP%] {\n    min-height: calc(100vh - 64px);\n    padding: 22px 16px 36px 80px;\n  }\n  .detail-header[_ngcontent-%COMP%], \n   .table-toolbar[_ngcontent-%COMP%] {\n    align-items: stretch;\n    flex-direction: column;\n  }\n  .header-left[_ngcontent-%COMP%] {\n    align-items: flex-start;\n  }\n  .summary[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(DetalleReintegroIva, [{
        type: Component,
        args: [{ selector: 'app-detalle-reintegro-iva', imports: [
                    FormsModule,
                    ButtonDirective,
                    DatePicker,
                    Dialog,
                    InputText,
                    Select,
                    TableModule,
                    Textarea,
                    Toast,
                ], providers: [MessageService], template: "<p-toast position=\"bottom-right\" />\n<section class=\"detail-page\">\n  <header class=\"detail-header\">\n    <div class=\"header-left\">\n      <button type=\"button\" class=\"back-button\" aria-label=\"Volver\" (click)=\"back()\">\n        <i class=\"pi pi-arrow-left\"></i>\n      </button>\n      <div>\n        <span class=\"eyebrow\">Reintegro IVA</span>\n        <h1>{{ beneficiary()?.apellido }}, {{ beneficiary()?.nombre }}</h1>\n        <p>Detalles que componen el total del per\u00EDodo.</p>\n      </div>\n    </div>\n    <div class=\"period-selector\">\n      <label for=\"vat_detail_period\">Per\u00EDodo</label>\n      <div class=\"period-navigation\">\n        <button type=\"button\" aria-label=\"Mes anterior\" (click)=\"movePeriod(-1)\">\n          <i class=\"pi pi-chevron-left\"></i></button\n        ><p-datepicker\n          inputId=\"vat_detail_period\"\n          view=\"month\"\n          dateFormat=\"mm/yy\"\n          [showIcon]=\"true\"\n          [readonlyInput]=\"true\"\n          [ngModel]=\"periodDate()\"\n          (ngModelChange)=\"changePeriodDate($event)\"\n        /><button type=\"button\" aria-label=\"Mes siguiente\" (click)=\"movePeriod(1)\">\n          <i class=\"pi pi-chevron-right\"></i>\n        </button>\n      </div>\n    </div>\n  </header>\n  <section class=\"summary\">\n    <div>\n      <small>Per\u00EDodo</small><strong>{{ formatPeriod() }}</strong>\n    </div>\n    <div>\n      <small>Cantidad de detalles</small><strong>{{ details().length }}</strong>\n    </div>\n    <div class=\"total\">\n      <small>Total reintegro</small><strong>{{ formatCurrency(total()) }}</strong>\n    </div>\n  </section>\n  <section class=\"table-card\">\n    <div class=\"table-toolbar\">\n      <div>\n        <h2>Composici\u00F3n del reintegro</h2>\n        <span>{{ details().length }} detalles</span>\n      </div>\n      <button pButton type=\"button\" (click)=\"openCreate()\">\n        <i class=\"pi pi-plus\"></i> Agregar importe\n      </button>\n    </div>\n    <p-table\n      class=\"desktop-data-table\"\n      [value]=\"details()\"\n      [loading]=\"loading()\"\n      [paginator]=\"details().length > 10\"\n      [rows]=\"10\"\n      styleClass=\"vat-detail-table\"\n      ><ng-template #header\n        ><tr>\n          <th>#</th>\n          <th>Per\u00EDodo</th>\n          <th pSortableColumn=\"observation\">Observaci\u00F3n <p-sort-icon field=\"observation\" /></th>\n          <th pSortableColumn=\"amount\">Importe <p-sort-icon field=\"amount\" /></th>\n          <th></th></tr></ng-template\n      ><ng-template #body let-item let-index=\"rowIndex\"\n        ><tr>\n          <td>{{ index + 1 }}</td>\n          <td>{{ formatPeriod() }}</td>\n          <td>{{ item.observation || 'Sin observaci\u00F3n' }}</td>\n          <td class=\"amount\">{{ formatCurrency(item.amount) }}</td>\n          <td>\n            <div class=\"actions\">\n              <button\n                pButton\n                type=\"button\"\n                [text]=\"true\"\n                [rounded]=\"true\"\n                title=\"Editar\"\n                (click)=\"openEdit(item)\"\n              >\n                <i class=\"pi pi-pencil\"></i></button\n              ><button\n                pButton\n                type=\"button\"\n                [text]=\"true\"\n                [rounded]=\"true\"\n                severity=\"danger\"\n                title=\"Eliminar\"\n                (click)=\"askDelete(item)\"\n              >\n                <i class=\"pi pi-trash\"></i>\n              </button>\n            </div>\n          </td></tr></ng-template\n      ><ng-template #emptymessage\n        ><tr>\n          <td colspan=\"5\">\n            <div class=\"empty\">\n              <i class=\"pi pi-receipt\"></i><strong>No hay detalles en este per\u00EDodo</strong\n              ><span>Agreg\u00E1 un importe para comenzar.</span>\n            </div>\n          </td>\n        </tr></ng-template\n      ><ng-template #footer\n        ><tr class=\"total-row\">\n          <td colspan=\"3\">Total</td>\n          <td>{{ formatCurrency(total()) }}</td>\n          <td></td></tr></ng-template\n    ></p-table>\n    <div class=\"mobile-record-list\">\n      @for (item of details(); track item.id; let index = $index) {\n        <article class=\"mobile-record-card\" tabindex=\"0\">\n          <div class=\"mobile-record-header\">\n            <div class=\"mobile-record-avatar\">{{ index + 1 }}</div>\n            <div>\n              <small>Per\u00EDodo</small><strong>{{ formatPeriod() }}</strong>\n            </div>\n          </div>\n          <div class=\"mobile-record-grid\">\n            <div>\n              <small>Observaci\u00F3n</small><strong>{{ item.observation || 'Sin observaci\u00F3n' }}</strong>\n            </div>\n            <div>\n              <small>Importe</small\n              ><strong class=\"mobile-record-positive\">{{ formatCurrency(item.amount) }}</strong>\n            </div>\n          </div>\n          <div class=\"mobile-record-actions\">\n            <button\n              pButton\n              type=\"button\"\n              severity=\"secondary\"\n              [outlined]=\"true\"\n              size=\"small\"\n              (click)=\"openEdit(item)\"\n            >\n              <i class=\"pi pi-pencil\"></i> Editar</button\n            ><button\n              pButton\n              type=\"button\"\n              severity=\"danger\"\n              [text]=\"true\"\n              size=\"small\"\n              (click)=\"askDelete(item)\"\n            >\n              <i class=\"pi pi-trash\"></i> Eliminar\n            </button>\n          </div>\n        </article>\n      } @empty {\n        <div class=\"mobile-record-empty\">\n          <i class=\"pi pi-receipt\"></i><strong>No hay detalles en este per\u00EDodo</strong>\n        </div>\n      }\n    </div>\n  </section>\n</section>\n<p-dialog\n  [visible]=\"dialogVisible()\"\n  (visibleChange)=\"dialogVisible.set($event)\"\n  [header]=\"editing() ? 'Editar importe' : 'Agregar importe'\"\n  [modal]=\"true\"\n  [draggable]=\"false\"\n  [resizable]=\"false\"\n  [style]=\"{ width: 'min(540px, calc(100vw - 32px))' }\"\n  ><form class=\"form\" (ngSubmit)=\"save()\">\n    <div class=\"field\">\n      <label>Importe *</label>\n      <div class=\"money-input\">\n        <span>$</span\n        ><input\n          pInputText\n          name=\"amount\"\n          type=\"text\"\n          inputmode=\"decimal\"\n          [ngModel]=\"formatMoneyInput(form.amount)\"\n          (ngModelChange)=\"updateAmount($event)\"\n        />\n      </div>\n    </div>\n    <div class=\"field\">\n      <label>Observaci\u00F3n</label\n      ><textarea\n        pTextarea\n        name=\"observation\"\n        [(ngModel)]=\"form.observation\"\n        rows=\"3\"\n        placeholder=\"Opcional\"\n      ></textarea>\n    </div>\n    @if (beneficiary()?.delivery_method === 'EFECTIVO') {\n      <label class=\"cash-kpi-control\"\n        ><input\n          type=\"checkbox\"\n          [(ngModel)]=\"form.include_in_home_cash\"\n          name=\"include_in_home_cash\"\n        /><span\n          ><strong>Incluir en el efectivo de Inicio</strong\n          ><small>Este importe formar\u00E1 parte del total a retirar.</small></span\n        ></label\n      >\n      @if (form.include_in_home_cash) {\n        <div class=\"field\">\n          <label>Grupo para el KPI</label\n          ><p-select\n            name=\"cash_group_id\"\n            [options]=\"groupOptions()\"\n            optionLabel=\"label\"\n            optionValue=\"value\"\n            [(ngModel)]=\"form.cash_group_id\"\n            appendTo=\"body\"\n            placeholder=\"Seleccionar grupo\"\n          />\n        </div>\n      }\n    }\n    <div class=\"dialog-actions\">\n      <button\n        pButton\n        type=\"button\"\n        severity=\"secondary\"\n        [outlined]=\"true\"\n        (click)=\"dialogVisible.set(false)\"\n      >\n        Cancelar</button\n      ><button pButton type=\"submit\" [loading]=\"saving()\">Guardar</button>\n    </div>\n  </form></p-dialog\n>\n<p-dialog\n  [visible]=\"confirmVisible()\"\n  (visibleChange)=\"confirmVisible.set($event)\"\n  header=\"Eliminar detalle\"\n  [modal]=\"true\"\n  [draggable]=\"false\"\n  [resizable]=\"false\"\n  [style]=\"{ width: 'min(450px, calc(100vw - 32px))' }\"\n  ><div class=\"confirm\">\n    <i class=\"pi pi-exclamation-triangle\"></i>\n    <div>\n      <strong>\u00BFEliminar este importe?</strong>\n      <p>{{ formatCurrency(toDelete()?.amount) }} dejar\u00E1 de formar parte del total mensual.</p>\n    </div>\n  </div>\n  <div class=\"dialog-actions\">\n    <button\n      pButton\n      type=\"button\"\n      severity=\"secondary\"\n      [outlined]=\"true\"\n      (click)=\"confirmVisible.set(false)\"\n    >\n      Cancelar</button\n    ><button pButton type=\"button\" severity=\"danger\" [loading]=\"saving()\" (click)=\"delete()\">\n      Eliminar\n    </button>\n  </div></p-dialog\n>\n", styles: [":host {\n  display: block;\n}\n.detail-page {\n  min-height: calc(100vh - 72px);\n  padding: 32px 32px 48px 96px;\n  background: #f8fafc;\n  color: #18181b;\n}\n.detail-header,\n.summary,\n.table-card {\n  max-width: 1500px;\n  margin-left: auto;\n  margin-right: auto;\n}\n.detail-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n  margin-bottom: 24px;\n}\n.header-left {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.header-left h1 {\n  margin: 3px 0 4px;\n  font-size: 1.8rem;\n  letter-spacing: -0.035em;\n}\n.header-left p {\n  margin: 0;\n  color: #71717a;\n  font-size: 0.8rem;\n}\n.eyebrow {\n  display: block;\n  color: #9810d5;\n  font-size: 0.75rem;\n  font-weight: 700;\n  text-transform: uppercase;\n}\n.back-button {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 42px;\n  height: 42px;\n  flex: 0 0 42px;\n  padding: 0;\n  color: #52525b;\n  background: #fff;\n  border: 1px solid #e4e4e7;\n  border-radius: 10px;\n  cursor: pointer;\n}\n.back-button:hover {\n  color: #9810d5;\n  background: #faf5ff;\n}\n.period-selector {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.period-selector label {\n  color: #52525b;\n  font-size: 0.72rem;\n  font-weight: 600;\n}\n.period-navigation {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.period-navigation p-datepicker {\n  display: inline-flex;\n  width: 180px;\n  margin: 0 4px;\n}\n.period-navigation > button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 38px;\n  height: 38px;\n  color: #7e22ce;\n  background: #fff;\n  border: 1px solid #d8b4fe;\n  border-radius: 9px;\n}\n.period-navigation > button:hover {\n  background: #faf5ff;\n  border-color: #a855f7;\n}\n:host ::ng-deep .period-selector .p-datepicker {\n  width: 180px;\n}\n:host ::ng-deep .period-selector .p-datepicker-input {\n  width: 1%;\n  min-width: 0;\n  flex: 1 1 auto;\n}\n.summary {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 14px;\n  margin-bottom: 20px;\n}\n.summary > div {\n  padding: 18px;\n  background: #fff;\n  border: 1px solid #e4e4e7;\n  border-radius: 14px;\n}\n.summary small {\n  display: block;\n  color: #71717a;\n  margin-bottom: 5px;\n}\n.summary strong {\n  font-size: 1.05rem;\n}\n.summary .total {\n  border-color: #bbf7d0;\n  background: #f0fdf4;\n}\n.summary .total strong {\n  color: #15803d;\n  font-size: 1.2rem;\n}\n.table-card {\n  overflow: hidden;\n  background: #fff;\n  border: 1px solid #e4e4e7;\n  border-radius: 14px;\n}\n.table-toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 20px;\n  border-bottom: 1px solid #e4e4e7;\n}\n.table-toolbar h2 {\n  margin: 0 0 4px;\n  font-size: 1rem;\n}\n.table-toolbar span {\n  color: #71717a;\n  font-size: 0.76rem;\n}\n.amount {\n  color: #15803d;\n  font-weight: 700;\n}\n.actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 2px;\n}\n.empty {\n  display: flex;\n  min-height: 240px;\n  align-items: center;\n  justify-content: center;\n  flex-direction: column;\n  gap: 7px;\n  color: #71717a;\n}\n.total-row {\n  font-weight: 700;\n}\n.total-row td:nth-child(2) {\n  color: #15803d;\n}\n.form {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.cash-kpi-control {\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  padding: 13px;\n  background: #faf5ff;\n  border: 1px solid #ead5f5;\n  border-radius: 10px;\n  cursor: pointer;\n}\n.cash-kpi-control input {\n  width: 18px;\n  height: 18px;\n  accent-color: #9810d5;\n}\n.cash-kpi-control span {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.cash-kpi-control small {\n  color: #71717a;\n  font-size: 0.72rem;\n}\n.field {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.field label {\n  font-size: 0.78rem;\n  font-weight: 600;\n}\n.field textarea {\n  width: 100%;\n}\n.money-input {\n  position: relative;\n  width: 100%;\n}\n.money-input span {\n  position: absolute;\n  top: 50%;\n  left: 12px;\n  z-index: 2;\n  color: #71717a;\n  transform: translateY(-50%);\n}\n.money-input input {\n  width: 100%;\n  padding-left: 28px;\n}\n.dialog-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  margin-top: 20px;\n}\n.confirm {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n}\n.confirm > i {\n  color: #dc2626;\n  font-size: 1.3rem;\n}\n.confirm p {\n  color: #71717a;\n  font-size: 0.82rem;\n}\n@media (max-width: 768px) {\n  .detail-page {\n    min-height: calc(100vh - 64px);\n    padding: 22px 16px 36px 80px;\n  }\n  .detail-header,\n  .table-toolbar {\n    align-items: stretch;\n    flex-direction: column;\n  }\n  .header-left {\n    align-items: flex-start;\n  }\n  .summary {\n    grid-template-columns: 1fr;\n  }\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(DetalleReintegroIva, { className: "DetalleReintegroIva", filePath: "src/app/pages/reintegro-iva/detalle-reintegro-iva/detalle-reintegro-iva.ts", lineNumber: 42 }); })();
