
import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from "react-router-dom";
import Kim from '../../assets/Image/Kim.png';
import Chhun from '../../assets/Image/Chhun.png';
import { SearchOutlined } from '@ant-design/icons';
import { Button, Flex, Tooltip } from 'antd';
import {
  DesktopOutlined,
  FileOutlined,
  PieChartOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Breadcrumb, Layout, Menu, Space, theme } from 'antd';

const { Header, Content, Footer, Sider } = Layout;
function getItem(label, key, icon, children) {
  return {
    key,
    icon,
    children,
    label,
  };
}
const items = [
  getItem('Option 1', '/', <PieChartOutlined />),
  getItem('Option 2', '/about', <DesktopOutlined />),
  getItem('Option 3', '/role', <DesktopOutlined />),
  getItem('User', 'login', <UserOutlined />, [
    getItem('Tom', '3'),
    getItem('Bill', '4'),
    getItem('Alex', '6',<PieChartOutlined />,[getItem('Tom', '3'),
    getItem('Bill', '7'),]),
  ]),
  getItem('Team', 'sub2', <TeamOutlined />, [getItem('Team 1', '6'), getItem('Team 2', '8')]),
  getItem('Files', '9', <FileOutlined />),
];
const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate()
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  return (

    <Layout style={{ minHeight: '100vh' }}>
      <Sider collapsible collapsed={collapsed} onCollapse={value => setCollapsed(value)}>
        <div className="demo-logo-vertical" />
        <Menu theme="dark" defaultSelectedKeys={['1']} mode="inline" items={items} onClick={(items)=>navigate(items.key)} />
      </Sider>
      <Layout>
        {/* <Header style={{ padding: 0, background: colorBgContainer }} /> */}
        <div className='Layout-Header'>
        <div>
          <Space>
          <img src={Kim} className='pic-header' />
          <div>
          <div>Kim Chhun</div>
          <div>Live with happinese</div>
          </div>
          <Button type="primary" icon={<SearchOutlined />}>
        Search </Button>
          </Space>
        </div>
        <div>
          <Space >
          <img src={Chhun} className='Layout-pic' />
          <div>
          <div>Kim Chhun</div>
          <div>Live with happinese</div>
          </div>
          </Space>
        </div>
        </div>
        <Content style={{ margin: '0 16px' }}>
          
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <Outlet/>
          </div>
        </Content>
        <Footer style={{ textAlign: 'center' }}>
          Ant Design ©{new Date().getFullYear()} Created by Kim Chhun
        </Footer>
      </Layout>
    </Layout>
   

  );
};
export default MainLayout;
