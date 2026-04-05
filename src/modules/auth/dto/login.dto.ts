export type Portal = "ADMIN" | "BKK" | "PSB";

export interface LoginDTO {
  username: string;
  password: string;
  portal: Portal;
}
