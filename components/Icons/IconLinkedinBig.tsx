import { IconWrapper } from './IconWrapper'
import classnames from 'classnames'

interface IconLinkedinBigProps {
  additionalStyles?: string
  fill?: string
}

export const IconLinkedinBig = ({
  additionalStyles,
  fill = '#ffffff',
}: IconLinkedinBigProps) => {
  return (
    <IconWrapper
      className={additionalStyles ?? classnames(additionalStyles)}
      width="35"
      height="35"
      viewBox="0 0 35 35"
      fill={fill}
      title="Icon/Linkedin"
    >
      <g fill="none" fillRule="evenodd">
        <g fill="#8B7218" fillRule="nonzero">
          <g>
            <g>
              <g>
                <path
                  d="M34.991 35v-.001H35V22.19c0-6.266-1.352-11.092-8.694-11.092-3.53 0-5.898 1.932-6.865 3.764h-.102v-3.18h-6.961V35h7.249V23.453c0-3.04.577-5.979 4.35-5.979 3.718 0 3.773 3.47 3.773 6.174V35h7.241zM.64 11.738L7.896 11.738 7.896 35 .64 35zM4.162 0C1.864 0 0 1.903 0 4.248c0 2.346 1.864 4.289 4.162 4.289 2.297 0 4.161-1.943 4.161-4.289C8.322 1.903 6.458 0 4.162 0z"
                  transform="translate(-887 -4201) translate(0 4094) translate(718 58) translate(169 49)"
                />
              </g>
            </g>
          </g>
        </g>
      </g>
    </IconWrapper>
  )
}
