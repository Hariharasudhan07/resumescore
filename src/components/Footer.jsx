import { Link } from 'react-router-dom'
import { FiFileText, FiMail, FiGithub, FiTwitter, FiLinkedin } from 'react-icons/fi'

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold text-xl">
                RS
              </div>
              <span className="ml-2 text-xl font-semibold text-gray-900">ResumeScore</span>
            </div>
            <p className="mt-4 text-gray-600 max-w-md">
              AI-powered resume screening platform that helps HR teams evaluate candidates efficiently using advanced language models.
            </p>
            <div className="mt-6 flex space-x-4">
              <SocialLink icon={<FiTwitter />} href="#" />
              <SocialLink icon={<FiLinkedin />} href="#" />
              <SocialLink icon={<FiGithub />} href="#" />
              <SocialLink icon={<FiMail />} href="#" />
            </div>
          </div>
          
          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 tracking-wider uppercase">Product</h3>
            <ul className="mt-4 space-y-3">
              <FooterLink to="/features">Features</FooterLink>
              <FooterLink to="/pricing">Pricing</FooterLink>
              <FooterLink to="/demo">Request Demo</FooterLink>
              <FooterLink to="/guides">Guides</FooterLink>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-500 tracking-wider uppercase">Company</h3>
            <ul className="mt-4 space-y-3">
              <FooterLink to="/about">About</FooterLink>
              <FooterLink to="/blog">Blog</FooterLink>
              <FooterLink to="/careers">Careers</FooterLink>
              <FooterLink to="/contact">Contact</FooterLink>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} ResumeScore. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <FooterLink to="/privacy" small>Privacy Policy</FooterLink>
            <FooterLink to="/terms" small>Terms of Service</FooterLink>
            <FooterLink to="/cookies" small>Cookie Policy</FooterLink>
          </div>
        </div>
      </div>
    </footer>
  )
}

const FooterLink = ({ to, children, small = false }) => {
  return (
    <li>
      <Link 
        to={to} 
        className={`${small ? 'text-sm' : 'text-base'} text-gray-600 hover:text-primary-600 transition-colors duration-200`}
      >
        {children}
      </Link>
    </li>
  )
}

const SocialLink = ({ icon, href }) => {
  return (
    <a 
      href={href} 
      className="text-gray-500 hover:text-primary-600 transition-colors duration-200"
      target="_blank" 
      rel="noopener noreferrer"
    >
      <span className="sr-only">Social media</span>
      {icon}
    </a>
  )
}

export default Footer
