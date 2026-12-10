import type { ValidInquiry } from "./validation";

export const APPS_SCRIPT_URL_DEFAULT =
  "https://script.google.com/macros/s/AKfycbxU5lLimgT29TudXhRYYYtUvy0Mz01H2vdSpvssjMaOOLNlYQno2vCNv6AdRx5k0qB2/exec";

export type AgencyInquiryPayload = {
  type: "agency_inquiry";
  storeName: string;
  ownerName: string;
  phone: string;
  category: string;
  meetDate: string;
  submittedAt: string;
};

export function appsScriptUrl(): string {
  const configured = process.env.APPS_SCRIPT_URL?.trim();
  return configured || APPS_SCRIPT_URL_DEFAULT;
}

/**
 * Keys the deployed Apps Script reads:
 * storeName → 상호명, ownerName → 대표님·원장님 성함, phone → 연락처,
 * category → 업종, meetDate → 희망일.
 */
export function buildAgencyInquiryPayload(
  data: ValidInquiry,
  submittedAt: string,
): AgencyInquiryPayload {
  return {
    type: "agency_inquiry",
    storeName: data.businessName,
    ownerName: data.directorName,
    phone: data.phone,
    category: data.industry,
    meetDate: data.meetDate,
    submittedAt,
  };
}
