// path: crs-frontend/src/types/apiError.ts
// purpose: interface khop voi format loi JSON tra ve tu GlobalExceptionHandler
export interface ApiErrorResponse {
  message?: string;
  [field: string]: string | undefined; // truong hop loi validation, key la ten field
}
