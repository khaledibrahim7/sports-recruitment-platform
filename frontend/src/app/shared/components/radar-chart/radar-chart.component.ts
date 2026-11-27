import { ChangeDetectionStrategy, Component, Input, OnChanges, SimpleChanges, inject } from '@angular/core';
import { I18nService } from '../../../core/i18n/i18n.service';

interface VertexCoord {
  x: number;
  y: number;
}

interface RadarAxisSpec {
  ar: string;
  en: string;
  x: number;
  y: number;
  value: number;
}

@Component({
  selector: 'app-radar-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="radar-chart-container text-center">
      <svg
        viewBox="0 0 300 300"
        class="radar-svg"
        role="img"
        [attr.aria-label]="i18n.isRtl() ? 'مخطط راداري للمؤشرات الفنية والبدنية' : 'Technical and physical metrics radar chart'"
      >
        @for (points of hexagonPolygons; track $index) {
          <polygon [attr.points]="points" class="grid-polygon" />
        }

        @for (pt of outerPoints; track $index) {
          <line x1="150" y1="150" [attr.x2]="pt.x" [attr.y2]="pt.y" class="grid-axis" />
        }

        <polygon [attr.points]="dataPoints" class="data-polygon" />

        @for (pt of vertexPoints; track $index) {
          <circle [attr.cx]="pt.x" [attr.cy]="pt.y" r="4" class="data-point-circle" />
        }

        @for (axis of axesInfo; track $index) {
          <g>
            <text [attr.x]="axis.x" [attr.y]="axis.y" class="radar-label" text-anchor="middle">
              {{ i18n.isRtl() ? axis.ar : axis.en }} ({{ axis.value }})
            </text>
          </g>
        }
      </svg>
    </div>
  `,
  styles: [`
    .radar-chart-container {
      width: 100%;
      max-width: 300px;
      margin: 0 auto;
    }
    .radar-svg {
      width: 100%;
      height: auto;
      overflow: visible;
    }
    .grid-polygon {
      fill: none;
      stroke: rgba(255, 255, 255, 0.1);
      stroke-width: 1;
    }
    .grid-axis {
      stroke: rgba(255, 255, 255, 0.08);
      stroke-width: 1;
      stroke-dasharray: 2, 2;
    }
    .data-polygon {
      fill: rgba(16, 185, 129, 0.25);
      stroke: #10b981;
      stroke-width: 2.5;
      filter: drop-shadow(0 0 6px rgba(16, 185, 129, 0.5));
    }
    .data-point-circle {
      fill: #fbbf24;
      stroke: #ffffff;
      stroke-width: 1.5;
    }
    .radar-label {
      fill: var(--text-main, #f3f4f6);
      font-size: 11px;
      font-weight: 700;
      font-family: 'Cairo', sans-serif;
    }
  `]
})
export class RadarChartComponent implements OnChanges {
  @Input() pace = 75;
  @Input() shooting = 70;
  @Input() passing = 70;
  @Input() dribbling = 75;
  @Input() defending = 65;
  @Input() physicality = 70;

  public readonly i18n = inject(I18nService);
  public dataPoints = '';
  public outerPoints: VertexCoord[] = [];
  public vertexPoints: VertexCoord[] = [];
  public axesInfo: RadarAxisSpec[] = [];

  private readonly CENTER_X = 150;
  private readonly CENTER_Y = 150;
  private readonly RADIUS = 105;

  private readonly AXIS_NAMES = [
    { ar: 'السرعة', en: 'Pace' },
    { ar: 'التسديد', en: 'Shooting' },
    { ar: 'التمرير', en: 'Passing' },
    { ar: 'المراوغة', en: 'Dribbling' },
    { ar: 'الدفاع', en: 'Defending' },
    { ar: 'القوة', en: 'Physicality' }
  ];

  public readonly hexagonPolygons: string[] = [0.2, 0.4, 0.6, 0.8, 1.0].map((scale) =>
    this.getHexagonPoints(scale)
  );

  constructor() {
    this.calculateRadar();
  }

  ngOnChanges(_changes: SimpleChanges): void {
    this.calculateRadar();
  }

  private calculateRadar(): void {
    const values = [
      Math.min(100, Math.max(10, this.pace || 75)),
      Math.min(100, Math.max(10, this.shooting || 70)),
      Math.min(100, Math.max(10, this.passing || 70)),
      Math.min(100, Math.max(10, this.dribbling || 75)),
      Math.min(100, Math.max(10, this.defending || 65)),
      Math.min(100, Math.max(10, this.physicality || 70))
    ];

    this.outerPoints = [];
    this.vertexPoints = [];
    this.axesInfo = [];
    const pointsArr: string[] = [];

    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i - Math.PI / 2;
      const outerX = this.CENTER_X + this.RADIUS * Math.cos(angle);
      const outerY = this.CENTER_Y + this.RADIUS * Math.sin(angle);
      this.outerPoints.push({ x: outerX, y: outerY });

      const valNorm = values[i] / 100;
      const dataX = this.CENTER_X + this.RADIUS * valNorm * Math.cos(angle);
      const dataY = this.CENTER_Y + this.RADIUS * valNorm * Math.sin(angle);
      this.vertexPoints.push({ x: dataX, y: dataY });
      pointsArr.push(`${dataX},${dataY}`);

      const labelRadius = this.RADIUS + 22;
      const labelX = this.CENTER_X + labelRadius * Math.cos(angle);
      const labelY = this.CENTER_Y + labelRadius * Math.sin(angle) + 4;
      this.axesInfo.push({
        x: labelX,
        y: labelY,
        ar: this.AXIS_NAMES[i].ar,
        en: this.AXIS_NAMES[i].en,
        value: values[i]
      });
    }

    this.dataPoints = pointsArr.join(' ');
  }

  public getHexagonPoints(scale: number): string {
    const points: string[] = [];
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i - Math.PI / 2;
      const x = this.CENTER_X + this.RADIUS * scale * Math.cos(angle);
      const y = this.CENTER_Y + this.RADIUS * scale * Math.sin(angle);
      points.push(`${x},${y}`);
    }
    return points.join(' ');
  }
}
