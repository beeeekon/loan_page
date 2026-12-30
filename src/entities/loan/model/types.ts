export interface LoanStatementRequestDto {
  amount: number;
  term: number;
  firstName: string;
  lastName: string;
  middleName?: string;
  email: string;
  birthdate: string; // формат YYYY-MM-DD
  passportSeries: string;
  passportNumber: string;
}

export interface LoanOfferDto {
  statementId: string;
  requestedAmount: number;
  totalAmount: number;
  term: number;
  monthlyPayment: number;
  rate: number;
  isInsuranceEnabled: boolean;
  isSalaryClient: boolean;
}

export interface ScoringDataDto {
  amount: number;
  term: number;
  firstName: string;
  lastName: string;
  middleName?: string;
  birthdate: string;
  passportSeries: string;
  passportNumber: string;
  isInsuranceEnabled: boolean;
  isSalaryClient: boolean;
}

export interface PaymentScheduleElementDto {
  number: number;
  date: string;
  totalPayment: number;
  interestPayment: number;
  debtPayment: number;
  remainingDebt: number;
}

export interface CreditDto {
  amount: number;
  term: number;
  monthlyPayment: number;
  rate: number;
  psk: number;
  isInsuranceEnabled: boolean;
  isSalaryClient: boolean;
  paymentSchedule: PaymentScheduleElementDto[];
}