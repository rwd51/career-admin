import useSWR from 'swr';
import agentApi from '../../../agentapi/Agentapi';

export interface Prompt {
  id: number;
  prompt: string;
  type: 'SYSTEM' | 'USER';
  name: 'ENRICH_QUERY' | 'SEARCH_QUERY' | 'RANK_QUERY';
  created_at: string;
  updated_at: string;
}

interface PromptListResponse {
  results: Prompt[];
  count: number;
}

export const usePromptList = (limit: number, offset: number) => {
  const { data, error, isLoading, mutate } = useSWR<PromptListResponse>(
    `/prompts/?limit=${limit}&offset=${offset}`
  );

  const updatePrompt = async (id: number, updatedFields: Partial<Prompt>) => {
    await agentApi.patch(`/prompts/${id}/`, updatedFields);
    await mutate();
  };

  return {
    prompts: data?.results || [],
    count: data?.count || 0,
    isLoading,
    error,
    updatePrompt,
  };
};
