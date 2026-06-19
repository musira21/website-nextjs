import type { en } from "@/lib/i18n/dictionaries/en";

export type Locale = "en" | "ko";

type DeepString<T> = T extends string
  ? string
  : T extends readonly (infer Item)[]
    ? readonly DeepString<Item>[]
    : T extends object
      ? { [Key in keyof T]: DeepString<T[Key]> }
      : T;

export type Dictionary = DeepString<typeof en>;

export const LOCALES: Locale[] = ["en", "ko"];

export const LOCALE_STORAGE_KEY = "locale";
