export interface InitiateRegistrationPayload {
  email: string;
  password: string;
  fullName: string;
  phoneNumber: string;
  role?: string;
}

export interface VerifyRegistrationEmailPayload {
  token: string;
  otp: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}
