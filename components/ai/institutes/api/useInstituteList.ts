import useSWR from 'swr';
import agentApi from '../../../agentapi/Agentapi';

export interface AltName {
  id?: number;
  name: string;
}

export interface Institute {
  id: number;
  name: string;
  reputation_score: number;
  alt_name: AltName[];
}

interface InstituteListResponse {
  results: Institute[];
  count: number;
}

export const useInstituteList = (limit: number, offset: number) => {
  const { data, error, isLoading, mutate } = useSWR<InstituteListResponse>(
    `/institutes/?limit=${limit}&offset=${offset}`
  );

  const updateInstitute = async (id: number, updatedFields: Partial<Institute>) => {
    await agentApi.patch(`/institutes/${id}/`, updatedFields);
    await mutate();
  };

  const createInstitute = async (newInstitute: Partial<Institute>) => {
    await agentApi.post(`/institutes/`, newInstitute);
    await mutate();
  };

  return {
    institutes: data?.results || [],
    count: data?.count || 0,
    isLoading,
    error,
    updateInstitute,
    createInstitute,
  };
};
