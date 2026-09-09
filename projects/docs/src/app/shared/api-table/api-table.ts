import { Component, ChangeDetectionStrategy, input, ViewEncapsulation } from '@angular/core';

export interface ApiProperty {
  name: string;
  type: string;
  default?: string;
  description: string;
}

@Component({
  selector: 'doc-api-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'doc-api-table' },
  templateUrl: './api-table.html',
  styleUrl: './api-table.scss',
})
export class ApiTableComponent {
  label = input('Inputs');
  properties = input.required<ApiProperty[]>();
}
