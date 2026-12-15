import type { TranslationKey } from "@/i18n/translations";

export interface Country {
  id: "EG" | "AE" | "SD";
  dialCode: string;
  nameKey: TranslationKey;
}

export const COUNTRIES: readonly Country[] = [
  {
    id: "EG",
    dialCode: "+20",
    nameKey: "countryEgypt",
  },
  {
    id: "AE",
    dialCode: "+971",
    nameKey: "countryUae",
  },
  {
    id: "SD",
    dialCode: "+249",
    nameKey: "countrySudan",
  },
];


export const PENDING_COMPANY_NAME: string | null = "Bright Academy";
