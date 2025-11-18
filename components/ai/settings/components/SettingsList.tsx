import React, { useState } from 'react';
import { Result, Table } from 'antd';
import { ColumnsType } from 'antd/es/table';
import { ISettings } from '../ISettings';
import { Container } from '../../../style/containerStyles';

interface ISettingProps {
    settingList: any;
    error: any;
    onDetailsClick: (_setting: ISettings) => void;
    isLoading: boolean;

}

const SettingList = ({ settingList, error, isLoading, onDetailsClick }: ISettingProps) => {
    const [currentPage, setCurrentPage] = useState<number | undefined>(1);
    // eslint-disable-next-line no-unused-vars
    const [offset, setOffset] = useState(0);
    const [limit, setLimit] = useState(50);
    const sortedSettingList = settingList?.results?.slice().sort((a: any, b: any) => {
        // Compare the "section" property of the objects
        return a.section.localeCompare(b.section);
    });


    const columns: ColumnsType<ISettings> = [
        {
            title: "Section",
            dataIndex: "section",
            render: (text: string) => <p>{text}</p>
        },
        {
            title: "Name",
            render: (_, r) => <div><p>{r.verbose_name}</p><p style={{fontStyle:'italic',marginTop:'-15px'}}>{r?.help_text}</p></div>
        },

        {
            title: "Value",
            render: (_, r) => (
                <p>
                    {typeof r?.value === 'boolean' ? (r?.value ? 'True' : 'False') : r?.value}
                </p>
            )
        },
    ]

    if (error) {
        return <Result status="warning" title="Something went wrong!" />;
    }

    return (
        <Container style={{ width: '100%' }}>
            <Table<ISettings>
                columns={columns}
                dataSource={sortedSettingList}
                rowKey={'id'}
                loading={isLoading}
                onRow={(record) => {
                    return {
                        onClick: () => onDetailsClick(record),
                    };
                }}
                onChange={(pagination) => setCurrentPage(pagination.current)}
                pagination={{
                    total: settingList?.count,
                    pageSize: limit,
                    current: currentPage,
                    showTotal: (total, range) => {
                        return `Showing ${range[0]}-${range[1]} of ${total} items`;
                    },
                    position: ['bottomRight'],
                    responsive: true,
                    onChange: (page) => setOffset((page - 1) * limit),
                    onShowSizeChange: (_, size) => {
                        setLimit(size);
                        setOffset(0);
                        setCurrentPage(1);
                    },
                }}
                style={{ cursor: 'pointer' }}
            />
        </Container>
    );
}

export default SettingList;