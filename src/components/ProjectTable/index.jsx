import { Table, Space, Button, Popconfirm } from 'antd'
import { EyeOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import StatusBadge from '../ui/StatusBadge'
import RiskBadge from '../ui/RiskBadge'
import { NON_DELETABLE_STATUSES } from '../../utils/constants'
import { formatDate, formatCurrency } from '../../utils/formatters'

export default function ProjectTable({ page, loading, onNavigate, onDelete, onPageChange }) {
  const columns = [
    {
      title: 'Nome',
      dataIndex: 'nome',
      key: 'nome',
      render: (text, record) => (
        <a onClick={() => onNavigate(`/projetos/${record.id}`)}>{text}</a>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (s) => <StatusBadge status={s} />,
    },
    {
      title: 'Risco',
      dataIndex: 'nivelRisco',
      key: 'nivelRisco',
      render: (r) => <RiskBadge risk={r} />,
    },
    {
      title: 'Gerente',
      dataIndex: 'gerenteNome',
      key: 'gerenteNome',
    },
    {
      title: 'Início',
      dataIndex: 'dataInicio',
      key: 'dataInicio',
      render: formatDate,
    },
    {
      title: 'Previsão Término',
      dataIndex: 'previsaoTermino',
      key: 'previsaoTermino',
      render: formatDate,
    },
    {
      title: 'Orçamento',
      dataIndex: 'orcamentoTotal',
      key: 'orcamentoTotal',
      align: 'right',
      render: formatCurrency,
    },
    {
      title: 'Membros',
      dataIndex: 'quantidadeMembros',
      key: 'quantidadeMembros',
      align: 'center',
    },
    {
      title: 'Ações',
      key: 'actions',
      fixed: 'right',
      width: 120,
      render: (_, record) => {
        const canDelete = !NON_DELETABLE_STATUSES.includes(record.status)
        return (
          <Space size={4}>
            <Button
              size="small"
              icon={<EyeOutlined />}
              onClick={() => onNavigate(`/projetos/${record.id}`)}
            />
            <Button
              size="small"
              icon={<EditOutlined />}
              onClick={() => onNavigate(`/projetos/${record.id}/editar`)}
            />
            <Popconfirm
              title="Excluir projeto?"
              description="Esta ação não pode ser desfeita."
              onConfirm={() => onDelete(record.id)}
              okText="Sim"
              cancelText="Não"
              disabled={!canDelete}
            >
              <Button
                size="small"
                danger
                icon={<DeleteOutlined />}
                disabled={!canDelete}
              />
            </Popconfirm>
          </Space>
        )
      },
    },
  ]

  return (
    <Table
      rowKey="id"
      dataSource={page?.content || []}
      columns={columns}
      loading={loading}
      scroll={{ x: 1000 }}
      pagination={{
        current: (page?.number ?? 0) + 1,
        pageSize: page?.size ?? 10,
        total: page?.totalElements ?? 0,
        showSizeChanger: true,
        showTotal: (total) => `${total} projeto(s)`,
        pageSizeOptions: ['10', '20', '50'],
      }}
      onChange={(pag) =>
        onPageChange({ page: pag.current - 1, size: pag.pageSize })
      }
    />
  )
}
