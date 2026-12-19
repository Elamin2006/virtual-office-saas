import type {
  ExcelCellValue,
  ExportToExcelOptions,
} from "@/types/export-types";

const XLSX_MIME_TYPE =
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

function normalizeFilename(filename: string): string {
  const safeName = filename
    .trim()
    .replace(/\.xlsx$/i, "")
    .replace(/[^a-zA-Z0-9-_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  return safeName || "cirvo-export";
}

function toCellValue(value: unknown): ExcelCellValue {
  if (value === null) {
    return null;
  }

  if (value === undefined) {
    return undefined;
  }

  if (value instanceof Date) {
    return value;
  }

  if (typeof value === "string") {
    return value;
  }

  if (typeof value === "number") {
    return value;
  }

  if (typeof value === "boolean") {
    return value;
  }

  return String(value);
}

export async function exportToExcel<T extends object>({
  filename,
  sheetName,
  columns,
  rows,
  title,
  creator = "Cirvo",
}: ExportToExcelOptions<T>): Promise<void> {
  if (typeof window === "undefined") {
    throw new Error("Excel exports are only available in the browser.");
  }

  if (columns.length === 0) {
    throw new Error("An Excel export requires at least one column.");
  }

  const { Workbook } = await import("exceljs-community");
  const workbook = new Workbook();

  workbook.creator = creator;
  workbook.created = new Date();
  workbook.modified = new Date();

  const worksheet = workbook.addWorksheet(sheetName.slice(0, 31) || "Export");

  if (title) {
    worksheet.addRow([title]);
    worksheet.mergeCells(1, 1, 1, columns.length);

    const titleCell = worksheet.getCell(1, 1);

    titleCell.font = {
      bold: true,
      size: 16,
      color: { argb: "FF20243A" },
    };

    titleCell.alignment = { vertical: "middle" };
    worksheet.getRow(1).height = 28;
    worksheet.addRow([]);
  }

  const headerRowNumber = title ? 3 : 1;
  const headerRow = worksheet.getRow(headerRowNumber);

  columns.forEach((column, index) => {
    const cell = headerRow.getCell(index + 1);

    cell.value = column.header;
    cell.font = {
      bold: true,
      color: { argb: "FFFFFFFF" },
    };

    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF5146D8" },
    };

    cell.alignment = {
      vertical: "middle",
      wrapText: true,
    };

    const worksheetColumn = worksheet.getColumn(index + 1);

    worksheetColumn.width = column.width ?? 18;

    if (column.numberFormat) {
      worksheetColumn.numFmt = column.numberFormat;
    }
  });

  headerRow.height = 24;

  rows.forEach((row) => {
    worksheet.addRow(columns.map((column) => toCellValue(row[column.key])));
  });

  worksheet.views = [
    {
      state: "frozen",
      ySplit: headerRowNumber,
    },
  ];

  worksheet.autoFilter = {
    from: {
      row: headerRowNumber,
      column: 1,
    },
    to: {
      row: headerRowNumber,
      column: columns.length,
    },
  };

  const buffer = await workbook.xlsx.writeBuffer();
  const bytes = new Uint8Array(buffer);

  const blob = new Blob([bytes], {
    type: XLSX_MIME_TYPE,
  });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = `${normalizeFilename(filename)}.xlsx`;
  anchor.style.display = "none";

  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 0);
}
