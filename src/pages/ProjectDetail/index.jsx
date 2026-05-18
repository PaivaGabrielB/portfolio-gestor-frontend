import { useParams, useNavigate } from 'react-router-dom'
import {
  Row,
  Col,
  Card,
  Typography,
  Button,
  Space,
  Descriptions,
  Spin,
  Alert,
  Popconfirm,
  App,
} from 'antd'
import { ArrowLeftOutlined, EditOutlined } from '@ant-design/icons'
import {
  useProject,
  useUpdateProjectStatus,
} from '../../hooks/useProjects'
import StatusBadge from '../../components/ui/StatusBadge'
import RiskBadge from '../../components/ui/RiskBadge'
import MemberList from '../../components/MemberList'
import {
  STATUS_LABELS,
  TERMINAL_STATUSES,
  getNextStatus,
} from '../../utils/constants'
import { formatDate, formatCurrency } from '../../utils/formatters'

const { Title } = Typography

export default function ProjectDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { message } = App.useApp()

  const { data: project, isLoading, error } = useProject(id)
  const statusMutation = useUpdateProjectStatus(id)

  const handleStatus = async (status) => {
    try {
      await statusMutation.mutateAsync(status)
      message.success('Status atualizado com sucesso')
    } catch (err) {
      message.error(err.message)
    }
  }

  if (isLoading) {
    return <Spin size="large" style={{ display: 'block', marginTop: 64 }} />
  }
  if (error) {
    return <Alert type="error" message={error.message} />
  }
  if (!project) return null

  const nextStatus = getNextStatus(project.status)
  const canCancel = !TERMINAL_STATUSES.includes(project.status)

  return (
    <div>
      <Row justify="space-between" align="middle" style={{ marginBottom: 16 }}>
        <Col>
          <Space align="center" wrap>
            <Button
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate('/projetos')}
            />
            <Title level={3} style={{ margin: 0 }}>
              {project.nome}
            </Title>
            <StatusBadge status={project.status} />
            <RiskBadge risk={project.nivelRisco} />
          </Space>
        </Col>
        <Col>
          <Space wrap>
            <Button
              icon={<EditOutlined />}
              onClick={() => navigate(`/projetos/${id}/editar`)}
            >
              Editar
            </Button>

            {nextStatus && (
              <Popconfirm
                title={`Avançar para "${STATUS_LABELS[nextStatus]}"?`}
                onConfirm={() => handleStatus(nextStatus)}
                okText="Sim"
                cancelText="Não"
              >
                <Button type="primary" loading={statusMutation.isPending}>
                  Avançar: {STATUS_LABELS[nextStatus]}
                </Button>
              </Popconfirm>
            )}

            {canCancel && (
              <Popconfirm
                title="Cancelar o projeto?"
                description="Esta ação é irreversível."
                onConfirm={() => handleStatus('CANCELADO')}
                okText="Cancelar projeto"
                cancelText="Não"
                okButtonProps={{ danger: true }}
              >
                <Button danger loading={statusMutation.isPending}>
                  Cancelar
                </Button>
              </Popconfirm>
            )}
          </Space>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card title="Detalhes do Projeto">
            <Descriptions
              column={{ xs: 1, sm: 2 }}
              bordered
              size="small"
              labelStyle={{ fontWeight: 500 }}
            >
              <Descriptions.Item label="Gerente">
                {project.gerenteNome}
              </Descriptions.Item>
              <Descriptions.Item label="Membros alocados">
                {project.quantidadeMembros} / 10
              </Descriptions.Item>
              <Descriptions.Item label="Data de Início">
                {formatDate(project.dataInicio)}
              </Descriptions.Item>
              <Descriptions.Item label="Previsão de Término">
                {formatDate(project.previsaoTermino)}
              </Descriptions.Item>
              <Descriptions.Item label="Data Real de Término">
                {formatDate(project.dataRealTermino)}
              </Descriptions.Item>
              <Descriptions.Item label="Orçamento Total">
                {formatCurrency(project.orcamentoTotal)}
              </Descriptions.Item>
              {project.descricao && (
                <Descriptions.Item label="Descrição" span={2}>
                  {project.descricao}
                </Descriptions.Item>
              )}
            </Descriptions>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card title={`Equipe (${project.quantidadeMembros}/10)`}>
            <MemberList projectId={id} projectStatus={project.status} />
          </Card>
        </Col>
      </Row>
    </div>
  )
}
