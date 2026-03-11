import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { Outlet } from "react-router-dom";
import { Layout, Menu, Button, Typography, Space, Avatar, Divider, Badge, List, Dropdown, Card } from 'antd';
import { DashboardOutlined, UserOutlined, ShoppingCartOutlined, FileTextOutlined, CalendarOutlined, BarChartOutlined, BellFilled, LogoutOutlined, MenuFoldOutlined, MenuUnfoldOutlined, TeamOutlined, WalletOutlined, GlobalOutlined } from '@ant-design/icons';

const { Sider } = Layout;
const { Title, Text } = Typography;

const AppSidebar = () => {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [selectedKey, setSelectedKey] = useState('1');

  const handleMenuClick = ({ key }) => {
    setSelectedKey(key);
    navigate(key);
  };

  const handleLogout = () => {
    console.log('Logged out');
    // Add logout logic here
  };

  const profileMenu = (
    <Card
      style={{ width: 220, padding: 0 }}
      bodyStyle={{ padding: 12 }}
    >
      <Space>
        <Avatar size={40} icon={<UserOutlined />} />
        <div>
          <Text strong>John Doe</Text>
          <br />
          <Text type="secondary" style={{ fontSize: 12 }}>
            Administrator
          </Text>
        </div>
      </Space>

      <Divider style={{ margin: '12px 0' }} />

      <Button
        type="text"
        icon={<LogoutOutlined />}
        danger
        block
        onClick={handleLogout}
      >
        Logout
      </Button>
    </Card>
  );

  const notifications = [
    { id: 1, title: 'New user registered' },
    { id: 2, title: 'Order #1023 placed' },
    { id: 3, title: 'Payment received' },
  ];

  const notificationMenu = (
    <Card
      style={{ width: 260 }}
      bodyStyle={{ padding: 0 }}
    >
      <div style={{ padding: '12px 16px', borderBottom: '1px solid #f0f0f0' }}>
        <Text strong>Notifications</Text>
      </div>

      <List
        dataSource={notifications}
        renderItem={(item) => (
          <List.Item style={{ padding: '8px 16px' }}>
            <Text>{item.title}</Text>
          </List.Item>
        )}
      />

      <div style={{ padding: '8px 16px', textAlign: 'center', borderTop: '1px solid #f0f0f0' }}>
        <Button type="link" size="small">
          View all
        </Button>
      </div>
    </Card>
  );

  const menuItems = [
    {
      key: '/dashboard',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
    },
    {
      key: "/enquiryform",
      icon: <UserOutlined />,
      label: 'EnquiryForm',
      children: [
        {
          key: '/enquirymaster',
          label: 'EnquiryMaster',
        },
        {
          key: '/enquiryform',
          label: 'EnquiryForm',
        },
        {
          key: 'masterlist',
          label: 'Master List',
        },
        {
          key: 'myenquiries',
          label: 'My Enquiries',
        },
        {
          key: 'allenquiries',
          label: 'All Enquiries',
        },
        
        {
          key: 'quotationlist',
          label: 'Quotation List',
        },
        {
          key: 'itemlist',
          label: 'Item List',
        },
        {
          key: 'itemgrouplist',
          label: 'Item Group',
        },
        
      ],
    },
    {
      key: 'products',
      icon: <ShoppingCartOutlined />,
      label: 'Products',
    },
    {
      key: 'orders',
      icon: <FileTextOutlined />,
      label: 'Orders',
      badge: 5,
    },
    {
      key: 'calendar',
      icon: <CalendarOutlined />,
      label: 'Calendar',
    },
    {
      key: 'analytics',
      icon: <BarChartOutlined />,
      label: 'Analytics',
    },
    {
      key: 'team',
      icon: <TeamOutlined />,
      label: 'Team',
    },
    {
      key: 'billing',
      icon: <WalletOutlined />,
      label: 'Billing',
    },
  ];

  const renderMenuItems = (items) => {
    return items.map((item) => {
      if (item.children) {
        return {
          key: item.key,
          icon: item.icon,
          label: (
            <Space>
              <span>{item.label}</span>
              {item.badge && (
                <Badge count={item.badge} size="small" style={{ backgroundColor: '#1890ff' }} />
              )}
            </Space>
          ),
          children: item.children.map((child) => ({
            key: child.key,
            label: child.label,
          })),
        };
      }

      return {
        key: item.key,
        icon: item.icon,
        label: (
          <Space>
            <span>{item.label}</span>
            {item.badge && (
              <Badge count={item.badge} size="small" style={{ backgroundColor: '#1890ff' }} />
            )}
          </Space>
        ),
      };
    });
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        width={250}
        collapsedWidth={80}
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        style={{
          background: '#fff',
          boxShadow: '2px 0 8px 0 rgba(227, 229, 231, 0.11)',
          overflowY: 'auto',
          overflowX: 'hidden',
          height: '100vh',
          position: 'sticky',
          top: 0,
          left: 0,
          scrollbarWidth: 'thin',
          scrollbarColor: '#c9c9c9 transparent',
        }}
        className="custom-sider"
        trigger={null}
      >
        {/* Logo Section */}
        <div
          style={{
            padding: collapsed ? '4px 16px' : '4px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'space-between',
            borderBottom: '1px solid #f0f0f0',
          }}
        >
          {!collapsed ? (
            <Space align="center">
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: 'linear-gradient(135deg, #1890ff 0%, #36cfc9 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <GlobalOutlined style={{ color: 'white', fontSize: 16 }} />
              </div>
              <Title
                level={4}
                style={{
                  margin: 0,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  opacity: collapsed ? 0 : 1,
                  transition: 'opacity 0.2s ease',
                }}
              >
                Transportation
              </Title>
            </Space>
          ) : (
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: 'linear-gradient(135deg, #1890ff 0%, #36cfc9 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <GlobalOutlined style={{ color: 'white', fontSize: 16 }} />
            </div>
          )}
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ fontSize: '16px' }}
          />
        </div>

        {/* Menu */}
        <div style={{ padding: '16px 0' }}>
          <Menu
            mode="inline"
            selectedKeys={[selectedKey]}
            onClick={handleMenuClick}
            items={renderMenuItems(menuItems)}
            style={{ background: 'transparent', border: 'none' }}
          />
        </div>
      </Sider>

      {/* Main Content Area */}
      <Layout>
        {/* Top Header */}
        <Layout.Header
          style={{
            background: '#fff',
            padding: '0 20px',
            height: 40,            // 👈 reduce height
            // lineHeight: '40px',    // 👈 must match height
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            boxShadow: '0 1px 4px rgba(0,21,41,.08)',
          }}
        >
          <Title level={5} style={{ margin: 0 }}></Title>
          {/* <Space size={20} 
          align="center"  
          style={{ height: '100%' }}>
            <Dropdown
              trigger={['click']}
              placement="bottomRight"
              dropdownRender={() => notificationMenu}
            >
              <Badge count={notifications.length} size="small">
                <BellFilled style={{ fontSize: 22, cursor: 'pointer',color: '#0e0e0e'}} />
              </Badge>
            </Dropdown>
  
            <Dropdown
              trigger={['click']}
              placement="bottomRight"
              dropdownRender={() => profileMenu}
            >
              <Avatar
                size={28}
                icon={<UserOutlined />}
                style={{ cursor: 'pointer',color:'#171717'
                 }}
              />
            </Dropdown>
          </Space> */}
          <Space size={22} align="center">
  
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: 40,
    }}
  >
    <Dropdown
      trigger={['click']}
      placement="bottomRight"
      dropdownRender={() => notificationMenu}
    >
      <Badge dot>
        <BellFilled
          style={{
            fontSize: 17,
            cursor: 'pointer',
            color: '#707b8b',
          }}
        />
      </Badge>
    </Dropdown>
  </div>

  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: 40,
    }}
  >
    <Dropdown
      trigger={['click']}
      placement="bottomRight"
      dropdownRender={() => profileMenu}
    >
      <Avatar
        size={28}
        icon={<UserOutlined style={{ color: '#ffffff' }} />}
        style={{
          cursor: 'pointer',
          backgroundColor: '#707b8b',
        }}
      />
    </Dropdown>
  </div>

</Space>

        </Layout.Header>

        {/* Main Content */}
        <Layout.Content>
          <Outlet />
        </Layout.Content>
      </Layout>
    </Layout>
  );
};

export default AppSidebar;