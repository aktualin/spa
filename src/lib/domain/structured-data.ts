/**
 * Node JSON-LD schema.org untuk hasil kaya Google, dibangun dari konten
 * database. Murni (tanpa I/O) dan diuji di `tests/unit/structured-data.test.mts`.
 * Implementasinya dipecah ke berkas `structured-data.*.ts` di folder ini;
 * berkas ini hanya mengekspor ulang simbol publiknya.
 */

export type {
  JsonLd,
  JsonLdNode,
  SpaBranchInput,
  SpaBusinessInput,
} from "./structured-data.types.ts";
export {
  organizationId,
  branchNodeId,
  postalAddress,
  spaBusinessJsonLd,
  websiteJsonLd,
} from "./structured-data.business.ts";
export {
  type BreadcrumbItem,
  breadcrumbJsonLd,
} from "./structured-data.breadcrumb.ts";
export {
  type ServiceOfferInput,
  type TreatmentServiceInput,
  type PackageProductInput,
  treatmentServiceJsonLd,
  packageProductJsonLd,
} from "./structured-data.service.ts";
export { type ArticleInput, articleJsonLd } from "./structured-data.article.ts";
export { type EventInput, eventJsonLd } from "./structured-data.event.ts";
export { serializeJsonLd } from "./structured-data.serialize.ts";
