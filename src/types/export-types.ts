export type ExcelCellValue =
  | string
  | number
  | boolean
  | Date
  | null
  | undefined;

export interface ExcelColumn<T extends object> {
  header: string;
  key: keyof T;
  width?: number;
  numberFormat?: string;
}

export interface ExportToExcelOptions<T extends object> {
  filename: string;
  sheetName: string;
  columns: readonly ExcelColumn<T>[];
  rows: readonly T[];
  title?: string;
  creator?: string;
}
