// // client/src/pages/Register.jsx - WITH AUTO-LOGIN AFTER REGISTRATION

// import React, { useState } from 'react'
// import { FaRegEyeSlash, FaRegEye } from "react-icons/fa6";
// import { MdLanguage } from "react-icons/md";
// import { AiOutlineLoading3Quarters } from "react-icons/ai";
// import toast from 'react-hot-toast';
// import Axios from '../utils/Axios';
// import SummaryApi from '../common/SummaryApi';
// import AxiosToastError from '../utils/AxiosToastError';
// import { Link, useNavigate } from 'react-router-dom';
// import fetchUserDetails from '../utils/fetchUserDetails';
// import { useDispatch } from 'react-redux';
// import { setUserDetails } from '../store/userSlice';

// const Register = () => {
//     const [data, setData] = useState({
//         name: "",
//         mobile: "",
//         email: "",
//         password: ""
//     })
//     const [showPassword, setShowPassword] = useState(false)
//     const [language, setLanguage] = useState('en') // 'en' or 'hi'
//     const [loading, setLoading] = useState(false)
//     const navigate = useNavigate()
//     const dispatch = useDispatch()

//     // Language content
//     const content = {
//         en: {
//             appName: "DUGILO",
//             tagline: "Udhampur's Own App",
//             registerTitle: "Create New Account",
//             registerSubtitle: "Fill details in English or Hindi",
//             nameLabel: "Your Name",
//             namePlaceholder: "e.g., Rahul Kumar",
//             mobileLabel: "Mobile Number",
//             mobilePlaceholder: "9876543210",
//             mobileHint: "Enter WhatsApp number (order updates will be sent here)",
//             emailLabel: "Email",
//             emailOptional: "(Optional)",
//             emailPlaceholder: "example@gmail.com",
//             emailHint: "Leave empty if you don't have email",
//             passwordLabel: "Password",
//             passwordPlaceholder: "At least 6 characters",
//             passwordHint: "Choose an easy-to-remember password",
//             createButton: "Create Account 🚀",
//             creatingButton: "Creating Account...",
//             fillAllFields: "Fill all required fields",
//             alreadyHaveAccount: "Already have an account?",
//             loginLink: "Login",
//             helpTitle: "Need help?",
//             whatsappUs: "WhatsApp us:",
//             mobileError: "Please enter 10 digit mobile number",
//             passwordError: "Password must be at least 6 characters",
//             successMessage: "✅ Account created! Logging you in...",
//             loginSuccess: "✅ Welcome to DUGILO!",
//             required: "*",
//             registering: "Registering..."
//         },
//         hi: {
//             appName: "DUGILO",
//             tagline: "Udhampur का अपना ऐप",
//             registerTitle: "नया अकाउंट बनाएं",
//             registerSubtitle: "सभी जानकारी हिंदी या अंग्रेजी में भर सकते हैं",
//             nameLabel: "आपका नाम",
//             namePlaceholder: "जैसे: राहुल कुमार",
//             mobileLabel: "मोबाइल नंबर",
//             mobilePlaceholder: "9876543210",
//             mobileHint: "WhatsApp नंबर डालें (ऑर्डर की जानकारी इसी पर आएगी)",
//             emailLabel: "ईमेल",
//             emailOptional: "(ज़रूरी नहीं)",
//             emailPlaceholder: "example@gmail.com",
//             emailHint: "ईमेल न हो तो खाली छोड़ दें",
//             passwordLabel: "पासवर्ड",
//             passwordPlaceholder: "कम से कम 6 अक्षर",
//             passwordHint: "याद रखने में आसान पासवर्ड चुनें",
//             createButton: "अकाउंट बनाएं 🚀",
//             creatingButton: "अकाउंट बन रहा है...",
//             fillAllFields: "सभी ज़रूरी जानकारी भरें",
//             alreadyHaveAccount: "पहले से अकाउंट है?",
//             loginLink: "लॉगिन करें",
//             helpTitle: "मदद चाहिए?",
//             whatsappUs: "WhatsApp करें:",
//             mobileError: "कृपया 10 अंकों का मोबाइल नंबर डालें",
//             passwordError: "पासवर्ड कम से कम 6 अक्षरों का होना चाहिए",
//             successMessage: "✅ अकाउंट बन गया! लॉगिन हो रहा है...",
//             loginSuccess: "✅ DUGILO में आपका स्वागत है!",
//             required: "*",
//             registering: "रजिस्टर हो रहा है..."
//         }
//     }

