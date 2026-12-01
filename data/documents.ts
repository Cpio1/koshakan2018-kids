/**
 * Документы детского сада.
 *
 * Сейчас реальных ссылок нет — список пуст, и на сайте показывается аккуратный
 * информационный блок с контактами. Чтобы добавить документ, допишите объект в массив:
 *
 *   {
 *     id: "charter",
 *     title: { kz: "Құжаттың атауы", ru: "Название документа" },
 *     type: "gdrive",                       // "gdrive" | "mailru" | "pdf" | "link"
 *     url: "https://drive.google.com/…",    // публичная ссылка
 *   },
 *
 * PDF-файлы можно положить в public/documents/ и указать url: "/documents/file.pdf".
 * Документы с пустым url на сайте не отображаются — неработающих кнопок не будет.
 */
import type { Localized } from "./kindergarten";

export type DocumentType = "gdrive" | "mailru" | "pdf" | "link";

export type KindergartenDocument = {
  id: string;
  title: Localized;
  description?: Localized;
  type: DocumentType;
  url: string;
};

const documentsConfig: KindergartenDocument[] = [];

export const documents = documentsConfig.filter((d) => d.url.trim().length > 0);
