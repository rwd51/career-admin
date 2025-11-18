export interface IUser {
  _id: string;
  name: string;
  role: 'admin' | 'user';
  userId: string;
}


export interface Resume {
  id: number;
  resume_name: string;
}

export interface User {
  id: number;
  created_at: string;
  updated_at: string;
  first_name: string;
  middle_name: string | null;
  last_name: string | null;
  email_address: string;
  date_of_birth: string | null;
  address_line_1: string | null;
  address_line_2: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  mobile_number: string | null;
  resumes: Resume[];
  is_recruiter?: boolean;
}


export interface UserListResponse {
  count: number;
  next: any;
  previous: any;
  results: User[];
}