export const isValidEmail = (value: string): boolean => {
  const email = value.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const hasRequiredValue = (value: string): boolean =>
  value.trim().length > 0;

export const isValidPassword = (value: string): boolean => value.length >= 6;

export const validateRegistrationForm = ({
  fullName,
  email,
  phoneNumber,
  password,
  repeatPassword,
}: {
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
  repeatPassword: string;
}): string => {
  if (!hasRequiredValue(fullName)) {
    return "Full name is required.";
  }

  if (!hasRequiredValue(email)) {
    return "Please enter your email";
  }

  if (!isValidEmail(email)) {
    return "Please enter a valid email";
  }

  if (!hasRequiredValue(phoneNumber)) {
    return "Phone number is required.";
  }

  if (!isValidPassword(password)) {
    return "Password must be at least 6 characters";
  }

  if (!hasRequiredValue(repeatPassword)) {
    return "Please confirm your password";
  }

  if (password !== repeatPassword) {
    return "Passwords do not match";
  }

  return "";
};
