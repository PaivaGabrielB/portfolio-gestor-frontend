import { Tag } from 'antd'
import { RISK_LABELS, RISK_COLORS } from '../../utils/constants'

export default function RiskBadge({ risk }) {
  return (
    <Tag color={RISK_COLORS[risk]}>
      {RISK_LABELS[risk] || risk}
    </Tag>
  )
}
