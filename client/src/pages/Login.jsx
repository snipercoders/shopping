// client/src/pages/Login.jsx - WITH LANGUAGE TOGGLE

import React, { useState } from 'react'
import { FaRegEyeSlash, FaRegEye } from "react-icons/fa6";
import { MdLanguage } from "react-icons/md";
import toast from 'react-hot-toast';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import AxiosToastError from '../utils/AxiosToastError';
import { Link, useNavigate } from 'react-router-dom';
import fetchUserDetails from '../utils/fetchUserDetails';
import { useDispatch } from 'react-redux';
import { setUserDetails } from '../store/userSlice';

const Login = () => {
    const [data, setData] = useState({
        emailOrMobile: "",
        password: "",
    })
    const [showPassword, setShowPassword] = useState(false)
    const [language, setLanguage] = useState('en') // 'en' or 'hi'
    const navigate = useNavigate()
    const dispatch = useDispatch()

    // Language content
    const content = {
        en: {
            appName: "DUGILO",
            tagline: "Udhampur's Own App",
            loginTitle: "Login",
            loginSubtitle: "Login with mobile number or email",
            emailOrMobileLabel: "Mobile Number or Email",
            emailOrMobilePlaceholder: "9876543210 or email@gmail.com",
            mobileDetected: "✅ Mobile Number",
            emailDetected: "✅ Email",
            enterEmailOrMobile: "Enter mobile number or email",
            passwordLabel: "Password",
            passwordPlaceholder: "Enter your password",
            forgotPassword: "Forgot password?",
            loginButton: "Login 🚀",
            fillAllFields: "Fill all fields",
            newUser: "New user?",
            createAccount: "Create Account",
            helpTitle: "Need help with login?",
            callUs: "Call us:",
            testAccountsTitle: "Test Accounts (Dev Only):",
            customer: "Customer",
            admin: "Admin"
        },
        hi: {
            appName: "DUGILO",
            tagline: "Udhampur का अपना ऐप",
            loginTitle: "लॉगिन करें",
            loginSubtitle: "मोबाइल नंबर या ईमेल से लॉगिन करें",
            emailOrMobileLabel: "मोबाइल नंबर या ईमेल",
            emailOrMobilePlaceholder: "9876543210 या email@gmail.com",
            mobileDetected: "✅ मोबाइल नंबर",
            emailDetected: "✅ ईमेल",
            enterEmailOrMobile: "मोबाइल नंबर या ईमेल डालें",
            passwordLabel: "पासवर्ड",
            passwordPlaceholder: "अपना पासवर्ड डालें",
            forgotPassword: "पासवर्ड भूल गए?",
            loginButton: "लॉगिन करें 🚀",
            fillAllFields: "सभी जानकारी भरें",
            newUser: "नया यूज़र हैं?",
            createAccount: "अकाउंट बनाएं",
            helpTitle: "लॉगिन में दिक्कत?",
            callUs: "हमें कॉल करें:",
            testAccountsTitle: "टेस्ट अकाउंट्स (डेव के लिए):",
            customer: "ग्राहक",
            admin: "एडमिन"
        }
    }

    const t = content[language] // Current language content

    const handleChange = (e) => {
        const { name, value } = e.target
        setData((preve) => {
            return {
                ...preve,
                [name]: value
            }
        })
    }

    const valideValue = Object.values(data).every(el => el)

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'hi' : 'en')
    }

    const handleSubmit = async(e) => {
        e.preventDefault()

        try {
            // Detect if input is mobile or email
            const isMobile = /^[0-9]{10}$/.test(data.emailOrMobile)
            
            const loginData = {
                password: data.password
            }

            // Send appropriate field to backend
            if(isMobile) {
                loginData.mobile = data.emailOrMobile
            } else {
                loginData.email = data.emailOrMobile
            }

            const response = await Axios({
                ...SummaryApi.login,
                data : loginData
            })
            
            if(response.data.error) {
                toast.error(response.data.message)
            }

            if(response.data.success) {
                toast.success(language === 'en' ? "✅ Login Successful!" : "✅ लॉगिन सफल!")
                
                // Save tokens
                localStorage.setItem('accesstoken', response.data.data.accesstoken)
                localStorage.setItem('refreshToken', response.data.data.refreshToken)

                // Fetch user details
                const userDetails = await fetchUserDetails()
                dispatch(setUserDetails(userDetails.data))

                // Reset form
                setData({
                    emailOrMobile : "",
                    password : "",
                })

                // Navigate based on role
                const role = userDetails.data.role
                
                if(role === 'ADMIN' || role === 'SUPERADMIN') {
                    navigate("/admin")
                } else if(role === 'SHOPKEEPER') {
                    navigate("/shopkeeper/dashboard")
                } else if(role === 'RIDER') {
                    navigate("/rider/dashboard")
                } else {
                    navigate("/")
                }
            }

        } catch (error) {
            AxiosToastError(error)
        }
    }

    return (
        <section className='w-full container mx-auto px-2'>
            <div className='bg-white my-4 w-full max-w-lg mx-auto rounded p-7 shadow-lg'>
                {/* DUGILO Branding with Language Toggle */}
                <div className='text-center mb-6 relative'>
                    <h1 className='text-3xl font-bold text-green-700'>{t.appName}</h1>
                    <p className='text-gray-600 mt-2'>{t.tagline}</p>
                    
                    {/* Language Toggle Button */}
                    <button
                        onClick={toggleLanguage}
                        className='absolute top-0 right-0 flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200'
                        title={language === 'en' ? 'Switch to Hindi' : 'Switch to English'}
                    >
                        <MdLanguage size={20} className='text-gray-700' />
                        <span className='text-sm font-medium text-gray-700'>
                            {language === 'en' ? 'हिं' : 'EN'}
                        </span>
                    </button>
                </div>

                <p className='text-xl font-semibold mb-2'>{t.loginTitle}</p>
                <p className='text-sm text-gray-500 mb-4'>{t.loginSubtitle}</p>

                <form className='grid gap-4 py-4' onSubmit={handleSubmit}>
                    {/* Email or Mobile Field */}
                    <div className='grid gap-1'>
                        <label htmlFor='emailOrMobile' className='font-medium'>
                            {t.emailOrMobileLabel}
                        </label>
                        <input
                            type='text'
                            id='emailOrMobile'
                            autoFocus
                            className='bg-blue-50 p-3 border-2 rounded-lg outline-none focus:border-green-500 text-lg'
                            name='emailOrMobile'
                            value={data.emailOrMobile}
                            onChange={handleChange}
                            placeholder={t.emailOrMobilePlaceholder}
                            required
                        />
                        <p className='text-xs text-gray-500'>
                            {/^[0-9]+$/.test(data.emailOrMobile) && data.emailOrMobile.length === 10 
                                ? t.mobileDetected
                                : data.emailOrMobile.includes('@') 
                                    ? t.emailDetected
                                    : t.enterEmailOrMobile
                            }
                        </p>
                    </div>

                    {/* Password Field */}
                    <div className='grid gap-1'>
                        <label htmlFor='password' className='font-medium'>{t.passwordLabel}</label>
                        <div className='bg-blue-50 p-3 border-2 rounded-lg flex items-center focus-within:border-green-500'>
                            <input
                                type={showPassword ? "text" : "password"}
                                id='password'
                                className='w-full outline-none bg-transparent text-lg'
                                name='password'
                                value={data.password}
                                onChange={handleChange}
                                placeholder={t.passwordPlaceholder}
                                required
                            />
                            <div 
                                onClick={() => setShowPassword(preve => !preve)} 
                                className='cursor-pointer text-gray-600 hover:text-gray-800'
                            >
                                {showPassword ? <FaRegEye size={20} /> : <FaRegEyeSlash size={20} />}
                            </div>
                        </div>
                        <Link 
                            to={"/forgot-password"} 
                            className='block ml-auto hover:text-green-700 text-sm font-medium mt-1'
                        >
                            {t.forgotPassword}
                        </Link>
                    </div>
    
                    {/* Submit Button */}
                    <button 
                        disabled={!valideValue} 
                        className={`${
                            valideValue 
                                ? "bg-green-700 hover:bg-green-800 active:scale-95" 
                                : "bg-gray-400 cursor-not-allowed"
                        } text-white py-3 rounded-lg font-semibold text-lg my-3 tracking-wide transition-all duration-200 shadow-md`}
                    >
                        {valideValue ? t.loginButton : t.fillAllFields}
                    </button>
                </form>

                {/* Register Link */}
                <p className='text-center text-gray-600'>
                    {t.newUser} {' '}
                    <Link 
                        to={"/register"} 
                        className='font-semibold text-green-700 hover:text-green-800 hover:underline'
                    >
                        {t.createAccount}
                    </Link>
                </p>

                {/* Help Section */}
                <div className='mt-6 p-4 bg-blue-50 rounded-lg'>
                    <p className='text-sm text-gray-700'>
                        <span className='font-semibold'>{t.helpTitle}</span>
                        <br />
                        {t.callUs} <a href='tel:+917006377796' className='text-green-700 font-medium'>+91 7006377796</a>
                    </p>
                </div>

                {/* For testing - remove in production */}
                <div className='mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded text-xs'>
                    <p className='font-semibold text-yellow-800'>{t.testAccountsTitle}</p>
                    <p className='text-yellow-700'>{t.customer}: 9876543210 / test123</p>
                    <p className='text-yellow-700'>{t.admin}: admin@dugilo.com / admin123</p>
                </div>
            </div>
        </section>
    )
}

export default Login