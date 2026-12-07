import { Box, Link } from '@chakra-ui/react'
import { Outlet } from 'react-router-dom'

export function MainLayout() {
  return (
    <>
      <Link
        href="#content"
        position="absolute"
        left={4}
        top={4}
        zIndex={200}
        px={4}
        py={2}
        bg="brand.500"
        color="white"
        fontWeight="600"
        borderRadius="md"
        transform="translateY(-200%)"
        _focus={{
          transform: 'translateY(0)',
          outline: '2px solid',
          outlineColor: 'brand.400',
          outlineOffset: '2px',
        }}
      >
        Skip to content
      </Link>
      <Box as="main" id="content">
        <Outlet />
      </Box>
    </>
  )
}
