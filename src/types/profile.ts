export interface UpdateProfileFormData {
  firstName: string;
  lastName: string;
  email: string;
  isAdmin?: boolean;
  phoneNumber: string;
  portfolio: string;
  careerObjective: string;
  address: string;

  education?: {
    degree: string;
    institution: string;
    percentage: string;
  }[];

  skills?: {
    technology: string;
    rating: string;
  }[];

  experience?: {
    company: string;
    designation: string;
    duration: string;
    location: string;
  }[];

  projects?: {
    title: string;
    description: string;
    duration: string;
  }[];
}

export interface UserData extends UpdateProfileFormData {
  id: string;
}
