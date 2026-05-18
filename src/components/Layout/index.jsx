import { Layout, Menu, Typography } from 'antd'
import { useNavigate, useLocation, Outlet } from 'react-router-dom'
import {
  ProjectOutlined,
  DashboardOutlined,
} from '@ant-design/icons'

const { Sider, Content } = Layout
const { Title } = Typography

const menuItems = [
  { key: '/projetos', icon: <ProjectOutlined />, label: 'Projetos' },
  { key: '/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
]

export default function AppLayout() {
  const navigate = useNavigate()
  const location = useLocation()

  const selectedKey =
    menuItems.find((item) => location.pathname.startsWith(item.key))?.key ||
    '/projetos'

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={220} theme="dark" style={{ position: 'fixed', height: '100vh', zIndex: 100 }}>
        <div
          style={{
            padding: '18px 24px',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <Title level={5} style={{ color: '#fff', margin: 0 }}>
            Portfolio Gestor
          </Title>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedKey]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          style={{ marginTop: 8, border: 'none' }}
        />
      </Sider>
      <Layout style={{ marginLeft: 220 }}>
        <Content
          style={{
            padding: 24,
            minHeight: '100vh',
            background: '#f5f5f5',
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}
