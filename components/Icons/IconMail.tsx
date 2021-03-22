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
        <g fill="#8B7218" fillRule="nonzero">
          <g>
            <g>
              <g>
                <g>
                  <path
                    d="M34.693 1.81L24.138 12.37l10.555 10.561c.191-.402.307-.846.307-1.32V3.13c0-.474-.116-.918-.307-1.32zM31.876 0H3.124C2.652 0 2.21.12 1.81.316l13.522 13.847c1.196 1.23 3.14 1.23 4.336 0L33.19.316C32.79.12 32.348 0 31.876 0zM.307 1.81C.116 2.212 0 2.656 0 3.13v18.481c0 .475.116.919.307 1.32l10.555-10.56L.307 1.81z"
                    transform="translate(-473 -4207) translate(0 4094) translate(300 58) translate(93 55) translate(80)"
                  />
                  <path
                    d="M22.61 13.88l-1.497 1.502c-1.992 2-5.234 2-7.226 0L12.39 13.88 1.81 24.433c.4.192.842.308 1.314.308h28.752c.472 0 .914-.116 1.314-.308L22.61 13.879z"
                    transform="translate(-473 -4207) translate(0 4094) translate(300 58) translate(93 55) translate(80)"
                  />
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </IconWrapper>
  )
}
