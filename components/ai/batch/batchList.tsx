import { useState } from 'react';
import { Table, Tag, Space, Button, Select, Checkbox } from 'antd';
import { useBatchEnrichResumeJobList } from './api/useBatchEnrichResumeJobList';
import { useJobList } from '../../job/api/useJobList';
import Swal from 'sweetalert2';
import agentApi from '../../agentapi/Agentapi';

const { Option } = Select;

const BatchList = () => {
    const [page, setPage] = useState(1);
    // todo implement status filter later in backend then deploy
    const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined);
    const [limit, setLimit] = useState(20);
    

    const [jobId, setJobId] = useState<string>('');
    const [reEvaluate, setReEvaluate] = useState<boolean>(false);
    const [isBatchLoading, setIsBatchLoading] = useState<boolean>(false);

    const { jobs: jobListData, isLoading: isJobLoading } = useJobList({
        limit: 1000,
        offset: 0,
    });

    const { batches, isLoading, count, mutate } = useBatchEnrichResumeJobList({
        limit,
        offset: (page - 1) * limit,
        status: statusFilter,
    });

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
            mutate()
            Swal.fire('Batch enrich started');
        } catch (error) {
            Swal.fire('Batch enrich failed');
        } finally {
            setIsBatchLoading(false);
        }
    };

    const columns = [
        {
            title: 'ID',
            dataIndex: 'id',
        },
        {
            title: 'Status',
            dataIndex: 'status',
            render: (status: string) => <Tag color={getColor(status)}>{status}</Tag>,
        },
        {
            title: 'Error',
            dataIndex: 'error_message',
            ellipsis: true,
            render: (text: string | null) => text || '-',
        },
        {
            title: 'User',
            dataIndex: ['user', 'email_address'],
            render: (email: string) => email || '—',
        },
        {
            title: 'Admin',
            dataIndex: ['admin_user', 'email'],
            render: (email: string) => email || '—',
        },
        {
            title: 'Created At',
            dataIndex: 'created_at',
        },
    ];

    const getColor = (status: string) => {
        switch (status) {
            case 'FAILED': return 'red';
            case 'SUCCESS': return 'green';
            case 'RUNNING': return 'blue';
            default: return 'gray';
        }
    };

    return (
        <>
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

            <Table
                loading={isLoading}
                columns={columns}
                dataSource={batches?.results || []}
                rowKey="id"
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
}

export default BatchList