import Head from 'next/head'
import styles from '../styles/Home.module.css'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Head>
        <title>Sizwe Mnothoza | Full Stack Developer</title>
        <meta
          name="description"
          content="Full Stack Developer in Centurion, Gauteng — React, Angular, Node, and Java."
        />
      </Head>
      <div>
        <p className={styles.title}>Sizwe Mnothoza</p>
        <p className={styles.text}>
          React | Angular | Node | Java Full Stack Developer based in Centurion,
          Gauteng. I build clean, scalable, user-centered applications across
          the stack.
        </p>
        <Link href="/projects/">
          <a className={styles.btn}>View Projects</a>
        </Link>
      </div>
    </>
  )
}
