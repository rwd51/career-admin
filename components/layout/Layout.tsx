import {
    ApiOutlined,
    BankOutlined,
    BranchesOutlined,
    BuildOutlined,
    CameraOutlined,
    CaretDownOutlined,
    CaretRightFilled,
    CaretUpOutlined,
    CheckCircleOutlined,
    ClockCircleOutlined,
    ClusterOutlined,
    ContactsOutlined,
    CreditCardOutlined,
    CrownOutlined,
    DashboardOutlined,
    DollarOutlined,
    EyeOutlined,
    GiftOutlined,
    GoldOutlined,
    HistoryOutlined,
    HomeOutlined,
    IdcardOutlined,
    InsertRowLeftOutlined,
    IssuesCloseOutlined,
    LayoutOutlined,
    LinkOutlined,
    LogoutOutlined,
    MailOutlined,
    MenuUnfoldOutlined,
    MobileOutlined,
    MoneyCollectOutlined,
    MonitorOutlined,
    NotificationOutlined,
    PartitionOutlined,
    ProfileOutlined,
    RestOutlined,
    SettingOutlined,
    ShoppingOutlined,
    SolutionOutlined,
    StarOutlined,
    TeamOutlined,
    TransactionOutlined,
    UserOutlined,
    OneToOneOutlined,
    HourglassOutlined,
    GatewayOutlined,
    DeleteRowOutlined,
    CalculatorOutlined,
    OpenAIOutlined,
    UnorderedListOutlined,
    AndroidOutlined,
    ContainerOutlined,
} from '@ant-design/icons';
import { Badge, Button, Col, Divider, Form, Input, Layout, List, Menu, Modal, Popover, Row } from 'antd';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useContext, useEffect, useState } from 'react';
import styled from 'styled-components';
import CryptoJS from "crypto-js";
import Swal from 'sweetalert2';
import agentApi from '../agentapi/Agentapi';


const { Header, Sider, Content } = Layout;

