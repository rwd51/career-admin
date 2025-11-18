import useSWR from 'swr';

interface Job {
  id: number;
  title: string;
  location: string;
  salary: string;
  is_active: boolean;
  created_at: string;
}

interface JobListResponse {
  results: Job[];
  count: number;
}

interface UseJobListProps {
  limit: number;
  offset: number;
}

export const useJobList = ({ limit, offset }: UseJobListProps) => {
  const { data, error, isLoading } = useSWR<JobListResponse>(
    `/job/?limit=${limit}&offset=${offset}`
  );
  return {
    jobs: data,
    isLoading,
    error,
  };
};
