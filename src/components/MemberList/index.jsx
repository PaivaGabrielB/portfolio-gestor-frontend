import { useState } from 'react'
import { List, Avatar, Button, Modal, Select, Popconfirm, Typography, App } from 'antd'
import { UserAddOutlined, UserDeleteOutlined } from '@ant-design/icons'
import { useProjectMembers, useAddProjectMember, useRemoveProjectMember } from '../../hooks/useProjects'
import { useMembers } from '../../hooks/useMembers'
import { TERMINAL_STATUSES } from '../../utils/constants'

const { Text } = Typography

export default function MemberList({ projectId, projectStatus }) {
  const { message } = App.useApp()
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedId, setSelectedId] = useState(null)

  const { data: members = [] } = useProjectMembers(projectId)
  const { data: allMembers = [] } = useMembers()

  const addMutation = useAddProjectMember(projectId)
  const removeMutation = useRemoveProjectMember(projectId)

  const isTerminal = TERMINAL_STATUSES.includes(projectStatus)
  const atCapacity = members.length >= 10

  const available = allMembers.filter(
    (m) =>
      m.atribuicao === 'funcionário' &&
      !members.some((pm) => pm.id === m.id)
  )

  const handleAdd = async () => {
    if (!selectedId) return
    try {
      await addMutation.mutateAsync(selectedId)
      message.success('Membro adicionado')
      setModalOpen(false)
      setSelectedId(null)
    } catch (err) {
      message.error(err.message)
    }
  }

  const handleRemove = async (membroId) => {
    try {
      await removeMutation.mutateAsync(membroId)
      message.success('Membro removido')
    } catch (err) {
      message.error(err.message)
    }
  }

  return (
    <>
      {!isTerminal && !atCapacity && (
        <Button
          size="small"
          icon={<UserAddOutlined />}
          onClick={() => setModalOpen(true)}
          style={{ marginBottom: 12 }}
        >
          Adicionar membro
        </Button>
      )}

      <List
        dataSource={members}
        locale={{ emptyText: 'Nenhum membro alocado' }}
        renderItem={(m) => (
          <List.Item
            actions={
              !isTerminal
                ? [
                    <Popconfirm
                      key="rm"
                      title="Remover este membro?"
                      onConfirm={() => handleRemove(m.id)}
                      okText="Sim"
                      cancelText="Não"
                    >
                      <Button
                        size="small"
                        danger
                        icon={<UserDeleteOutlined />}
                        loading={removeMutation.isPending}
                      />
                    </Popconfirm>,
                  ]
                : []
            }
          >
            <List.Item.Meta
              avatar={<Avatar>{m.nome[0].toUpperCase()}</Avatar>}
              title={m.nome}
              description={m.atribuicao}
            />
          </List.Item>
        )}
      />

      <Modal
        title="Adicionar membro ao projeto"
        open={modalOpen}
        onOk={handleAdd}
        onCancel={() => {
          setModalOpen(false)
          setSelectedId(null)
        }}
        okText="Adicionar"
        cancelText="Cancelar"
        confirmLoading={addMutation.isPending}
      >
        <Select
          style={{ width: '100%' }}
          placeholder="Selecione um funcionário"
          value={selectedId}
          onChange={setSelectedId}
          showSearch
          filterOption={(input, opt) =>
            opt.label.toLowerCase().includes(input.toLowerCase())
          }
          options={available.map((m) => ({ value: m.id, label: m.nome }))}
        />
        {available.length === 0 && (
          <Text type="secondary" style={{ display: 'block', marginTop: 8 }}>
            Nenhum funcionário disponível para adicionar.
          </Text>
        )}
      </Modal>
    </>
  )
}
