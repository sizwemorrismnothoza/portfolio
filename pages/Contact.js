import { useEffect } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'

const Contact = () => {
  const router = useRouter()

  useEffect(() => {
    router.replace('/#contact')
  }, [router])

  return (
    <Head>
      <title>Sizwe Mnothoza | Contact</title>
      <meta httpEquiv="refresh" content="0;url=/#contact" />
    </Head>
  )
}

export default Contact
