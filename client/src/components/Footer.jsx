//src/components/Footer.jsx
import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear(); // This will automatically get the current year
  
  return (
    <footer className='border-t'>
        <div className='container mx-auto p-4 text-center flex flex-col lg:flex-row lg:justify-between gap-2'>
            <p>© All Rights Reserved {currentYear}.</p>

            {/* <div className='flex items-center gap-4 justify-center text-2xl'>
                <a 
                  href='https://www.facebook.com/snipercoders' 
                  target='_blank' 
                  rel='noopener noreferrer'
                  className='hover:text-primary-100'
                >
                    <FaFacebook/>
                </a>
                <a 
                  href='https://www.instagram.com/snipercoders' 
                  target='_blank' 
                  rel='noopener noreferrer'
                  className='hover:text-primary-100'
                >
                    <FaInstagram/>
                </a>
                <a 
                  href='https://www.linkedin.com/company/snipercoders' 
                  target='_blank' 
                  rel='noopener noreferrer'
                  className='hover:text-primary-100'
                >
                    <FaLinkedin/>
                </a>
            </div> */}
            
            {/** Optional: Add SniperCoders attribution link */}
            <div className='mt-2 lg:mt-0'>
                <p className='text-sm text-gray-600'>
                    Developed by{' '}
                    <a 
                      href='https://snipercoders.com' 
                      target='_blank' 
                      rel='noopener noreferrer'
                      className='text-green-700 hover:text-green-800 font-medium'
                    >
                        SniperCoders
                    </a>
                </p>
            </div>
        </div>
    </footer>
  )
}

export default Footer