//     const t = content[language]

//     const handleChange = (e) => {
//         const { name, value } = e.target
        
//         // For mobile field, only allow numbers and max 10 digits
//         if (name === 'mobile') {
//             const numericValue = value.replace(/\D/g, '').slice(0, 10)
//             setData((prev) => ({
//                 ...prev,
//                 [name]: numericValue
//             }))
//             return
//         }
        
//         setData((prev) => ({
//             ...prev,
//             [name]: value
//         }))
//     }

//     const valideValue = data.name && data.mobile && data.password

//     const toggleLanguage = () => {
//         setLanguage(prev => prev === 'en' ? 'hi' : 'en')
//     }

//     const handleSubmit = async(e) => {
//         e.preventDefault()

//         // Validate mobile number
//         if(data.mobile.length !== 10) {
//             toast.error(t.mobileError)
//             return
//         }

//         // Validate password
//         if(data.password.length < 6) {
//             toast.error(t.passwordError)
//             return
//         }

//         setLoading(true)

//         try {
//             // STEP 1: Register the user
//             const payload = {
//                 name: data.name.trim(),
//                 mobile: data.mobile,
//                 password: data.password
//             }

//             // Only add email if provided
//             if (data.email && data.email.trim() !== '') {
//                 payload.email = data.email.trim()
//             }

//             console.log('Sending registration data:', payload)

//             const registerResponse = await Axios({
//                 ...SummaryApi.register,
//                 data: payload
//             })
            
//             console.log('Registration response:', registerResponse.data)

//             if(registerResponse.data.error) {
//                 toast.error(registerResponse.data.message)
//                 setLoading(false)
//                 return
//             }

//             if(registerResponse.data.success) {
//                 // Show registration success message
//                 toast.success(t.successMessage, {
//                     duration: 2000,
//                     icon: '🎉'
//                 })

//                 // STEP 2: Auto-login the user
//                 const loginData = {
//                     mobile: data.mobile,
//                     password: data.password
//                 }

//                 const loginResponse = await Axios({
//                     ...SummaryApi.login,
//                     data: loginData
//                 })

//                 if(loginResponse.data.error) {
//                     toast.error(loginResponse.data.message)
//                     // If login fails, redirect to login page
//                     setTimeout(() => navigate("/login"), 1500)
//                     return
//                 }

//                 if(loginResponse.data.success) {
//                     // Show welcome message
//                     toast.success(t.loginSuccess, {
//                         duration: 3000,
//                         icon: '👋'
//                     })
                    
//                     // Save tokens
//                     localStorage.setItem('accesstoken', loginResponse.data.data.accesstoken)
//                     localStorage.setItem('refreshToken', loginResponse.data.data.refreshToken)

//                     // Fetch user details
//                     const userDetails = await fetchUserDetails()
//                     dispatch(setUserDetails(userDetails.data))

//                     // Clear form
//                     setData({
//                         name: "",
//                         mobile: "",
//                         email: "",
//                         password: ""
//                     })

//                     // Navigate based on role (same logic as Login)
//                     const role = userDetails.data.role
                    
//                     setTimeout(() => {
//                         if(role === 'ADMIN' || role === 'SUPERADMIN') {
//                             navigate("/admin")
//                         } else if(role === 'SHOPKEEPER') {
//                             navigate("/shopkeeper/dashboard")
//                         } else if(role === 'RIDER') {
//                             navigate("/rider/dashboard")
//                         } else {
//                             // Regular customer goes to home
//                             navigate("/")
//                         }
//                     }, 1000) // Small delay to show welcome message
//                 }
//             }

