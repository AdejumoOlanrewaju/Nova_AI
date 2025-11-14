import { useState } from "react"
import { BiMenu } from "react-icons/bi"
import { Link } from "react-router-dom"

const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false)
    const handleToggle = () => {
        setMobileOpen(prev => !prev)
        console.log(mobileOpen)
    }
    return (
        <nav className="bg-black sticky top-0 h-20 px-2 flex items-center navbar border-b-gray-500 border-b z-50">
            <div className="flex justify-between items-center mx-auto container text-white">
                <Link to="/">
                    <div className="logo">Nova_AI</div>

                </Link>
                <ul className="ps-0 hidden md:flex gap-9">
                    <li><Link to="/" className="text-white hover:text-[var(--secondary-clr-2)]">Home</Link></li>
                    <li><Link to="/about" className="text-white hover:text-[var(--secondary-clr-2)]">About</Link></li>
                    <li><Link to="/contact" className="text-white hover:text-[var(--secondary-clr-2)]">Contact Us</Link></li>
                    <li><Link to="/policy" className="text-white hover:text-[var(--secondary-clr-2)]">Privacy Policy</Link></li>
                </ul>
                <div className="flex gap-2 items-center">

                    <a href="" className="gs-cta">Get Started</a>

                    <button onClick={handleToggle} className="block md:hidden py-1 px-2">
                        <BiMenu className="text-4xl" />
                    </button>
                </div>
            </div>


            <div className={`mobile-links-container fixed top-20 right-0 w-[300px] h-screen bg-white z-50 py-8 px-5 transition-all duration-300  ${mobileOpen ? 'translate-x-0' : 'translate-x-full'} ` }>
                <ul className="ps-0 flex flex-col md:hidden gap-9">
                    <li onClick={handleToggle}><Link to="/" className="text-black text-xl hover:text-[var(--secondary-clr-2)]">Home</Link></li>
                    <li onClick={handleToggle}><Link to="/about" className="text-black text-xl hover:text-[var(--secondary-clr-2)]">About</Link></li>
                    <li onClick={handleToggle}><Link to="/contact" className="text-black text-xl hover:text-[var(--secondary-clr-2)]">Contact Us</Link></li>
                    <li onClick={handleToggle}><Link to="/policy" className="text-black text-xl hover:text-[var(--secondary-clr-2)]">Privacy Policy</Link></li>
                </ul>
            </div>
        </nav>
    )
}

export default Navbar