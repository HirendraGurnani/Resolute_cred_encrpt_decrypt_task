// student returned from backend

export interface Student {
  _id?: string;

  fullName: string;

  email: string;

  phoneNumber: string;

  dateOfBirth: string;

  gender: string;

  address: string;

  courseEnrolled: string;
}

// registration form values

export interface RegisterStudentPayload
  extends Student {
  password: string;
}

// login payload

export interface LoginPayload {
  email: string;

  password: string;
}