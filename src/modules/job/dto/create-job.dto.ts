export interface CreateJobDTO {
  companyId: string;

  title: string;
  description: string;
  requirements: string;
  placement: string;
  type: "FULL_TIME" | "PART_TIME" | "CONTRACT" | "INTERNSHIP";
  deadline: Date;
  contractDurationMonths?: number;
  vacancies?: number;
  allowedMajors?: string[];
}
