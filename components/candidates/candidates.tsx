import { Table, Input, Select, Space, Typography, Tag } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { useEffect, useState } from 'react';

import { User } from '../../types/IUser';
import { formatDate } from '../../utils/formateDate';
import { useUserList } from './api/useUserList';

const { Search } = Input;
const { Text } = Typography;
const { Option } = Select;

const columns: ColumnsType<User> = [
  {
    title: 'ID',
    dataIndex: 'id',
    width: '5%',
  },
  {
    title: 'Name',
    render: (_, user) => (
      <div>
        <div>{user.first_name} {user.middle_name ?? ''} {user.last_name}</div>
        <Text type="secondary">{user.email_address}</Text>
      </div>
    ),
    width: '25%',
  },
  {
    title: 'Country',
    dataIndex: 'country',
    render: (_, user) => user.country || '-',
    width: '10%',
  },
  {
    title: 'Created At',
    dataIndex: 'created_at',
    render: (val) => formatDate(val),
    width: '15%',
  }
];
interface CandidateListProps {
  recruiter: boolean;
}

const CandidateList = ({ recruiter }: CandidateListProps) => {
  const [selectedRecruiter, setSelectedRecruiter] = useState<boolean>(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);

    const { users, isLoading } = useUserList({
        limit: limit,
        offset: (page - 1) * limit,
        is_recruiter: recruiter,
    });

  return (
    <>
      <Table<User>
        columns={columns}
        dataSource={users?.results}
        rowKey="id"
        loading={isLoading}
        pagination={{
          current: page,
          pageSize: limit,
          total: users?.count,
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

export default CandidateList;
