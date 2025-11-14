import { FaTwitter, FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0f0f1a] text-gray-300">
      <div className="mx-auto max-w-[1440px] px-6 py-12 flex flex-wrap  justify-between gap-20">
        {/* Logo / Brand */}
        <div>
          <div className="logo">Nova_AI</div>
          <p className="mt-6 text-sm text-gray-400 lg:max-w-[40ch]">
            Building modern solutions for the web.  
            Fast, sleek, and reliable.
          </p>
        </div>

        {/* Links */}
          <div>
            <h3 className="text-xl font-semibold text-white">Company</h3>
            <ul className="mt-6 space-y-2 text-sm ">
              <li><a href="#" className="text-white hover:text-[#646cff]">About</a></li>
              <li><a href="#" className="text-white hover:text-[#646cff]">Pricing</a></li>
              <li><a href="#" className="text-white hover:text-[#646cff]">Blog</a></li>
              <li><a href="#" className="text-white hover:text-[#646cff]">Careers</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">Support</h3>
            <ul className="mt-6 space-y-2 text-sm ">
              <li><a href="#" className="text-white hover:text-[#646cff]">Help Center</a></li>
              <li><a href="#" className="text-white hover:text-[#646cff]">Terms of Service</a></li>
              <li><a href="#" className="text-white hover:text-[#646cff]">Privacy Policy</a></li>
              <li><a href="#" className="text-white hover:text-[#646cff]">Contact</a></li>
            </ul>
          </div>
        {/* <div className="grid grid-cols-2 gap-16">
        </div> */}

        {/* Socials */}
        <div>
          <h3 className="text-xl font-semibold text-white">Follow Us</h3>
          <div className="flex space-x-4 mt-6 text-xl">
            <a href="#" className="hover:text-white">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-white">
              <FaGithub />
            </a>
            <a href="#" className="hover:text-white">
              <FaLinkedin />
            </a>
            <a href="mailto:hello@yourbrand.com" className="hover:text-white">
              <FaEnvelope />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} YourBrand. All rights reserved.
      </div>
    </footer>
  );
}
