import useSWR from 'swr';
import { User } from '../../../../types/IUser';

export interface Resume {
  id: number;
  resume_name: string;
  resume: string;
  parsed_json: string | null;
  status: 'NOT_ENRICHED' | 'ENRICHING' | 'ENRICHED' | 'ENRICH_FAILED';
  created_at: string;
  updated_at: string;
  user: User;
}
export interface ResumeListResponse {
  count: number;
  results: Resume[];
}

export const useUserResumeList = ({
  limit,
  offset,
  job,
  status,
}: {
  limit: number;
  offset: number;
  job?: number;
  status?: string;
}) => {
  let url = `/user-resume/?limit=${limit}&offset=${offset}`;
  if (status) url += `&status=${status}`;
  if (job) url += `&job=${job}`;

  const { data, error, isLoading, mutate } = useSWR<ResumeListResponse>(url);

  return {
    resumes: data,
    error,
    isLoading,
    mutate,
  };
};
