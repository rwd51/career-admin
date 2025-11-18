import { DatePicker, Form, InputNumber, Modal, Select, TimePicker, Alert, Input, Space, Button } from 'antd';
import styled from 'styled-components';
import React, { useEffect, useState } from 'react';
import { ISettings } from '../ISettings';
import swal from 'sweetalert2';
import agentApi from '../../../agentapi/Agentapi';

interface ISettingDetailsProps {
    selectedSetting: ISettings;
    isShowModal: boolean;
    setIsShowModal: (showModal: boolean) => void;
    setSelectedSetting: (setting: any) => void;
    mutate: () => void;
}

/* eslint no-unused-vars : "off" */
const SettingDetails = ({ setSelectedSetting, selectedSetting, isShowModal, setIsShowModal, mutate }: ISettingDetailsProps) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false)
    const hideModal = () => {
        setIsShowModal(false);
        form.resetFields();
        setSelectedSetting(null)
    };

    const verboseName = <Form.Item
        name="verbose_name"
        label="Verbose Name"
        rules={[{ required: true, message: "required" }]}
    >
        <Input
            value={selectedSetting?.verbose_name}
            disabled
        />
    </Form.Item>

    const textValue = <Form.Item
        name="value"
        label="Value"
        rules={[{ required: false, message: "required" }]}
    >
    {selectedSetting?.field?.widget?.class === 'Textarea'? <Input.TextArea  rows={4} value={selectedSetting?.value} /> : <Input value={selectedSetting?.value} />}
    </Form.Item>
    const options = [
        { value: true, label: 'True' },
        { value: false, label: 'False' },
    ]
    const checkBoxValue = (<Form.Item
        name="value"
        label="Value"
        rules={[{ required: true, message: "required" }]}
    >
        <Select
            value={selectedSetting?.value}
            options={options}
        />
    </Form.Item>);

    const selectValue = (<Form.Item
        name="value"
        label="Value"
        rules={[{ required: true, message: "required" }]}
        >
        <Select
            value={selectedSetting?.value}
            options={selectedSetting.additional_data.choices?.map((choice: any) => ({ value: choice[1], label: choice[0] }))}
        />
    </Form.Item>);

    const value = <>{selectedSetting?.field?.input_type === 'checkbox' ? checkBoxValue : 
                    (selectedSetting?.field?.input_type === 'select' ? selectValue: textValue)}</>
    const button = <Space>

        <Button onClick={hideModal}>Cancel</Button>
        <Button type="primary" loading={loading} htmlType="submit">Update</Button>
    </Space>

    const onFinish = async (value: any) => {
        setLoading(true)
        try {
            await agentApi.put(`/settings/dynamic/${selectedSetting?.identifier}/`, value);
            hideModal();
            setSelectedSetting(null)
            mutate()
            swal.fire({
                icon: 'success',
                title: 'Success',
                html: `<b>${selectedSetting?.verbose_name}</b> updated successfully`,
            })
        } catch (error: any) {
            swal.fire('Error', `${selectedSetting?.verbose_name} failed to update <br> ${error}`, 'error');
        } finally {
            setLoading(false)
        }
    };
    return (
        <Container>
            <Modal
                width={'100vw'}
                style={{ maxWidth: '600px' }}
                title="Fee Details"
                open={isShowModal}
                footer={null}
                onCancel={hideModal}
            >
                <Form
                    form={form}
                    name="basic"
                    style={{ marginTop: 20 }}
                    labelCol={{ span: 5 }}
                    wrapperCol={{ span: 16 }}
                    onFinish={onFinish}
                    initialValues={selectedSetting}
                    autoComplete="off"
                >
                    {verboseName}
                    {value}
                    {button}
                </Form>
            </Modal>
        </Container>
    );
};

export default SettingDetails;

const Container = styled.div`
  padding-bottom: 1rem;
`;
