import {
  Table,
  Input,
  InputNumber,
  Typography,
  Form,
  Button,
  Space,
  message,
  Modal
} from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import { AltName, Institute, useInstituteList } from './api/useInstituteList';

const { TextArea } = Input;
const { Text, Title } = Typography;

const InstituteList = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const { institutes, count, isLoading, updateInstitute, createInstitute } = useInstituteList(
    limit,
    (page - 1) * limit
  );

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingData, setEditingData] = useState<Partial<Institute>>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newInstitute, setNewInstitute] = useState<Partial<Institute>>({
    name: '',
    reputation_score: 0,
    alt_name: [{ name: '' }],
  });

  const isEditing = (record: Institute) => record.id === editingId;

  const edit = (record: Institute) => {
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
      await updateInstitute(editingId, editingData);
      message.success('Institute updated');
      cancel();
    } catch (err) {
      console.error(err);
      message.error('Failed to update institute');
    }
  };

  const handleNewAltChange = (index: number, value: string) => {
    const updated = [...(newInstitute.alt_name || [])];
    updated[index] = { name: value };
    setNewInstitute({ ...newInstitute, alt_name: updated });
  };

  const addAltField = () => {
    setNewInstitute({
      ...newInstitute,
      alt_name: [...(newInstitute.alt_name || []), { name: '' }],
    });
  };

  const handleCreate = async () => {
    try {
      await createInstitute(newInstitute);
      message.success('Institute created');
      setIsModalOpen(false);
      setNewInstitute({
        name: '',
        reputation_score: 0,
        alt_name: [{ name: '' }],
      });
    } catch (err) {
      console.error(err);
      message.error('Failed to create institute');
    }
  };

  const columns: ColumnsType<Institute> = [
    {
      title: 'ID',
      dataIndex: 'id',
      width: 60,
    },
    {
      title: 'Name',
      dataIndex: 'name',
      render: (_, record) =>
        isEditing(record) ? (
          <Input
            value={editingData.name}
            onChange={(e) => setEditingData({ ...editingData, name: e.target.value })}
          />
        ) : (
          <Text>{record.name}</Text>
        ),
    },
    {
      title: 'Reputation Score',
      dataIndex: 'reputation_score',
      render: (_, record) =>
        isEditing(record) ? (
          <InputNumber
            value={editingData.reputation_score}
            onChange={(val) =>
              setEditingData({ ...editingData, reputation_score: val || 0 })
            }
          />
        ) : (
          <Text>{record.reputation_score}</Text>
        ),
    },
    {
      title: 'Alternative Names',
      dataIndex: 'alt_name',
      render: (_, record) =>
        isEditing(record) ? (
          <Space direction="vertical">
            {(editingData.alt_name || []).map((alt, idx) => (
              <Input
                key={idx}
                value={alt.name}
                onChange={(e) => {
                  const updatedAlt = [...(editingData.alt_name || [])];
                  updatedAlt[idx].name = e.target.value;
                  setEditingData({ ...editingData, alt_name: updatedAlt });
                }}
              />
            ))}
            <Button onClick={() => {
              const updatedAlt = [...(editingData.alt_name || []), { name: '' }];
              setEditingData({ ...editingData, alt_name: updatedAlt });
            }} type="primary">
              Add Alt Name
            </Button>
          </Space>
        ) : (
          <ul style={{ paddingLeft: 20 }}>
            {record.alt_name.map((alt) => (
              <li key={alt.id}>{alt.name}</li>
            ))}
          </ul>
        ),
    },
    {
      title: 'Actions',
      render: (_, record) =>
        isEditing(record) ? (
          <Space>
            <Button type="primary" onClick={save}>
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
      <Title level={3}>Institute Manager</Title>
      <Button type="primary" onClick={() => setIsModalOpen(true)} style={{ marginBottom: 16 }}>
        Add New Institute
      </Button>

      <Table<Institute>
        columns={columns}
        dataSource={institutes}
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

      <Modal
        title="Add Institute"
        open={isModalOpen}
        onOk={handleCreate}
        onCancel={() => setIsModalOpen(false)}
        okText="Create"
      >
        <Form layout="vertical">
          <Form.Item label="Institute Name">
            <Input
              value={newInstitute.name}
              onChange={(e) => setNewInstitute({ ...newInstitute, name: e.target.value })}
            />
          </Form.Item>
          <Form.Item label="Reputation Score">
            <InputNumber
              value={newInstitute.reputation_score}
              onChange={(val) =>
                setNewInstitute({ ...newInstitute, reputation_score: val || 0 })
              }
            />
          </Form.Item>
          <Form.Item label="Alternative Names">
            {(newInstitute.alt_name || []).map((alt, index) => (
              <Input
                key={index}
                value={alt.name}
                onChange={(e) => handleNewAltChange(index, e.target.value)}
                style={{ marginBottom: 8 }}
              />
            ))}
            <Button onClick={addAltField} type="primary">Add Alt Name</Button>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default InstituteList;
