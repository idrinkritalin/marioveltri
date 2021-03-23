import { IconWrapper } from './IconWrapper'
import classnames from 'classnames'

interface IconMailProps {
  additionalStyles?: string
  fill?: string
}

export const IconMail = ({
  additionalStyles,
  fill = '#ffffff',
}: IconMailProps) => {
  return (
    <IconWrapper
      className={additionalStyles ?? classnames(additionalStyles)}
      width="35"
      height="35"
      viewBox="0 0 35 35"
      fill={fill}
      title="Icon/Mail"
    >
      <g fill="none" fillRule="evenodd">
        <g>
          <path
            fill="#8B7218"
            fillRule="nonzero"
            d="M34.693 6.81L24.138 17.37l10.555 10.561c.191-.402.307-.846.307-1.32V8.13c0-.474-.116-.918-.307-1.32zM31.876 5H3.124c-.472 0-.914.12-1.314.316l13.522 13.847c1.196 1.23 3.14 1.23 4.336 0L33.19 5.316C32.79 5.12 32.348 5 31.876 5zM.307 6.81C.116 7.212 0 7.656 0 8.13v18.481c0 .475.116.919.307 1.32l10.555-10.56L.307 6.81z"
          />
          <path
            fill="#8B7218"
            fillRule="nonzero"
            d="M22.61 18.88l-1.497 1.502c-1.992 2-5.234 2-7.226 0L12.39 18.88 1.81 29.433c.4.192.842.308 1.314.308h28.752c.472 0 .914-.116 1.314-.308L22.61 18.879z"
          />
        </g>
      </g>
    </IconWrapper>
  )
}
