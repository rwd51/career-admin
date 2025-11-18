import { useState } from 'react';
import { Table, Select, Space, Button, Typography, Tag, Input, Checkbox } from 'antd';
import type { ColumnsType } from 'antd/es/table';

import { Resume, useUserResumeList } from './api/useUserResumeList';
import { formatDate } from '../../../utils/formateDate';
import agentApi from '../../agentapi/Agentapi';
import Swal from 'sweetalert2';
import { useJobList } from '../../job/api/useJobList';

const { Text } = Typography;
const { Option } = Select;

const statusColors: Record<string, string> = {
  ENRICHED: 'green',
  NOT_ENRICHED: 'red',
  ENRICH_FAILED: 'red',
  ENRICHING: 'orange',
};

const ResumeEnrichPage = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [statusFilter, setStatusFilter] = useState<string | undefined>();
  const [jobFilter, setJobFilter] = useState<number | undefined>()

  const [jobId, setJobId] = useState<string>('');
  const [reEvaluate, setReEvaluate] = useState<boolean>(false);
  const [isBatchLoading, setIsBatchLoading] = useState<boolean>(false);

  const { resumes, isLoading, mutate } = useUserResumeList({
    limit,
    offset: (page - 1) * limit,
    job: jobFilter,
    status: statusFilter,
  });

  const { jobs: jobListData, isLoading: isJobLoading } = useJobList({
    limit: 1000,
    offset: 0,
  });

  const handleEnrich = async (id: number) => {
    const payload = {
      "re_evaluate": false,
      "resume": id,
    }
    await agentApi.post(`enrich/`, payload)
    mutate();
  };

  const handleBatchEnrich = async () => {
    if (!jobId) {
      Swal.fire('Please enter a Job ID');
      return;
    }

    setIsBatchLoading(true);
    try {
      await agentApi.post(`enrich/`, {
        job_id: jobId,
        re_evaluate: reEvaluate,
      });
      Swal.fire('Batch enrich started');
    } catch (error) {
      Swal.fire('Batch enrich failed');
    } finally {
      setIsBatchLoading(false);
    }
  };


  const columns: ColumnsType<Resume> = [
    {
      title: 'ID',
      dataIndex: 'id',
      width: 60,
    },
    {
      title: 'User',
      render: (_, resume) => (
        <div>
          <Text>{resume.user.email_address}</Text>
        </div>
      ),
    },
    {
      title: 'Resume',
      render: (_, resume) => (
        <a href={resume.resume} target="_blank" rel="noopener noreferrer">
          {resume.resume_name}
        </a>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      render: (status) => (
        <Tag color={statusColors[status]}>{status.replace('_', ' ')}</Tag>
      ),
    },
    {
      title: 'Created At',
      dataIndex: 'created_at',
      render: (val) => formatDate(val),
    },
    {
      title: 'Action',
      render: (_, resume) => (
        <Button
          type="primary"
          onClick={() => handleEnrich(resume.id)}
          disabled={resume.status === 'ENRICHED' || resume.status === 'ENRICHING'}
        >
          Enrich
        </Button>
      ),
    },
  ];

  return (
    <>
      <Space style={{ marginBottom: 2 }} wrap>
        <Select
          allowClear
          placeholder="Filter by Status"
          style={{ width: 200 }}
          onChange={(value) => setStatusFilter(value)}
        >
          <Option value="NOT_ENRICHED">Not Enriched</Option>
          <Option value="ENRICHING">Enriching</Option>
          <Option value="ENRICHED">Enriched</Option>
          <Option value="ENRICH_FAILED">Enrich failed</Option>
        </Select>

        <Select
          allowClear
          placeholder="Filter by Job"
          style={{ width: 250 }}
          loading={isJobLoading}
          onChange={(value) => setJobFilter(value)}
          showSearch
          optionFilterProp="children"
          filterOption={(input, option) =>
            String(option?.children).toLowerCase().includes(input.toLowerCase())
          }
        >
          {jobListData?.results.map((job) => (
            <Select.Option key={job.id} value={job.id}>
              {job.title} ({job.location})
            </Select.Option>
          ))}
        </Select>
      </Space>


      <div style={{ marginBottom: 8 }} />

      <Space style={{ marginBottom: 16 }} wrap>
        <Select
          showSearch
          placeholder="Select Job"
          value={jobId || undefined}
          onChange={(value) => setJobId(value)}
          loading={isJobLoading}
          style={{ width: 250 }}
          optionFilterProp="children"
        >
          {jobListData?.results.map((job) => (
            <Select.Option key={job.id} value={job.id}>
              {job.title} ({job.location})
            </Select.Option>
          ))}
        </Select>
        <Checkbox
          checked={reEvaluate}
          onChange={(e) => setReEvaluate(e.target.checked)}
        >
          Re-evaluate
        </Checkbox>
        <Button
          type="primary"
          onClick={handleBatchEnrich}
          loading={isBatchLoading}
        >
          Batch Enrich
        </Button>
      </Space>

      <Table<Resume>
        columns={columns}
        dataSource={resumes?.results}
        rowKey="id"
        loading={isLoading}
        pagination={{
          current: page,
          pageSize: limit,
          total: resumes?.count,
          showSizeChanger: true,
          onChange: (page, pageSize) => {
            setPage(page);
            setLimit(pageSize);
          },
        }}
      />
    </>
  );
};

export default ResumeEnrichPage;
