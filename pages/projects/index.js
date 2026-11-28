import { useEffect } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'

const Projects = () => {
  const router = useRouter()

  useEffect(() => {
    router.replace('/#projects')
  }, [router])

  return (
    <Head>
      <title>Sizwe Mnothoza | Projects</title>
      <meta httpEquiv="refresh" content="0;url=/#projects" />
    </Head>
  )
}

export default Projects
