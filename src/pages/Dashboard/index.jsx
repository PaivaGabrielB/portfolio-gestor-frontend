import {
  Row,
  Col,
  Card,
  Statistic,
  Typography,
  Spin,
  Alert,
  Empty,
} from 'antd'
import {
  ProjectOutlined,
  TeamOutlined,
  ClockCircleOutlined,
  DollarOutlined,
} from '@ant-design/icons'
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { usePortfolioReport } from '../../hooks/useReports'
import { STATUS_LABELS } from '../../utils/constants'
import { formatCurrency, formatDuration } from '../../utils/formatters'

const { Title } = Typography

const COLORS = [
  '#1677ff',
  '#52c41a',
  '#faad14',
  '#f5222d',
  '#722ed1',
  '#13c2c2',
  '#eb2f96',
  '#fa8c16',
]

export default function DashboardPage() {
  const { data: report, isLoading, error } = usePortfolioReport()

  if (isLoading) {
    return <Spin size="large" style={{ display: 'block', marginTop: 64 }} />
  }
  if (error) {
    return <Alert type="error" message={error.message} />
  }
  if (!report) {
    return <Empty description="Sem dados de portfólio" />
  }

  const totalProjects = Object.values(report.quantidadePorStatus).reduce(
    (a, b) => a + b,
    0
  )
  const totalBudget = Object.values(report.totalOrcadoPorStatus).reduce(
    (a, b) => a + Number(b),
    0
  )

  const chartData = Object.entries(report.quantidadePorStatus)
    .filter(([, qty]) => qty > 0)
    .map(([key, qty]) => ({
      name: STATUS_LABELS[key] || key,
      quantidade: qty,
      orcamento: Number(report.totalOrcadoPorStatus[key] || 0),
    }))

  return (
    <div>
      <Title level={3} style={{ marginBottom: 24 }}>
        Dashboard do Portfólio
      </Title>

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Total de Projetos"
              value={totalProjects}
              prefix={<ProjectOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Orçamento Total"
              value={formatCurrency(totalBudget)}
              prefix={<DollarOutlined />}
              valueStyle={{ fontSize: 18 }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Membros Únicos Alocados"
              value={report.totalMembrosUnicos}
              prefix={<TeamOutlined />}
            />
          </Card>
        </Col>
        {report.mediaDuracaoProjetosEncerradosDias != null && (
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="Duração Média (Encerrados)"
                value={formatDuration(
                  Math.round(report.mediaDuracaoProjetosEncerradosDias)
                )}
                prefix={<ClockCircleOutlined />}
                valueStyle={{ fontSize: 18 }}
              />
            </Card>
          </Col>
        )}
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={14}>
          <Card title="Projetos por Status">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData} margin={{ bottom: 55 }}>
                <XAxis
                  dataKey="name"
                  angle={-35}
                  textAnchor="end"
                  interval={0}
                  tick={{ fontSize: 11 }}
                />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="quantidade" radius={[4, 4, 0, 0]}>
                  {chartData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        <Col xs={24} lg={10}>
          <Card title="Distribuição por Status">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="quantidade"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  outerRadius={90}
                >
                  {chartData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => [v, 'Projetos']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        <Col xs={24}>
          <Card title="Orçamento por Status (R$)">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart
                data={chartData.filter((d) => d.orcamento > 0)}
                margin={{ bottom: 55 }}
              >
                <XAxis
                  dataKey="name"
                  angle={-35}
                  textAnchor="end"
                  interval={0}
                  tick={{ fontSize: 11 }}
                />
                <YAxis
                  tickFormatter={(v) =>
                    new Intl.NumberFormat('pt-BR', {
                      notation: 'compact',
                      currency: 'BRL',
                      style: 'currency',
                    }).format(v)
                  }
                  width={90}
                />
                <Tooltip formatter={(v) => [formatCurrency(v), 'Orçamento']} />
                <Bar dataKey="orcamento" radius={[4, 4, 0, 0]}>
                  {chartData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>
    </div>
  )
}
