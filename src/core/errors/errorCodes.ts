export const ErrorCodes = {
  /**
   * =========================
   * SYSTEM / GENERAL ERRORS
   * =========================
   */
  SYS_VALIDATION_ERROR: "SYS_001",
  SYS_INTERNAL_ERROR: "SYS_002",
  SYS_DATABASE_ERROR: "SYS_003",
  SYS_UPLOAD_FAILED: "SYS_004",
  SYS_NOT_FOUND: "SYS_005",
  SYS_BAD_REQUEST: "SYS_006",

  /**
   * =========================
   * VALIDATION ERRORS
   * =========================
   */
  VALIDATION_INVALID_INPUT: "VAL_001",
  VALIDATION_MISSING_FIELD: "VAL_002",
  VALIDATION_INVALID_TYPE: "VAL_003",
  VALIDATION_TOO_SHORT: "VAL_004",
  VALIDATION_TOO_LONG: "VAL_005",
  VALIDATION_INVALID_FORMAT: "VAL_006",

  /**
   * =========================
   * AUTHENTICATION
   * =========================
   */
  AUTH_INVALID_CREDENTIALS: "AUTH_001",
  AUTH_ACCOUNT_INACTIVE: "AUTH_002",

  // token
  AUTH_INVALID_TOKEN: "AUTH_003",
  AUTH_TOKEN_EXPIRED: "AUTH_004",

  // access
  AUTH_UNAUTHORIZED: "AUTH_005", // no login / no token
  AUTH_FORBIDDEN: "AUTH_006", // no permission

  // security
  AUTH_ACCOUNT_BLOCKED: "AUTH_007",

  /**
   * =========================
   * PORTAL
   * =========================
   */
  PORTAL_NOT_FOUND: "PORTAL_001",

  /**
   * =========================
   * ACCOUNT
   * =========================
   */
  ACCOUNT_NOT_FOUND: "ACC_001",
  ACCOUNT_ALREADY_EXISTS: "ACC_002",
  ACCOUNT_USERNAME_EXISTS: "ACC_003",
  ACCOUNT_ALREADY_ACTIVE: "ACC_004",
  ACCOUNT_BLOCKED: "ACC_005",
  ACCOUNT_INVALID_PASSWORD: "ACC_006",
  ACCOUNT_NO_CHANGES: "ACC_007",

  /**
   * =========================
   * COMPANY
   * =========================
   */
  COMPANY_NOT_FOUND: "COMP_001",
  COMPANY_ALREADY_EXISTS: "COMP_002",
  COMPANY_HAS_JOBS: "COMP_003",
  COMPANY_NO_CHANGES: "COMP_004",

  /**
   * =========================
   * JOB
   * =========================
   */
  JOB_NOT_FOUND: "JOB_001",
  JOB_ALREADY_EXISTS: "JOB_002",
  JOB_INVALID_DEADLINE: "JOB_003",

  /**
   * =========================
   * BKK
   * =========================
   */
  BKK_NOT_FOUND: "BKK_001",
  BKK_EXPIRED: "BKK_002",
  BKK_INACTIVE: "BKK_003",
  BKK_ALREADY_APPLIED: "BKK_004",
  BKK_APPLICATION_NOT_FOUND: "BKK_005",

  /**
   * =========================
   * ALUMNI
   * =========================
   */
  ALUMNI_NOT_FOUND: "ALU_001",
  ALUMNI_ALREADY_EXISTS: "ALU_002",
  ALUMNI_DOCUMENT_NOT_FOUND: "ALU_003",
  ALUMNI_DOCUMENT_NOT_VERIFIED: "ALU_004",

  /**
   * =========================
   * TRACER STUDY
   * =========================
   */
  TRACER_NOT_FOUND: "TRC_001",
  TRACER_ALREADY_SUBMITTED: "TRC_002",

  /**
   * =========================
   * PSB
   * =========================
   */
  PSB_NOT_FOUND: "PSB_001",
  PSB_ALREADY_REGISTERED: "PSB_002",
  PSB_DOCUMENT_NOT_FOUND: "PSB_003",
};
