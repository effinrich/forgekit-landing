import { Text, type TextProps } from '@chakra-ui/react'
import { forwardRef } from 'react'

export interface GradientTextProps extends TextProps {
  /** Gradient variant */
  variant?: 'primary' | 'accent' | 'rainbow'
}

const gradients = {
  primary: 'linear-gradient(135deg, #FF7A38 0%, #F65A1A 50%, #E04A0F 100%)',
  accent: 'linear-gradient(135deg, #FF9A6B 0%, #FF7A38 50%, #F65A1A 100%)',
  rainbow: 'linear-gradient(135deg, #F65A1A 0%, #FF7A38 50%, #4FB477 100%)',
}

/**
 * Text with gradient color fill for eye-catching headlines
 */
export const GradientText = forwardRef<HTMLParagraphElement, GradientTextProps>(
  ({ variant = 'primary', children, ...props }, ref) => {
    return (
      <Text
        ref={ref}
        as="span"
        bgGradient={gradients[variant]}
        bgClip="text"
        {...props}
      >
        {children}
      </Text>
    )
  }
)

GradientText.displayName = 'GradientText'
