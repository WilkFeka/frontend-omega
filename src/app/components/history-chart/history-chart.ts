import { Component, computed, input, output, signal } from '@angular/core';

export interface HistoryPoint {
  periodo: string; // YYYY-MM
  valor: number;
}

interface Bar {
  point: HistoryPoint;
  index: number;
  x: number;
  slotX: number;
  y: number;
  height: number;
  path: string;
  label: string;
  showLabel: boolean;
}

const WIDTH = 640;
const HEIGHT = 232;
const PAD = { top: 14, right: 8, bottom: 28, left: 62 };
const MONTHS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

/**
 * Gráfico de columnas de un rubro (CU-003-001..004). Una sola serie: sin
 * leyenda; el valor exacto vive en el tooltip y en la vista de tabla.
 * Seleccionar una columna emite el período (CU-003-007).
 */
@Component({
  selector: 'app-history-chart',
  templateUrl: './history-chart.html',
  styleUrl: './history-chart.scss',
})
export class HistoryChart {
  readonly points = input.required<HistoryPoint[]>();
  readonly moneda = input('ARS');
  readonly rubro = input('');
  readonly highlight = input<string | null>(null);
  readonly selectPeriod = output<string>();

  readonly width = WIDTH;
  readonly height = HEIGHT;
  readonly pad = PAD;
  readonly hovered = signal<Bar | null>(null);

  private readonly plotWidth = WIDTH - PAD.left - PAD.right;
  private readonly plotHeight = HEIGHT - PAD.top - PAD.bottom;
  readonly baseline = HEIGHT - PAD.bottom;

  readonly scaleMax = computed(() => niceMax(Math.max(0, ...this.points().map((p) => p.valor))));

  readonly ticks = computed(() => {
    const max = this.scaleMax();
    return [0, 0.25, 0.5, 0.75, 1].map((ratio) => ({
      y: this.baseline - ratio * this.plotHeight,
      label: this.compact(max * ratio),
    }));
  });

  readonly bars = computed<Bar[]>(() => {
    const points = this.points();
    const slot = this.plotWidth / Math.max(points.length, 1);
    const barWidth = Math.min(24, Math.max(6, slot * 0.56));
    const every = Math.max(1, Math.ceil(points.length / 12));
    const max = this.scaleMax();

    return points.map((point, index) => {
      // Un importe chico pero distinto de cero sigue siendo visible (2px).
      const height = max > 0 && point.valor > 0 ? Math.max(2, (point.valor / max) * this.plotHeight) : 0;
      const x = PAD.left + slot * index + (slot - barWidth) / 2;
      const y = this.baseline - height;

      return {
        point,
        index,
        x,
        slotX: PAD.left + slot * index,
        y,
        height,
        path: columnPath(x, y, barWidth, height),
        label: this.periodLabel(point.periodo),
        showLabel: index % every === 0 || index === points.length - 1,
      };
    });
  });

  readonly slotWidth = computed(() => this.plotWidth / Math.max(this.points().length, 1));

  readonly tooltipStyle = computed(() => {
    const bar = this.hovered();

    if (!bar) {
      return null;
    }

    const center = bar.slotX + this.slotWidth() / 2;
    return {
      left: `${(center / WIDTH) * 100}%`,
      top: `${(Math.max(bar.y, PAD.top + 30) / HEIGHT) * 100}%`,
      transform: center > WIDTH * 0.75 ? 'translate(-100%, -110%)' : center < WIDTH * 0.25 ? 'translate(0, -110%)' : 'translate(-50%, -110%)',
    };
  });

  formatAmount(value: number): string {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: this.moneda(),
      maximumFractionDigits: 2,
    }).format(value);
  }

  periodLabel(periodo: string): string {
    const [year, month] = periodo.split('-').map(Number);
    return `${MONTHS[month - 1]} ${String(year).slice(2)}`;
  }

  ariaLabel(bar: Bar): string {
    return `${this.rubro()} ${bar.label}: ${this.formatAmount(bar.point.valor)}. Ver movimientos.`;
  }

  private compact(value: number): string {
    const symbol = this.moneda() === 'USD' ? 'US$' : '$';
    return `${symbol} ${new Intl.NumberFormat('es-AR', { notation: 'compact', maximumFractionDigits: 1 }).format(value)}`;
  }
}

/** Columna con el extremo de datos redondeado (4px) y la base recta. */
function columnPath(x: number, y: number, width: number, height: number): string {
  if (height <= 0) {
    return '';
  }

  const r = Math.min(4, width / 2, height);
  const bottom = y + height;
  return `M${x},${bottom} V${y + r} Q${x},${y} ${x + r},${y} H${x + width - r} Q${x + width},${y} ${x + width},${y + r} V${bottom} Z`;
}

function niceMax(value: number): number {
  if (value <= 0) {
    return 1;
  }

  const magnitude = 10 ** Math.floor(Math.log10(value));
  const normalized = value / magnitude;
  const step = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((candidate) => normalized <= candidate) ?? 10;
  return step * magnitude;
}
