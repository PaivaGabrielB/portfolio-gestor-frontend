import { Tag } from 'antd'
import { STATUS_LABELS, STATUS_COLORS } from '../../utils/constants'

export default function StatusBadge({ status }) {
  return (
    <Tag color={STATUS_COLORS[status]}>
      {STATUS_LABELS[status] || status}
    </Tag>
  )
}