//         } catch (error) {
//             console.error('Registration error:', error)
//             AxiosToastError(error)
//         } finally {
//             setLoading(false)
//         }
//     }

//     return (
//         <section className='w-full container mx-auto px-2'>
//             <div className='bg-white my-4 w-full max-w-lg mx-auto rounded p-7 shadow-lg'>
//                 {/* DUGILO Branding with Language Toggle */}
//                 <div className='text-center mb-6 relative'>
//                     <h1 className='text-3xl font-bold text-green-700'>{t.appName}</h1>
//                     <p className='text-gray-600 mt-2'>{t.tagline}</p>
                    
//                     {/* Language Toggle Button */}
//                     <button
//                         onClick={toggleLanguage}
//                         className='absolute top-0 right-0 flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200'
//                         title={language === 'en' ? 'Switch to Hindi' : 'Switch to English'}
//                         type="button"
//                     >
//                         <MdLanguage size={20} className='text-gray-700' />
//                         <span className='text-sm font-medium text-gray-700'>
//                             {language === 'en' ? 'हिं' : 'EN'}
//                         </span>
//                     </button>
//                 </div>

//                 <p className='text-xl font-semibold mb-2'>{t.registerTitle}</p>
//                 <p className='text-sm text-gray-500 mb-4'>{t.registerSubtitle}</p>

//                 <form className='grid gap-4 mt-6' onSubmit={handleSubmit}>
//                     {/* Name Field */}
//                     <div className='grid gap-1'>
//                         <label htmlFor='name' className='font-medium'>
//                             {t.nameLabel} <span className='text-red-500'>{t.required}</span>
//                         </label>
//                         <input
//                             type='text'
//                             id='name'
//                             autoFocus
//                             className='bg-blue-50 p-3 border-2 rounded-lg outline-none focus:border-green-500 text-lg'
//                             name='name'
//                             value={data.name}
//                             onChange={handleChange}
//                             placeholder={t.namePlaceholder}
//                             required
//                             disabled={loading}
//                         />
//                     </div>

//                     {/* Mobile Field */}
//                     <div className='grid gap-1'>
//                         <label htmlFor='mobile' className='font-medium'>
//                             {t.mobileLabel} <span className='text-red-500'>{t.required}</span>
//                         </label>
//                         <input
//                             type='tel'
//                             id='mobile'
//                             className='bg-blue-50 p-3 border-2 rounded-lg outline-none focus:border-green-500 text-lg'
//                             name='mobile'
//                             value={data.mobile}
//                             onChange={handleChange}
//                             placeholder={t.mobilePlaceholder}
//                             maxLength='10'
//                             required
//                             disabled={loading}
//                         />
//                         <p className='text-xs text-gray-500'>{t.mobileHint}</p>
//                         {data.mobile && data.mobile.length > 0 && data.mobile.length < 10 && (
//                             <p className='text-xs text-red-500'>
//                                 {10 - data.mobile.length} {language === 'en' ? 'more digits needed' : 'और अंक चाहिए'}
//                             </p>
//                         )}
//                     </div>

//                     {/* Email Field - Optional */}
//                     <div className='grid gap-1'>
//                         <label htmlFor='email' className='font-medium'>
//                             {t.emailLabel} <span className='text-gray-400'>{t.emailOptional}</span>
//                         </label>
//                         <input
//                             type='email'
//                             id='email'
//                             className='bg-blue-50 p-3 border-2 rounded-lg outline-none focus:border-green-500 text-lg'
//                             name='email'
//                             value={data.email}
//                             onChange={handleChange}
//                             placeholder={t.emailPlaceholder}
//                             disabled={loading}
//                         />
//                         <p className='text-xs text-gray-500'>{t.emailHint}</p>
//                     </div>