const LayoutComponent = ({ children }: { children: React.ReactNode }) => {
    const [userName, setUserName] = useState<string | null>('');
    const [popoverOpen, setPopoverOpen] = useState(false);
    const router = useRouter();
    const secretKey = process.env.NEXT_PUBLIC_SECRET_KEY;

    // For Change Password
    const [passwordModalOpen, setPasswordModalOpen] = useState(false);
    const [form] = Form.useForm();
    const [old_password, setOldPassword] = useState('');
    const [new_password, setNewPassword] = useState('');
    const [confirm_password, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);


    useEffect(() => {
        const decryptedBytes = CryptoJS.AES.decrypt(localStorage.getItem("username")!, secretKey || '');
        const originalData = decryptedBytes.toString(CryptoJS.enc.Utf8);
        setUserName(originalData);
    }, [secretKey]);


    const handleLogout = async () => {
        await agentApi.post('/admin/logout/', { refresh: localStorage.getItem('refreshToken') });
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('username');
        localStorage.removeItem('user_id');

        router.push('/');
    };
    const handleSideButtonClicked = () => {
        setPopoverOpen(!popoverOpen);
    };
    const handleChangePassword = async () => {
        if (!old_password || !new_password || !confirm_password)
            return Swal.fire('Error', 'Please fill all the fields', 'error');
        if (new_password !== confirm_password)
            return Swal.fire('Error', 'Passwords do not match', 'error');

        setLoading(true);
        const user_id = localStorage.getItem('user_id');
        const payload = {
            old_password: old_password,
            password: new_password,
            password2: confirm_password,
        };
        try {
            await agentApi.patch(`/admin/change_password/${user_id}/`, payload);
            Swal.fire('Success', 'Password changed successfully', 'success');
            setPasswordModalOpen(false);
        } catch (error) {
            Swal.fire('Error', 'Invalid!', 'error');
        }
        setLoading(false);
    };

    const PopoverContent = () => {
        return (
            <List
                size="small"
            >
                <List.Item>
                    <Button style={{ width: '200px' }} onClick={() => setPasswordModalOpen(true)}>
                        <SettingOutlined /> Change Password
                    </Button>
                </List.Item>
                <List.Item>
                    <Button style={{ width: '200px' }} onClick={handleLogout}>
                        <LogoutOutlined /> Logout
                    </Button>
                </List.Item>

            </List>
        );
    };

    const ChangePasswordModal = (
        <>
            <Modal
                open={passwordModalOpen}
                title="Change Password"
                okText="Submit"
                onCancel={() => setPasswordModalOpen(false)}
                onOk={handleChangePassword}
                width={'35vw'}
                okButtonProps={{ loading: loading }}

            >
                <Form
                    form={form}
                    name="basic"
                    style={{ marginTop: 20 }}
                    labelCol={{ span: 12 }}
                    wrapperCol={{ span: 16 }}
                    autoComplete="off"
                    initialValues={{ type: 'push' }}

                >
                    <Form.Item
                        name="old_password"
                        label="Old Password"
                        rules={[{ required: true, message: 'required' }]}
                    >
                        <Input.Password
                            value={old_password}
                            onChange={(event) => {
                                setOldPassword(event.target.value);
                            }}
                            maxLength={128}
                        />
                    </Form.Item>

                    <Form.Item
                        name="new_password"
                        label="New Password"
                        rules={[{ required: true, message: 'required' }]}
                    >
                        <Input.Password
                            value={new_password}
                            onChange={(event) => {
                                setNewPassword(event.target.value);
                            }}
                            maxLength={128}
                        />
                    </Form.Item>
                    <Form.Item
                        name="confirm_password"
                        label="Confirm New Password"
                        rules={[{ required: true, message: 'required' }]}
                    >
                        <Input.Password
                            value={confirm_password}
                            onChange={(event) => {
                                setConfirmPassword(event.target.value);
                            }}
                            maxLength={128}
                        />
                    </Form.Item>

                </Form>
            </Modal>
        </>
    );
    return (
        <StyledLayout>
            <Sider trigger={null} width="230px" theme="light">

                <Container>
                    <Image width={180} height={25} src="/PriyoPayAdminLogo.png" quality={100} alt="logo" />
                </Container>
                <Menu
                    mode="inline"
                    style={{ minHeight: '100vh' }}
                    selectedKeys={[router.pathname]}
                    items={[
                        {
                            key: '/Candidates',
                            icon: <TeamOutlined />,
                            label: <Link href="/candidates">Candidates</Link>,
                        },
                        {
                            key: '/Recruiters',
                            icon: <UserOutlined />,
                            label: <Link href="/recruiters">Recruiters</Link>,
                        },
                        {
                            key: '/jobs',
                            icon: <UnorderedListOutlined />,
                            label: <Link href="/jobs">jobs</Link>,
                        },
                        {
                            key: '/ai',
                            icon: <OpenAIOutlined />,
                            label: <p>ai </p>,
                            children: [
                                {
                                    key: '/ai/settings',
                                    icon: <SettingOutlined/>,
                                    label: <Link href="/ai/settings">Settings</Link>
                                },
                                {
                                    key: '/ai/prompts',
                                    icon: <SolutionOutlined />,
                                    label: <Link href="/ai/prompts">Prompts</Link>
                                },
                                {
                                    key: '/ai/enrich',
                                    icon: <UnorderedListOutlined />,
                                    label: <Link href="/ai/enrich">Enrich</Link>
                                },
                                {
                                    key: '/ai/batch_job',
                                    icon: <AndroidOutlined />,
                                    label: <Link href="/ai/batch">Batch</Link>
                                },
                                {
                                    key: '/ai/institutes',
                                    icon: <ContainerOutlined />,
                                    label: <Link href="/ai/institutes">Institutes</Link>
                                },
                                
                            ]
                        },
                        {
                            key: '/developers',
                            icon: <EyeOutlined />,
                            label: <p>For Developers</p>,
                            children: [
                                {
                                    key: '/api-logs',
                                    icon: <ProfileOutlined />,
                                    label: <Link href="/api-logs">All</Link>,
                                },
                                {
                                    key: '/email-logs',
                                    icon: <MailOutlined />,
                                    label: <Link href="/email-logs">Email Logs</Link>,
                                },
                            ],
                        },
                    ]}
                />
            </Sider>
            <Layout>
                <Header style={{ backgroundColor: '#f3f3f3', height: '40px' }}>
                    <Row justify="end">
                        <Col>
                            <Popover
                                open={popoverOpen}
                                content={<PopoverContent />}
                            >
                                <Button type="text" onClick={handleSideButtonClicked} style={{ color: 'black', border: '1px solid' }}>
                                    {userName}
                                    {!popoverOpen && <CaretDownOutlined />}
                                    {popoverOpen && <CaretUpOutlined />}
                                </Button>
                            </Popover>
                        </Col>

                    </Row>
                </Header>
                <Divider />

                <Content
                    style={{
                        paddingLeft: '1rem',
                        backgroundColor: '#f3f3f3',
                    }}
                >
                    {ChangePasswordModal}
                    {children}
                </Content>
            </Layout>
        </StyledLayout>
    );
};

export default LayoutComponent;

const StyledLayout = styled(Layout)`
  height: 100%;
  .brand {
    font-size: 20px;
    font-weight: 500;
    color: black;
    text-align: center;
    padding: 1rem;
  }
`;
const Container = styled.div`
  display: flex;
  justifyContent: center;
  alignItems: center;
  padding: 20px;
`;