import { useParams, useNavigate } from 'react-router-dom'
import { Card, Row, Col, Typography, Button, Space, Spin, App } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'
import {
  useProject,
  useCreateProject,
  useUpdateProject,
} from '../../hooks/useProjects'
import { useMembers } from '../../hooks/useMembers'
import ProjectForm from '../../components/ProjectForm'

const { Title } = Typography

export default function ProjectFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { message } = App.useApp()

  const isEditing = !!id

  const { data: project, isLoading: loadingProject } = useProject(id)
  const { data: allMembers = [] } = useMembers()
  const gerentes = allMembers.filter((m) => m.atribuicao === 'gerente')

  const createMutation = useCreateProject()
  const updateMutation = useUpdateProject(id)

  const isSaving = createMutation.isPending || updateMutation.isPending

  const handleSubmit = async (payload) => {
    try {
      if (isEditing) {
        await updateMutation.mutateAsync(payload)
        message.success('Projeto atualizado com sucesso')
        navigate(`/projetos/${id}`)
      } else {
        const created = await createMutation.mutateAsync(payload)
        message.success('Projeto criado com sucesso')
        navigate(`/projetos/${created.id}`)
      }
    } catch (err) {
      message.error(err.message)
    }
  }

  const backPath = isEditing ? `/projetos/${id}` : '/projetos'

  if (isEditing && loadingProject) {
    return <Spin size="large" style={{ display: 'block', marginTop: 64 }} />
  }

  return (
    <div>
      <Row align="middle" style={{ marginBottom: 16 }}>
        <Space>
          <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(backPath)} />
          <Title level={3} style={{ margin: 0 }}>
            {isEditing ? 'Editar Projeto' : 'Novo Projeto'}
          </Title>
        </Space>
      </Row>

      <Card>
        <ProjectForm
          initialValues={isEditing ? project : null}
          gerentes={gerentes}
          onSubmit={handleSubmit}
          onCancel={() => navigate(backPath)}
          loading={isSaving}
        />
      </Card>
    </div>
  )
}