//                     {/* Password Field */}
//                     <div className='grid gap-1'>
//                         <label htmlFor='password' className='font-medium'>
//                             {t.passwordLabel} <span className='text-red-500'>{t.required}</span>
//                         </label>
//                         <div className='bg-blue-50 p-3 border-2 rounded-lg flex items-center focus-within:border-green-500'>
//                             <input
//                                 type={showPassword ? "text" : "password"}
//                                 id='password'
//                                 className='w-full outline-none bg-transparent text-lg'
//                                 name='password'
//                                 value={data.password}
//                                 onChange={handleChange}
//                                 placeholder={t.passwordPlaceholder}
//                                 minLength='6'
//                                 required
//                                 disabled={loading}
//                             />
//                             <button
//                                 type="button"
//                                 onClick={() => setShowPassword(prev => !prev)} 
//                                 className='cursor-pointer text-gray-600 hover:text-gray-800 ml-2'
//                                 disabled={loading}
//                             >
//                                 {showPassword ? <FaRegEye size={20} /> : <FaRegEyeSlash size={20} />}
//                             </button>
//                         </div>
//                         <p className='text-xs text-gray-500'>{t.passwordHint}</p>
//                         {data.password && data.password.length > 0 && data.password.length < 6 && (
//                             <p className='text-xs text-red-500'>
//                                 {6 - data.password.length} {language === 'en' ? 'more characters needed' : 'और अक्षर चाहिए'}
//                             </p>
//                         )}
//                     </div>

//                     {/* Submit Button */}
//                     <button 
//                         type="submit"
//                         disabled={!valideValue || loading} 
//                         className={`${
//                             valideValue && !loading
//                                 ? "bg-green-700 hover:bg-green-800 active:scale-95" 
//                                 : "bg-gray-400 cursor-not-allowed"
//                         } text-white py-3 rounded-lg font-semibold text-lg my-3 tracking-wide transition-all duration-200 shadow-md flex items-center justify-center gap-2`}
//                     >
//                         {loading ? (
//                             <>
//                                 <AiOutlineLoading3Quarters className="animate-spin" size={20} />
//                                 {t.creatingButton}
//                             </>
//                         ) : (
//                             valideValue ? t.createButton : t.fillAllFields
//                         )}
//                     </button>
//                 </form>

//                 {/* Login Link */}
//                 <p className='text-center text-gray-600'>
//                     {t.alreadyHaveAccount} {' '}
//                     <Link 
//                         to={"/login"} 
//                         className='font-semibold text-green-700 hover:text-green-800 hover:underline'
//                     >
//                         {t.loginLink}
//                     </Link>
//                 </p>

//                 {/* Help Text */}
//                 <div className='mt-6 p-4 bg-blue-50 rounded-lg'>
//                     <p className='text-sm text-gray-700'>
//                         <span className='font-semibold'>{t.helpTitle}</span>
//                         <br />
//                         {t.whatsappUs} <a href='https://wa.me/917006377796' target='_blank' rel='noopener noreferrer' className='text-green-700 font-medium'>+91 7006377796</a>
//                     </p>
//                 </div>
//             </div>
//         </section>
//     )
// }

// export default Register









// client/src/pages/Register.jsx - FIXED WITH PROPER REDUX UPDATE

import React, { useState } from 'react'
import { FaRegEyeSlash, FaRegEye } from "react-icons/fa6";
import { MdLanguage } from "react-icons/md";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import toast from 'react-hot-toast';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import AxiosToastError from '../utils/AxiosToastError';
import { Link, useNavigate } from 'react-router-dom';
import fetchUserDetails from '../utils/fetchUserDetails';
import { useDispatch } from 'react-redux';
import { setUserDetails } from '../store/userSlice';

