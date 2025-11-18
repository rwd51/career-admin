import useSWR from 'swr';
import { SettingListResponseList } from '../ISettings';



export const useSettingsApi = (
) => {
    const { data, error, isLoading, mutate } = useSWR<SettingListResponseList>(
        `/settings/dynamic/?limit=all`,
    );
    return { settingList: data, error, isLoading, mutate };
}