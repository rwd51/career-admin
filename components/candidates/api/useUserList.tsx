import useSWR from 'swr';
import { UserListResponse } from '../../../types/IUser';

export const useUserList = ({
  limit,
  offset,
  is_recruiter = true,
}: {
  limit: number;
  offset: number;
  is_recruiter: boolean;
}) => {
  const { data, error, isLoading } = useSWR<UserListResponse>(
    `/users/?limit=${limit}` +
      `&offset=${offset}` +
      `&is_recruiter=${is_recruiter}`
  );

  return { users: data, error, isLoading };
};