import Link from 'next/link'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { useEffect } from 'react'

const NotFound = () => {
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/')
    }, 3000)
    return () => clearTimeout(timer)
  }, [router])

  return (
    <>
      <Head>
        <title>Sizwe Mnothoza | Page not found</title>
      </Head>
      <div className="not-found">
        <h1>Page not found</h1>
        <p>
          Heading home — or{' '}
          <Link href="/">
            <a>go there now</a>
          </Link>
          .
        </p>
      </div>
    </>
  )
}

export default NotFound
