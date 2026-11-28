import { useEffect } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'

const About = () => {
  const router = useRouter()

  useEffect(() => {
    router.replace('/#about')
  }, [router])

  return (
    <Head>
      <title>Sizwe Mnothoza | About</title>
      <meta httpEquiv="refresh" content="0;url=/#about" />
    </Head>
  )
}

export default About
