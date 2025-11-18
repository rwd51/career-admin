import { Table, Input, Select, Typography, Form, Button, Space, message } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import { Prompt, usePromptList } from './api/usePromtList';

const { TextArea } = Input;
const { Text } = Typography;
const { Option } = Select;

const promptTypeOptions = ['SYSTEM', 'USER'];
const promptNameOptions = ['ENRICH_QUERY', 'RANK_QUERY'];

const PromptListPage = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const { prompts, count, isLoading, updatePrompt } = usePromptList(limit, (page - 1) * limit);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingData, setEditingData] = useState<Partial<Prompt>>({});

  const isEditing = (record: Prompt) => record.id === editingId;

  const edit = (record: Prompt) => {
    setEditingId(record.id);
    setEditingData({ ...record });
  };

  const cancel = () => {
    setEditingId(null);
    setEditingData({});
  };

  const save = async () => {
    if (!editingId) return;
    try {
      await updatePrompt(editingId, editingData);
      message.success('Prompt updated successfully');
      cancel();
    } catch (err) {
      console.error(err);
      message.error('Failed to update prompt');
    }
  };

  const columns: ColumnsType<Prompt> = [
    {
      title: 'ID',
      dataIndex: 'id',
      width: 60,
    },
    {
      title: 'Prompt Name',
      dataIndex: 'name',
      render: (_, record) =>
        isEditing(record) ? (
          <Select
            value={editingData.name}
            onChange={(val) => setEditingData({ ...editingData, name: val })}
            style={{ width: 160 }}
          >
            {promptNameOptions.map((name) => (
              <Option key={name} value={name}>
                {name}
              </Option>
            ))}
          </Select>
        ) : (
          <Text>{record.name}</Text>
        ),
    },
    {
      title: 'Type',
      dataIndex: 'type',
      render: (_, record) =>
        isEditing(record) ? (
          <Select
            value={editingData.type}
            onChange={(val) => setEditingData({ ...editingData, type: val })}
            style={{ width: 120 }}
          >
            {promptTypeOptions.map((type) => (
              <Option key={type} value={type}>
                {type}
              </Option>
            ))}
          </Select>
        ) : (
          <Text>{record.type}</Text>
        ),
    },
    {
      title: 'Prompt',
      dataIndex: 'prompt',
      render: (_, record) =>
        isEditing(record) ? (
          <TextArea
            value={editingData.prompt}
            onChange={(e) => setEditingData({ ...editingData, prompt: e.target.value })}
            autoSize={{ minRows: 3, maxRows: 30 }}
            style={{ width: '100%' }}
          />
        ) : (
          <Text style={{ whiteSpace: 'pre-wrap' }}>{record.prompt}</Text>
        ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) =>
        isEditing(record) ? (
          <Space>
            <Button type="primary" onClick={save} loading={isLoading}>
              Save
            </Button>
            <Button onClick={cancel}>Cancel</Button>
          </Space>
        ) : (
          <Button onClick={() => edit(record)}>Edit</Button>
        ),
    },
  ];

  return (
    <>
      <Typography.Title level={3}>Prompt Manager</Typography.Title>
      <Table<Prompt>
        columns={columns}
        dataSource={prompts}
        rowKey="id"
        loading={isLoading}
        pagination={{
          current: page,
          pageSize: limit,
          total: count,
          showSizeChanger: true,
          onChange: (page, size) => {
            setPage(page);
            setLimit(size);
          },
        }}
      />
    </>
  );
};

export default PromptListPage;
