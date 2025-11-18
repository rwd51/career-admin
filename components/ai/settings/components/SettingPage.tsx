import React, { useState } from 'react';
import SettingList from './SettingsList';
import SettingDetails from './SettingDetails';
import { ISettings } from '../ISettings';
import { useSettingsApi } from '../api/useSettingApi';


const SettingPage = () => {
  const [selectedSetting, setSelectedSetting] = useState<ISettings | undefined>(undefined);
  const [isShowModal, setIsShowModal] = useState(true);
  const { settingList, error, isLoading, mutate } = useSettingsApi()

  const handleDetailsClick = (setting: ISettings) => {
    setSelectedSetting(setting);
    setIsShowModal(true);
  };



  return (
    <>
      <SettingList settingList={settingList} error={error} isLoading={isLoading} onDetailsClick={handleDetailsClick} />
      {selectedSetting && <SettingDetails setSelectedSetting={setSelectedSetting} selectedSetting={selectedSetting} isShowModal={isShowModal} setIsShowModal={setIsShowModal} mutate={mutate} />}
  </>
  );
};

export default SettingPage;
