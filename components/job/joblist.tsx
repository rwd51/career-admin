import { Table, Typography, Tag } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useState } from 'react';

import { useJobList } from './api/useJobList';
import { formatDate } from '../../utils/formateDate';

const { Text } = Typography;

interface Job {
  id: number;
  title: string;
  location: string;
  salary: string;
  is_active: boolean;
  created_at: string;
}

const columns: ColumnsType<Job> = [
  {
    title: 'ID',
    dataIndex: 'id',
    width: '5%',
  },
  {
    title: 'Title',
    dataIndex: 'title',
    render: (text) => <strong>{text}</strong>,
    width: '30%',
  },
  {
    title: 'Location',
    dataIndex: 'location',
    width: '15%',
  },
  {
    title: 'Salary',
    dataIndex: 'salary',
    width: '10%',
  },
  {
    title: 'Status',
    dataIndex: 'is_active',
    render: (isActive: boolean) =>
      isActive ? <Tag color="green">Active</Tag> : <Tag color="red">Inactive</Tag>,
    width: '10%',
  },
  {
    title: 'Posted On',
    dataIndex: 'created_at',
    render: (val) => formatDate(val),
    width: '15%',
  },
];

const JobList = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);

  const { jobs, isLoading } = useJobList({
    limit: limit,
    offset: (page - 1) * limit,
  });

  return (
    <>
      <Table<Job>
        columns={columns}
        dataSource={jobs?.results}
        rowKey="id"
        loading={isLoading}
        pagination={{
          current: page,
          pageSize: limit,
          total: jobs?.count,
          showSizeChanger: true,
          onChange: (page, pageSize) => {
            setPage(page);
            setLimit(pageSize);
          },
        }}
        style={{ marginTop: 20 }}
      />
    </>
  );
};

export default JobList;
