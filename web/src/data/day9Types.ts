export interface TemplateItemResult {
  id: string;
  code: string;
  brand: string;
  industry: string;
  title: string;
  colors: string[];
  primaryFieldLabel: string;
  primaryFieldValue: string;
  secondaryFieldLabel: string;
  secondaryFieldValue: string;
  metaFieldLabel: string;
  metaFieldValue: string;
  imagePath: string;
  credits: number;
}

export interface RoiRow {
  metric: string;
  manual: string;
  template: string;
  saving: string;
}

export interface RoiModel {
  headline: string;
  rows: RoiRow[];
  footnote: string;
}
