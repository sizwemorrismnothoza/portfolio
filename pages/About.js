import React from 'react'
import Head from 'next/head'

const About = () => {
  return (
    <>
      <Head>
        <title>Sizwe Mnothoza | About</title>
      </Head>
      <div>
        <h1>About</h1>
        <h2>Sizwe Mnothoza</h2>
        <h3>Full Stack Developer · Centurion, Gauteng</h3>
        <p>
          I am a reliable and motivated Full Stack Developer who enjoys working
          both collaboratively and independently. With hands-on experience
          across the entire development stack, I focus on writing clean,
          efficient code and building scalable, user-centered applications.
        </p>
        <p>
          I am passionate about continuously learning new technologies,
          refining frontend and backend skills, and sharing knowledge with
          others. I thrive in dynamic environments where I can help solve
          real-world problems through technology.
        </p>

        <h3>Experience</h3>
        <ul>
          <li>
            <strong>Full Stack Developer</strong> — Falcorp Technologies (Feb
            2025 – Present). Angular UIs, Node.js/Express APIs, PostgreSQL,
            AWS (EC2, S3, Lambda, RDS), auth, Git/Bitbucket, and CI/CD.
          </li>
          <li>
            <strong>Full Stack Developer</strong> — Muluma Management Consulting
            Group (May 2023 – Feb 2025)
          </li>
          <li>
            <strong>Full Stack Developer</strong> — Basic Code (Feb 2020 – Apr
            2023)
          </li>
          <li>
            <strong>Software Test Engineer</strong> — Absa Group (Feb 2018 – Jun
            2018). Requirements review, Selenium test scripts, regression, JIRA
            bug tracking.
          </li>
          <li>
            <strong>Full Stack Developer</strong> — Reverside (Apr 2017 – Jun
            2018). HTML/CSS/JavaScript, AngularJS, Bootstrap, Java, Spring Boot,
            Hibernate, SQL.
          </li>
        </ul>

        <h3>Education &amp; certifications</h3>
        <ul>
          <li>
            HyperionDev — Full Stack Web Development bootcamp (2022), MERN stack
            (React, Next.js, Node.js, Express, MongoDB)
          </li>
          <li>
            CTI Education Group — Diploma, Information Technology (2016 – 2017)
          </li>
          <li>ISTQB — Software Testing certification (2018)</li>
          <li>LinkedIn Learning — Angular Essential Training; Angular: Building Large Applications (2025)</li>
        </ul>

        <h3>Core stack</h3>
        <p>
          React, Angular, Next.js, Node.js, Express, Java, Spring Boot,
          PostgreSQL, MongoDB, AWS, Git, CI/CD
        </p>
      </div>
    </>
  )
}

export default About
