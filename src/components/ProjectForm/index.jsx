import { useEffect } from 'react'
import {
  Form,
  Input,
  InputNumber,
  DatePicker,
  Select,
  Button,
  Space,
  Row,
  Col,
} from 'antd'
import { SaveOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'

const { TextArea } = Input

export default function ProjectForm({ initialValues, gerentes, onSubmit, onCancel, loading }) {
  const [form] = Form.useForm()

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue({
        ...initialValues,
        dataInicio: initialValues.dataInicio ? dayjs(initialValues.dataInicio) : null,
        previsaoTermino: initialValues.previsaoTermino
          ? dayjs(initialValues.previsaoTermino)
          : null,
        dataRealTermino: initialValues.dataRealTermino
          ? dayjs(initialValues.dataRealTermino)
          : null,
      })
    } else {
      form.resetFields()
    }
  }, [initialValues, form])

  const handleFinish = (values) => {
    onSubmit({
      ...values,
      dataInicio: values.dataInicio?.format('YYYY-MM-DD'),
      previsaoTermino: values.previsaoTermino?.format('YYYY-MM-DD'),
      dataRealTermino: values.dataRealTermino?.format('YYYY-MM-DD') || null,
    })
  }

  return (
    <Form form={form} layout="vertical" onFinish={handleFinish} requiredMark="optional">
      <Row gutter={16}>
        <Col xs={24} md={16}>
          <Form.Item
            name="nome"
            label="Nome do Projeto"
            rules={[
              { required: true, message: 'Informe o nome' },
              { max: 255, message: 'Máximo de 255 caracteres' },
            ]}
          >
            <Input placeholder="Ex: Sistema de Gestão de Clientes" />
          </Form.Item>
        </Col>
        <Col xs={24} md={8}>
          <Form.Item
            name="gerenteId"
            label="Gerente"
            rules={[{ required: true, message: 'Selecione o gerente' }]}
          >
            <Select
              placeholder="Selecione"
              showSearch
              filterOption={(input, opt) =>
                opt.label.toLowerCase().includes(input.toLowerCase())
              }
              options={(gerentes || []).map((m) => ({ value: m.id, label: m.nome }))}
            />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} sm={8}>
          <Form.Item
            name="dataInicio"
            label="Data de Início"
            rules={[{ required: true, message: 'Informe a data de início' }]}
          >
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
          </Form.Item>
        </Col>
        <Col xs={24} sm={8}>
          <Form.Item
            name="previsaoTermino"
            label="Previsão de Término"
            rules={[{ required: true, message: 'Informe a previsão de término' }]}
          >
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
          </Form.Item>
        </Col>
        <Col xs={24} sm={8}>
          <Form.Item name="dataRealTermino" label="Data Real de Término">
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} sm={12}>
          <Form.Item
            name="orcamentoTotal"
            label="Orçamento Total (R$)"
            rules={[
              { required: true, message: 'Informe o orçamento' },
              { type: 'number', min: 0.01, message: 'Deve ser maior que zero' },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="0.00"
              min={0.01}
              step={1000}
              precision={2}
              prefix="R$"
            />
          </Form.Item>
        </Col>
      </Row>

      <Form.Item name="descricao" label="Descrição">
        <TextArea
          rows={4}
          maxLength={2000}
          showCount
          placeholder="Descreva o projeto..."
        />
      </Form.Item>

      <Form.Item style={{ marginBottom: 0 }}>
        <Space>
          <Button
            type="primary"
            htmlType="submit"
            icon={<SaveOutlined />}
            loading={loading}
          >
            Salvar
          </Button>
          <Button onClick={onCancel}>Cancelar</Button>
        </Space>
      </Form.Item>
    </Form>
  )
}
