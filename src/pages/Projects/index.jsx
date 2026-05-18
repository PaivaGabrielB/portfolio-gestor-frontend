import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Card,
  Input,
  Select,
  DatePicker,
  Button,
  Row,
  Col,
  Typography,
  App,
} from 'antd'
import { PlusOutlined, SearchOutlined } from '@ant-design/icons'
import { useProjects, useDeleteProject } from '../../hooks/useProjects'
import { useMembers } from '../../hooks/useMembers'
import ProjectTable from '../../components/ProjectTable'
import { STATUS_LABELS } from '../../utils/constants'

const { Title } = Typography
const { RangePicker } = DatePicker

export default function ProjectsPage() {
  const navigate = useNavigate()
  const { message } = App.useApp()

  const [filters, setFilters] = useState({})
  const [pagination, setPagination] = useState({ page: 0, size: 10 })

  const { data, isLoading } = useProjects({
    ...filters,
    page: pagination.page,
    size: pagination.size,
    sort: 'nome,asc',
  })

  const { data: allMembers = [] } = useMembers()
  const gerentes = allMembers.filter((m) => m.atribuicao === 'gerente')

  const deleteMutation = useDeleteProject()

  const handleDelete = async (id) => {
    try {
      await deleteMutation.mutateAsync(id)
      message.success('Projeto excluído com sucesso')
    } catch (err) {
      message.error(err.message)
    }
  }

  const setFilter = (key, value) => {
    setFilters((f) => {
      const next = { ...f }
      if (value == null || value === '') {
        delete next[key]
      } else {
        next[key] = value
      }
      return next
    })
    setPagination((p) => ({ ...p, page: 0 }))
  }

  return (
    <div>
      <Row justify="space-between" align="middle" style={{ marginBottom: 16 }}>
        <Col>
          <Title level={3} style={{ margin: 0 }}>
            Projetos
          </Title>
        </Col>
        <Col>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate('/projetos/novo')}
          >
            Novo Projeto
          </Button>
        </Col>
      </Row>

      <Card style={{ marginBottom: 16 }}>
        <Row gutter={[12, 12]}>
          <Col xs={24} sm={12} md={6}>
            <Input
              placeholder="Buscar por nome..."
              prefix={<SearchOutlined />}
              allowClear
              onChange={(e) => setFilter('nome', e.target.value || null)}
            />
          </Col>
          <Col xs={24} sm={12} md={5}>
            <Select
              placeholder="Status"
              style={{ width: '100%' }}
              allowClear
              onChange={(v) => setFilter('status', v)}
              options={Object.entries(STATUS_LABELS).map(([k, v]) => ({
                value: k,
                label: v,
              }))}
            />
          </Col>
          <Col xs={24} sm={12} md={5}>
            <Select
              placeholder="Gerente"
              style={{ width: '100%' }}
              allowClear
              showSearch
              filterOption={(input, opt) =>
                opt.label.toLowerCase().includes(input.toLowerCase())
              }
              onChange={(v) => setFilter('gerenteId', v)}
              options={gerentes.map((m) => ({ value: m.id, label: m.nome }))}
            />
          </Col>
          <Col xs={24} sm={12} md={8}>
            <RangePicker
              style={{ width: '100%' }}
              placeholder={['Início de', 'Início até']}
              format="DD/MM/YYYY"
              onChange={(dates) => {
                if (dates) {
                  setFilter('dataInicioMin', dates[0]?.format('YYYY-MM-DD'))
                  setFilter('dataInicioMax', dates[1]?.format('YYYY-MM-DD'))
                } else {
                  setFilter('dataInicioMin', null)
                  setFilter('dataInicioMax', null)
                }
              }}
            />
          </Col>
        </Row>
      </Card>

      <Card>
        <ProjectTable
          page={data}
          loading={isLoading}
          onNavigate={navigate}
          onDelete={handleDelete}
          onPageChange={setPagination}
        />
      </Card>
    </div>
  )
}
