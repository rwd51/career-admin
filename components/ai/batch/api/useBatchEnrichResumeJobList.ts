import useSWR from 'swr';
import { User } from '../../../../types/IUser';

export interface BatchEnrichResumeJob {
  id: number;
  user: User | null;
  admin_user: User | null;
  status: 'PENDING' | 'RUNNING' | 'SUCCESS' | 'FAILED';
  error_message: string | null;
  request_details: any;
  created_at: string;
  updated_at: string;
}

export interface BatchEnrichListResponse {
  count: number;
  results: BatchEnrichResumeJob[];
}

export const useBatchEnrichResumeJobList = ({
  limit,
  offset,
  status,
}: {
  limit: number;
  offset: number;
  status?: string;
}) => {
  let url = `/batch-jobs/?limit=${limit}&offset=${offset}`;
  if (status) url += `&status=${status}`;

  const { data, error, isLoading, mutate } = useSWR<BatchEnrichListResponse>(url);

  return {
    batches: data,
    error,
    isLoading,
    count: data?.count || 0,
    mutate,
  };
};
