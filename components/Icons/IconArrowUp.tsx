import { IconWrapper } from './IconWrapper'
import classnames from 'classnames'

interface IconArrowUpProps {
  additionalStyles?: string
  fill?: string
}

export const IconArrowUp = ({
  additionalStyles,
  fill = '#ffffff',
}: IconArrowUpProps) => {
  return (
    <IconWrapper
      className={additionalStyles ?? classnames(additionalStyles)}
      width="50"
      height="50"
      viewBox="0 0 50 50"
      fill={fill}
      title="Icon/ArrowUp"
    >
      <path
        fill="#FFF"
        fillRule="nonzero"
        d="M37.826 19L27.072 29.773 16.319 19 13 22.325 27.072 36.423 41.144 22.325z"
        transform="rotate(-180 27.072 27.711)"
      />
    </IconWrapper>
  )
}