const Register = () => {
    const [data, setData] = useState({
        name: "",
        mobile: "",
        email: "",
        password: ""
    })
    const [showPassword, setShowPassword] = useState(false)
    const [language, setLanguage] = useState('en')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    const dispatch = useDispatch()

    // Language content
    const content = {
        en: {
            appName: "DUGILO",
            tagline: "Udhampur's Own App",
            registerTitle: "Create New Account",
            registerSubtitle: "Fill details in English or Hindi",
            nameLabel: "Your Name",
            namePlaceholder: "e.g., Rahul Kumar",
            mobileLabel: "Mobile Number",
            mobilePlaceholder: "9876543210",
            mobileHint: "Enter WhatsApp number (order updates will be sent here)",
            emailLabel: "Email",
            emailOptional: "(Optional)",
            emailPlaceholder: "example@gmail.com",
            emailHint: "Leave empty if you don't have email",
            passwordLabel: "Password",
            passwordPlaceholder: "At least 6 characters",
            passwordHint: "Choose an easy-to-remember password",
            createButton: "Create Account 🚀",
            creatingButton: "Creating Account...",
            fillAllFields: "Fill all required fields",
            alreadyHaveAccount: "Already have an account?",
            loginLink: "Login",
            helpTitle: "Need help?",
            whatsappUs: "WhatsApp us:",
            mobileError: "Please enter 10 digit mobile number",
            passwordError: "Password must be at least 6 characters",
            successMessage: "✅ Account created! Logging you in...",
            loginSuccess: "✅ Welcome to DUGILO!",
            required: "*"
        },
        hi: {
            appName: "DUGILO",
            tagline: "Udhampur का अपना ऐप",
            registerTitle: "नया अकाउंट बनाएं",
            registerSubtitle: "सभी जानकारी हिंदी या अंग्रेजी में भर सकते हैं",
            nameLabel: "आपका नाम",
            namePlaceholder: "जैसे: राहुल कुमार",
            mobileLabel: "मोबाइल नंबर",
            mobilePlaceholder: "9876543210",
            mobileHint: "WhatsApp नंबर डालें (ऑर्डर की जानकारी इसी पर आएगी)",
            emailLabel: "ईमेल",
            emailOptional: "(ज़रूरी नहीं)",
            emailPlaceholder: "example@gmail.com",
            emailHint: "ईमेल न हो तो खाली छोड़ दें",
            passwordLabel: "पासवर्ड",
            passwordPlaceholder: "कम से कम 6 अक्षर",
            passwordHint: "याद रखने में आसान पासवर्ड चुनें",
            createButton: "अकाउंट बनाएं 🚀",
            creatingButton: "अकाउंट बन रहा है...",
            fillAllFields: "सभी ज़रूरी जानकारी भरें",
            alreadyHaveAccount: "पहले से अकाउंट है?",
            loginLink: "लॉगिन करें",
            helpTitle: "मदद चाहिए?",
            whatsappUs: "WhatsApp करें:",
            mobileError: "कृपया 10 अंकों का मोबाइल नंबर डालें",
            passwordError: "पासवर्ड कम से कम 6 अक्षरों का होना चाहिए",
            successMessage: "✅ अकाउंट बन गया! लॉगिन हो रहा है...",
            loginSuccess: "✅ DUGILO में आपका स्वागत है!",
            required: "*"
        }
    }

    const t = content[language]

    const handleChange = (e) => {
        const { name, value } = e.target
        
        if (name === 'mobile') {
            const numericValue = value.replace(/\D/g, '').slice(0, 10)
            setData((prev) => ({
                ...prev,
                [name]: numericValue
            }))
            return
        }
        
        setData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const valideValue = data.name && data.mobile && data.password

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'hi' : 'en')
    }

    const handleSubmit = async(e) => {
        e.preventDefault()

        if(data.mobile.length !== 10) {
            toast.error(t.mobileError)
            return
        }

        if(data.password.length < 6) {
            toast.error(t.passwordError)
            return
        }

        setLoading(true)

        try {
            // STEP 1: Register the user
            const payload = {
                name: data.name.trim(),
                mobile: data.mobile,
                password: data.password
            }

            if (data.email && data.email.trim() !== '') {
                payload.email = data.email.trim()
            }

            console.log('📝 Registering user:', payload)

            const registerResponse = await Axios({
                ...SummaryApi.register,
                data: payload
            })
            
            console.log('✅ Registration response:', registerResponse.data)

            if(registerResponse.data.error) {
                toast.error(registerResponse.data.message)
                setLoading(false)
                return
            }

            if(registerResponse.data.success) {
                toast.success(t.successMessage, {
                    duration: 2000,
                    icon: '🎉'
                })

                // STEP 2: Auto-login the user
                console.log('🔐 Auto-logging in...')
                
                const loginData = {
                    mobile: data.mobile,
                    password: data.password
                }

                const loginResponse = await Axios({
                    ...SummaryApi.login,
                    data: loginData
                })

                console.log('✅ Login response:', loginResponse.data)

                if(loginResponse.data.error) {
                    toast.error(loginResponse.data.message)
                    setTimeout(() => navigate("/login"), 1500)
                    setLoading(false)
                    return
                }

                if(loginResponse.data.success) {
                    // Save tokens
                    localStorage.setItem('accesstoken', loginResponse.data.data.accesstoken)
                    localStorage.setItem('refreshToken', loginResponse.data.data.refreshToken)

                    // CRITICAL: Fetch and update user details in Redux
                    console.log('👤 Fetching user details...')
                    const userDetailsResponse = await fetchUserDetails()
                    
                    console.log('✅ User details fetched:', userDetailsResponse.data)
                    
                    // Update Redux store with user details
                    if (userDetailsResponse?.data) {
                        dispatch(setUserDetails(userDetailsResponse.data))
                    }

                    // Show welcome message
                    toast.success(t.loginSuccess, {
                        duration: 3000,
                        icon: '👋'
                    })

                    // Clear form
                    setData({
                        name: "",
                        mobile: "",
                        email: "",
                        password: ""
                    })

                    // Navigate based on role
                    const role = userDetailsResponse.data.role
                    
                    setTimeout(() => {
                        if(role === 'ADMIN' || role === 'SUPERADMIN') {
                            navigate("/admin")
                        } else if(role === 'SHOPKEEPER') {
                            navigate("/shopkeeper/dashboard")
                        } else if(role === 'RIDER') {
                            navigate("/rider/dashboard")
                        } else {
                            navigate("/")
                        }
                    }, 1000)
                }
            }

        } catch (error) {
            console.error('❌ Registration error:', error)
            AxiosToastError(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className='w-full container mx-auto px-2'>
            <div className='bg-white my-4 w-full max-w-lg mx-auto rounded p-7 shadow-lg'>
                <div className='text-center mb-6 relative'>
                    <h1 className='text-3xl font-bold text-green-700'>{t.appName}</h1>
                    <p className='text-gray-600 mt-2'>{t.tagline}</p>
                    
                    <button
                        onClick={toggleLanguage}
                        className='absolute top-0 right-0 flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200'
                        title={language === 'en' ? 'Switch to Hindi' : 'Switch to English'}
                        type="button"
                    >
                        <MdLanguage size={20} className='text-gray-700' />
                        <span className='text-sm font-medium text-gray-700'>
                            {language === 'en' ? 'हिं' : 'EN'}
                        </span>
                    </button>
                </div>

                <p className='text-xl font-semibold mb-2'>{t.registerTitle}</p>
                <p className='text-sm text-gray-500 mb-4'>{t.registerSubtitle}</p>

                <form className='grid gap-4 mt-6' onSubmit={handleSubmit}>
                    <div className='grid gap-1'>
                        <label htmlFor='name' className='font-medium'>
                            {t.nameLabel} <span className='text-red-500'>{t.required}</span>
                        </label>
                        <input
                            type='text'
                            id='name'
                            autoFocus
                            className='bg-blue-50 p-3 border-2 rounded-lg outline-none focus:border-green-500 text-lg'
                            name='name'
                            value={data.name}
                            onChange={handleChange}
                            placeholder={t.namePlaceholder}
                            required
                            disabled={loading}
                        />
                    </div>

                    <div className='grid gap-1'>
                        <label htmlFor='mobile' className='font-medium'>
                            {t.mobileLabel} <span className='text-red-500'>{t.required}</span>
                        </label>
                        <input
                            type='tel'
                            id='mobile'
                            className='bg-blue-50 p-3 border-2 rounded-lg outline-none focus:border-green-500 text-lg'
                            name='mobile'
                            value={data.mobile}
                            onChange={handleChange}
                            placeholder={t.mobilePlaceholder}
                            maxLength='10'
                            required
                            disabled={loading}
                        />
                        <p className='text-xs text-gray-500'>{t.mobileHint}</p>
                        {data.mobile && data.mobile.length > 0 && data.mobile.length < 10 && (
                            <p className='text-xs text-red-500'>
                                {10 - data.mobile.length} {language === 'en' ? 'more digits needed' : 'और अंक चाहिए'}
                            </p>
                        )}
                    </div>

                    <div className='grid gap-1'>
                        <label htmlFor='email' className='font-medium'>
                            {t.emailLabel} <span className='text-gray-400'>{t.emailOptional}</span>
                        </label>
                        <input
                            type='email'
                            id='email'
                            className='bg-blue-50 p-3 border-2 rounded-lg outline-none focus:border-green-500 text-lg'
                            name='email'
                            value={data.email}
                            onChange={handleChange}
                            placeholder={t.emailPlaceholder}
                            disabled={loading}
                        />
                        <p className='text-xs text-gray-500'>{t.emailHint}</p>
                    </div>

                    <div className='grid gap-1'>
                        <label htmlFor='password' className='font-medium'>
                            {t.passwordLabel} <span className='text-red-500'>{t.required}</span>
                        </label>
                        <div className='bg-blue-50 p-3 border-2 rounded-lg flex items-center focus-within:border-green-500'>
                            <input
                                type={showPassword ? "text" : "password"}
                                id='password'
                                className='w-full outline-none bg-transparent text-lg'
                                name='password'
                                value={data.password}
                                onChange={handleChange}
                                placeholder={t.passwordPlaceholder}
                                minLength='6'
                                required
                                disabled={loading}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(prev => !prev)} 
                                className='cursor-pointer text-gray-600 hover:text-gray-800 ml-2'
                                disabled={loading}
                            >
                                {showPassword ? <FaRegEye size={20} /> : <FaRegEyeSlash size={20} />}
                            </button>
                        </div>
                        <p className='text-xs text-gray-500'>{t.passwordHint}</p>
                        {data.password && data.password.length > 0 && data.password.length < 6 && (
                            <p className='text-xs text-red-500'>
                                {6 - data.password.length} {language === 'en' ? 'more characters needed' : 'और अक्षर चाहिए'}
                            </p>
                        )}
                    </div>

                    <button 
                        type="submit"
                        disabled={!valideValue || loading} 
                        className={`${
                            valideValue && !loading
                                ? "bg-green-700 hover:bg-green-800 active:scale-95" 
                                : "bg-gray-400 cursor-not-allowed"
                        } text-white py-3 rounded-lg font-semibold text-lg my-3 tracking-wide transition-all duration-200 shadow-md flex items-center justify-center gap-2`}
                    >
                        {loading ? (
                            <>
                                <AiOutlineLoading3Quarters className="animate-spin" size={20} />
                                {t.creatingButton}
                            </>
                        ) : (
                            valideValue ? t.createButton : t.fillAllFields
                        )}
                    </button>
                </form>

                <p className='text-center text-gray-600'>
                    {t.alreadyHaveAccount} {' '}
                    <Link 
                        to={"/login"} 
                        className='font-semibold text-green-700 hover:text-green-800 hover:underline'
                    >
                        {t.loginLink}
                    </Link>
                </p>

                <div className='mt-6 p-4 bg-blue-50 rounded-lg'>
                    <p className='text-sm text-gray-700'>
                        <span className='font-semibold'>{t.helpTitle}</span>
                        <br />
                        {t.whatsappUs} <a href='https://wa.me/917006377796' target='_blank' rel='noopener noreferrer' className='text-green-700 font-medium'>+91 7006377796</a>
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Register