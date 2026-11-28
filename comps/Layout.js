import Footer from './Footer'
import Navbar from './Navbar'

const Layout = ({ children }) => {
  return (
    <div className="site">
      <Navbar />
      <main className="site-main">{children}</main>
      <Footer />
    </div>
  )
}

export default Layout
