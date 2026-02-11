// // server/controllers/user.controller.js - UPDATED FOR DUGILO

// import sendEmail from '../config/sendEmail.js'
// import UserModel from '../models/user.model.js'
// import bcryptjs from 'bcryptjs'
// import verifyEmailTemplate from '../utils/verifyEmailTemplate.js'
// import generatedAccessToken from '../utils/generatedAccessToken.js'
// import genertedRefreshToken from '../utils/generatedRefreshToken.js'
// import uploadImageClodinary from '../utils/uploadImageClodinary.js'
// import generatedOtp from '../utils/generatedOtp.js'
// import forgotPasswordTemplate from '../utils/forgotPasswordTemplate.js'
// import jwt from 'jsonwebtoken'

// // ============================================
// // REGISTER - UPDATED FOR MOBILE SUPPORT
// // ============================================
// export async function registerUserController(request, response) {
//     try {
//         const { name, email, mobile, password } = request.body

//         // Validate required fields (mobile is now required)
//         if (!name || !mobile || !password) {
//             return response.status(400).json({
//                 message: "कृपया नाम, मोबाइल नंबर और पासवर्ड डालें",
//                 error: true,
//                 success: false
//             })
//         }

//         // Validate mobile number format (10 digits)
//         if (!/^[0-9]{10}$/.test(mobile)) {
//             return response.status(400).json({
//                 message: "कृपया सही 10 अंकों का मोबाइल नंबर डालें",
//                 error: true,
//                 success: false
//             })
//         }

//         // Check if user already exists (by mobile or email)
//         const existingUser = await UserModel.findOne({
//             $or: [
//                 { mobile: mobile },
//                 ...(email ? [{ email: email }] : [])
//             ]
//         })

//         if (existingUser) {
//             if (existingUser.mobile === parseInt(mobile)) {
//                 return response.status(400).json({
//                     message: "यह मोबाइल नंबर पहले से रजिस्टर है",
//                     error: true,
//                     success: false
//                 })
//             }
//             return response.status(400).json({
//                 message: "यह ईमेल पहले से रजिस्टर है",
//                 error: true,
//                 success: false
//             })
//         }

//         // Hash password
//         const salt = await bcryptjs.genSalt(10)
//         const hashPassword = await bcryptjs.hash(password, salt)

//         // Create user payload
//         const payload = {
//             name,
//             mobile: parseInt(mobile),
//             email: email || `${mobile}@dugilo.com`, // Auto-generate email if not provided
//             password: hashPassword,
//             role: 'CUSTOMER', // Default role for new users
//             status: 'Active'
//         }

//         const newUser = new UserModel(payload)
//         const save = await newUser.save()

//         // Optional: Send verification email (only if email provided)
//         if (email) {
//             const VerifyEmailUrl = `${process.env.FRONTEND_URL}/verify-email?code=${save?._id}`

//             await sendEmail({
//                 sendTo: email,
//                 subject: "Verify email from Dugilo",
//                 html: verifyEmailTemplate({
//                     name,
//                     url: VerifyEmailUrl
//                 })
//             })
//         }

//         // TODO: Send OTP to mobile number via SMS (implement later)
//         // await sendOTP(mobile, "Welcome to Dugilo!")

//         return response.json({
//             message: "रजिस्ट्रेशन सफल! अब लॉगिन करें",
//             error: false,
//             success: true,
//             data: {
//                 _id: save._id,
//                 name: save.name,
//                 mobile: save.mobile,
//                 role: save.role
//             }
//         })

//     } catch (error) {
//         return response.status(500).json({
//             message: error.message || error,
//             error: true,
//             success: false
//         })
//     }
// }

// // ============================================
// // LOGIN - UPDATED FOR MOBILE OR EMAIL
// // ============================================
// export async function loginController(request, response) {
//     try {
//         const { email, mobile, password } = request.body

//         // Validate that either email or mobile is provided
//         if (!email && !mobile) {
//             return response.status(400).json({
//                 message: "कृपया ईमेल या मोबाइल नंबर डालें",
//                 error: true,
//                 success: false
//             })
//         }

//         if (!password) {
//             return response.status(400).json({
//                 message: "कृपया पासवर्ड डालें",
//                 error: true,
//                 success: false
//             })
//         }

//         // Find user by mobile OR email
//         const query = mobile 
//             ? { mobile: parseInt(mobile) } 
//             : { email: email }

//         const user = await UserModel.findOne(query)

//         if (!user) {
//             return response.status(400).json({
//                 message: "यूज़र नहीं मिला - कृपया रजिस्टर करें",
//                 error: true,
//                 success: false
//             })
//         }

//         // Check user status
//         if (user.status !== "Active") {
//             return response.status(400).json({
//                 message: "आपका अकाउंट बंद है - Admin से संपर्क करें",
//                 error: true,
//                 success: false
//             })
//         }

//         // Verify password
//         const checkPassword = await bcryptjs.compare(password, user.password)

//         if (!checkPassword) {
//             return response.status(400).json({
//                 message: "गलत पासवर्ड - फिर से कोशिश करें",
//                 error: true,
//                 success: false
//             })
//         }

//         // Generate tokens
//         const accesstoken = await generatedAccessToken(user._id)
//         const refreshToken = await genertedRefreshToken(user._id)

//         // Update user: last login date and refresh token
//         await UserModel.findByIdAndUpdate(user?._id, {
//             last_login_date: new Date(),
//             refresh_token: refreshToken
//         })

//         // Set cookies
//         const cookiesOption = {
//             httpOnly: true,
//             secure: true,
//             sameSite: "None"
//         }
        
//         response.cookie('accessToken', accesstoken, cookiesOption)
//         response.cookie('refreshToken', refreshToken, cookiesOption)

//         return response.json({
//             message: "लॉगिन सफल!",
//             error: false,
//             success: true,
//             data: {
//                 accesstoken,
//                 refreshToken,
//                 user: {
//                     _id: user._id,
//                     name: user.name,
//                     email: user.email,
//                     mobile: user.mobile,
//                     role: user.role
//                 }
//             }
//         })

//     } catch (error) {
//         return response.status(500).json({
//             message: error.message || error,
//             error: true,
//             success: false
//         })
//     }
// }

// // ============================================
// // EMAIL VERIFICATION
// // ============================================
// export async function verifyEmailController(request, response) {
//     try {
//         const { code } = request.body

//         const user = await UserModel.findOne({ _id: code })

//         if (!user) {
//             return response.status(400).json({
//                 message: "Invalid code",
//                 error: true,
//                 success: false
//             })
//         }

//         const updateUser = await UserModel.updateOne({ _id: code }, {
//             verify_email: true
//         })

//         return response.json({
//             message: "Verify email done",
//             success: true,
//             error: false
//         })
//     } catch (error) {
//         return response.status(500).json({
//             message: error.message || error,
//             error: true,
//             success: false
//         })
//     }
// }

// // ============================================
// // LOGOUT
// // ============================================
// export async function logoutController(request, response) {
//     try {
//         const userid = request.userId //middleware

//         const cookiesOption = {
//             httpOnly: true,
//             secure: true,
//             sameSite: "None"
//         }

//         response.clearCookie("accessToken", cookiesOption)
//         response.clearCookie("refreshToken", cookiesOption)

//         const removeRefreshToken = await UserModel.findByIdAndUpdate(userid, {
//             refresh_token: ""
//         })

//         return response.json({
//             message: "Logout successfully",
//             error: false,
//             success: true
//         })
//     } catch (error) {
//         return response.status(500).json({
//             message: error.message || error,
//             error: true,
//             success: false
//         })
//     }
// }

// // ============================================
// // UPLOAD AVATAR
// // ============================================
// export async function uploadAvatar(request, response) {
//     try {
//         const userId = request.userId // auth middlware
//         const image = request.file  // multer middleware

//         const upload = await uploadImageClodinary(image)

//         const updateUser = await UserModel.findByIdAndUpdate(userId, {
//             avatar: upload.url
//         })

//         return response.json({
//             message: "upload profile",
//             success: true,
//             error: false,
//             data: {
//                 _id: userId,
//                 avatar: upload.url
//             }
//         })

//     } catch (error) {
//         return response.status(500).json({
//             message: error.message || error,
//             error: true,
//             success: false
//         })
//     }
// }

// // ============================================
// // UPDATE USER DETAILS
// // ============================================
// export async function updateUserDetails(request, response) {
//     try {
//         const userId = request.userId //auth middleware
//         const { name, email, mobile, password } = request.body

//         let hashPassword = ""

//         if (password) {
//             const salt = await bcryptjs.genSalt(10)
//             hashPassword = await bcryptjs.hash(password, salt)
//         }

//         const updateUser = await UserModel.updateOne({ _id: userId }, {
//             ...(name && { name: name }),
//             ...(email && { email: email }),
//             ...(mobile && { mobile: parseInt(mobile) }),
//             ...(password && { password: hashPassword })
//         })

//         return response.json({
//             message: "Updated successfully",
//             error: false,
//             success: true,
//             data: updateUser
//         })

//     } catch (error) {
//         return response.status(500).json({
//             message: error.message || error,
//             error: true,
//             success: false
//         })
//     }
// }

// // ============================================
// // FORGOT PASSWORD - UPDATED FOR MOBILE SUPPORT
// // ============================================
// export async function forgotPasswordController(request, response) {
//     try {
//         const { email, mobile } = request.body

//         if (!email && !mobile) {
//             return response.status(400).json({
//                 message: "कृपया ईमेल या मोबाइल नंबर डालें",
//                 error: true,
//                 success: false
//             })
//         }

//         // Find user by email or mobile
//         const query = mobile 
//             ? { mobile: parseInt(mobile) } 
//             : { email: email }

//         const user = await UserModel.findOne(query)

//         if (!user) {
//             return response.status(400).json({
//                 message: "यूज़र नहीं मिला",
//                 error: true,
//                 success: false
//             })
//         }

//         const otp = generatedOtp()
//         const expireTime = new Date().getTime() + 60 * 60 * 1000 // 1hr

//         const update = await UserModel.findByIdAndUpdate(user._id, {
//             forgot_password_otp: otp,
//             forgot_password_expiry: new Date(expireTime).toISOString()
//         })

//         // Send OTP via email if email exists
//         if (user.email && !user.email.includes('@dugilo.com')) {
//             await sendEmail({
//                 sendTo: user.email,
//                 subject: "Forgot password from Dugilo",
//                 html: forgotPasswordTemplate({
//                     name: user.name,
//                     otp: otp
//                 })
//             })
//         }

//         // TODO: Send OTP via SMS to mobile
//         // await sendSMS(user.mobile, `Your Dugilo OTP: ${otp}`)

//         return response.json({
//             message: mobile 
//                 ? `OTP आपके मोबाइल ${mobile} पर भेजा गया है` 
//                 : "Check your email for OTP",
//             error: false,
//             success: true
//         })

//     } catch (error) {
//         return response.status(500).json({
//             message: error.message || error,
//             error: true,
//             success: false
//         })
//     }
// }

// // ============================================
// // VERIFY FORGOT PASSWORD OTP
// // ============================================
// export async function verifyForgotPasswordOtp(request, response) {
//     try {
//         const { email, mobile, otp } = request.body

//         if ((!email && !mobile) || !otp) {
//             return response.status(400).json({
//                 message: "कृपया ईमेल/मोबाइल और OTP डालें",
//                 error: true,
//                 success: false
//             })
//         }

//         // Find user
//         const query = mobile 
//             ? { mobile: parseInt(mobile) } 
//             : { email: email }

//         const user = await UserModel.findOne(query)

//         if (!user) {
//             return response.status(400).json({
//                 message: "यूज़र नहीं मिला",
//                 error: true,
//                 success: false
//             })
//         }

//         const currentTime = new Date().toISOString()

//         if (user.forgot_password_expiry < currentTime) {
//             return response.status(400).json({
//                 message: "OTP समय समाप्त हो गया है",
//                 error: true,
//                 success: false
//             })
//         }

//         if (otp !== user.forgot_password_otp) {
//             return response.status(400).json({
//                 message: "गलत OTP",
//                 error: true,
//                 success: false
//             })
//         }

//         // Clear OTP after verification
//         await UserModel.findByIdAndUpdate(user?._id, {
//             forgot_password_otp: "",
//             forgot_password_expiry: ""
//         })

//         return response.json({
//             message: "OTP सही है",
//             error: false,
//             success: true
//         })

//     } catch (error) {
//         return response.status(500).json({
//             message: error.message || error,
//             error: true,
//             success: false
//         })
//     }
// }

// // ============================================
// // RESET PASSWORD
// // ============================================
// export async function resetpassword(request, response) {
//     try {
//         const { email, mobile, newPassword, confirmPassword } = request.body

//         if ((!email && !mobile) || !newPassword || !confirmPassword) {
//             return response.status(400).json({
//                 message: "सभी जानकारी भरें",
//                 error: true,
//                 success: false
//             })
//         }

//         // Find user
//         const query = mobile 
//             ? { mobile: parseInt(mobile) } 
//             : { email: email }

//         const user = await UserModel.findOne(query)

//         if (!user) {
//             return response.status(400).json({
//                 message: "यूज़र नहीं मिला",
//                 error: true,
//                 success: false
//             })
//         }

//         if (newPassword !== confirmPassword) {
//             return response.status(400).json({
//                 message: "दोनों पासवर्ड एक जैसे होने चाहिए",
//                 error: true,
//                 success: false,
//             })
//         }

//         const salt = await bcryptjs.genSalt(10)
//         const hashPassword = await bcryptjs.hash(newPassword, salt)

//         const update = await UserModel.findByIdAndUpdate(user._id, {
//             password: hashPassword
//         })

//         return response.json({
//             message: "पासवर्ड बदल दिया गया है",
//             error: false,
//             success: true
//         })

//     } catch (error) {
//         return response.status(500).json({
//             message: error.message || error,
//             error: true,
//             success: false
//         })
//     }
// }

// // ============================================
// // REFRESH TOKEN
// // ============================================
// export async function refreshToken(request, response) {
//     try {
//         const refreshToken = request.cookies.refreshToken || request?.headers?.authorization?.split(" ")[1]

//         if (!refreshToken) {
//             return response.status(401).json({
//                 message: "Invalid token",
//                 error: true,
//                 success: false
//             })
//         }

//         const verifyToken = await jwt.verify(refreshToken, process.env.SECRET_KEY_REFRESH_TOKEN)

//         if (!verifyToken) {
//             return response.status(401).json({
//                 message: "token is expired",
//                 error: true,
//                 success: false
//             })
//         }

//         const userId = verifyToken?._id

//         const newAccessToken = await generatedAccessToken(userId)

//         const cookiesOption = {
//             httpOnly: true,
//             secure: true,
//             sameSite: "None"
//         }

//         response.cookie('accessToken', newAccessToken, cookiesOption)

//         return response.json({
//             message: "New Access token generated",
//             error: false,
//             success: true,
//             data: {
//                 accessToken: newAccessToken
//             }
//         })

//     } catch (error) {
//         return response.status(500).json({
//             message: error.message || error,
//             error: true,
//             success: false
//         })
//     }
// }

// // ============================================
// // GET USER DETAILS
// // ============================================
// export async function userDetails(request, response) {
//     try {
//         const userId = request.userId

//         const user = await UserModel.findById(userId).select('-password -refresh_token')

//         return response.json({
//             message: 'user details',
//             data: user,
//             error: false,
//             success: true
//         })
//     } catch (error) {
//         return response.status(500).json({
//             message: "Something is wrong",
//             error: true,
//             success: false
//         })
//     }
// }












// server/controllers/user.controller.js - UPDATED WITH ALL FIELDS INITIALIZATION

import sendEmail from '../config/sendEmail.js'
import UserModel from '../models/user.model.js'
import bcryptjs from 'bcryptjs'
import verifyEmailTemplate from '../utils/verifyEmailTemplate.js'
import generatedAccessToken from '../utils/generatedAccessToken.js'
import genertedRefreshToken from '../utils/generatedRefreshToken.js'
import uploadImageClodinary from '../utils/uploadImageClodinary.js'
import generatedOtp from '../utils/generatedOtp.js'
import forgotPasswordTemplate from '../utils/forgotPasswordTemplate.js'
import jwt from 'jsonwebtoken'

// ============================================
// REGISTER - WITH ALL FIELDS INITIALIZATION
// ============================================
export async function registerUserController(request, response) {
    try {
        const { name, email, mobile, password } = request.body

        // Validate required fields (mobile is now required)
        if (!name || !mobile || !password) {
            return response.status(400).json({
                message: "कृपया नाम, मोबाइल नंबर और पासवर्ड डालें",
                error: true,
                success: false
            })
        }

        // Validate mobile number format (10 digits)
        if (!/^[0-9]{10}$/.test(mobile)) {
            return response.status(400).json({
                message: "कृपया सही 10 अंकों का मोबाइल नंबर डालें",
                error: true,
                success: false
            })
        }

        // Check if user already exists (by mobile or email)
        const existingUser = await UserModel.findOne({
            $or: [
                { mobile: mobile },
                ...(email ? [{ email: email }] : [])
            ]
        })

        if (existingUser) {
            if (existingUser.mobile === parseInt(mobile)) {
                return response.status(400).json({
                    message: "यह मोबाइल नंबर पहले से रजिस्टर है",
                    error: true,
                    success: false
                })
            }
            return response.status(400).json({
                message: "यह ईमेल पहले से रजिस्टर है",
                error: true,
                success: false
            })
        }

        // Hash password
        const salt = await bcryptjs.genSalt(10)
        const hashPassword = await bcryptjs.hash(password, salt)

        // Create user payload with ALL fields properly initialized
        const payload = {
            name,
            mobile: parseInt(mobile),
            email: email || `${mobile}@dugilo.com`, // Auto-generate email if not provided
            password: hashPassword,
            avatar: "",
            refresh_token: "",
            verify_email: false,
            last_login_date: null,
            status: 'Active',
            address_details: [],
            shopping_cart: [],
            orderHistory: [],
            forgot_password_otp: null,
            forgot_password_expiry: null,
            role: 'CUSTOMER', // Default role for new registrations
            location: {
                type: "Point",
                coordinates: [0, 0] // Will be updated when user shares location
            },
            shopDetails: {
                shopName: "",
                shopAddress: "",
                shopLicense: "",
                isVerified: false,
                commission: 0
            },
            riderDetails: {
                vehicleType: "",
                vehicleNumber: "",
                drivingLicense: "",
                isAvailable: false,
                currentLocation: {
                    type: "Point",
                    coordinates: [0, 0]
                }
            },
            earnings: {
                totalEarnings: 0,
                pendingAmount: 0,
                withdrawnAmount: 0,
                lastWithdrawal: null
            }
        }

        const newUser = new UserModel(payload)
        const save = await newUser.save()

        // Optional: Send verification email (only if email provided and not auto-generated)
        if (email && !email.includes('@dugilo.com')) {
            const VerifyEmailUrl = `${process.env.FRONTEND_URL}/verify-email?code=${save?._id}`

            await sendEmail({
                sendTo: email,
                subject: "Verify email from Dugilo",
                html: verifyEmailTemplate({
                    name,
                    url: VerifyEmailUrl
                })
            })
        }

        // TODO: Send OTP to mobile number via SMS (implement later)
        // await sendOTP(mobile, "Welcome to Dugilo!")

        return response.json({
            message: "रजिस्ट्रेशन सफल! अब लॉगिन करें",
            error: false,
            success: true,
            data: {
                _id: save._id,
                name: save.name,
                mobile: save.mobile,
                email: save.email,
                role: save.role,
                status: save.status
            }
        })

    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

// ============================================
// LOGIN - UPDATED FOR MOBILE OR EMAIL
// ============================================
export async function loginController(request, response) {
    try {
        const { email, mobile, password } = request.body

        // Validate that either email or mobile is provided
        if (!email && !mobile) {
            return response.status(400).json({
                message: "कृपया ईमेल या मोबाइल नंबर डालें",
                error: true,
                success: false
            })
        }

        if (!password) {
            return response.status(400).json({
                message: "कृपया पासवर्ड डालें",
                error: true,
                success: false
            })
        }

        // Find user by mobile OR email
        const query = mobile 
            ? { mobile: parseInt(mobile) } 
            : { email: email }

        const user = await UserModel.findOne(query)

        if (!user) {
            return response.status(400).json({
                message: "यूज़र नहीं मिला - कृपया रजिस्टर करें",
                error: true,
                success: false
            })
        }

        // Check user status
        if (user.status !== "Active") {
            return response.status(400).json({
                message: "आपका अकाउंट बंद है - Admin से संपर्क करें",
                error: true,
                success: false
            })
        }

        // Verify password
        const checkPassword = await bcryptjs.compare(password, user.password)

        if (!checkPassword) {
            return response.status(400).json({
                message: "गलत पासवर्ड - फिर से कोशिश करें",
                error: true,
                success: false
            })
        }

        // Generate tokens
        const accesstoken = await generatedAccessToken(user._id)
        const refreshToken = await genertedRefreshToken(user._id)

        // Update user: last login date and refresh token
        await UserModel.findByIdAndUpdate(user?._id, {
            last_login_date: new Date(),
            refresh_token: refreshToken
        })

        // Set cookies
        const cookiesOption = {
            httpOnly: true,
            secure: true,
            sameSite: "None"
        }
        
        response.cookie('accessToken', accesstoken, cookiesOption)
        response.cookie('refreshToken', refreshToken, cookiesOption)

        return response.json({
            message: "लॉगिन सफल!",
            error: false,
            success: true,
            data: {
                accesstoken,
                refreshToken,
                user: {
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    mobile: user.mobile,
                    role: user.role,
                    avatar: user.avatar,
                    status: user.status
                }
            }
        })

    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

// ============================================
// EMAIL VERIFICATION
// ============================================
export async function verifyEmailController(request, response) {
    try {
        const { code } = request.body

        const user = await UserModel.findOne({ _id: code })

        if (!user) {
            return response.status(400).json({
                message: "Invalid code",
                error: true,
                success: false
            })
        }

        const updateUser = await UserModel.updateOne({ _id: code }, {
            verify_email: true
        })

        return response.json({
            message: "Verify email done",
            success: true,
            error: false
        })
    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

// ============================================
// LOGOUT
// ============================================
export async function logoutController(request, response) {
    try {
        const userid = request.userId //middleware

        const cookiesOption = {
            httpOnly: true,
            secure: true,
            sameSite: "None"
        }

        response.clearCookie("accessToken", cookiesOption)
        response.clearCookie("refreshToken", cookiesOption)

        const removeRefreshToken = await UserModel.findByIdAndUpdate(userid, {
            refresh_token: ""
        })

        return response.json({
            message: "Logout successfully",
            error: false,
            success: true
        })
    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

// ============================================
// UPLOAD AVATAR
// ============================================
export async function uploadAvatar(request, response) {
    try {
        const userId = request.userId // auth middlware
        const image = request.file  // multer middleware

        const upload = await uploadImageClodinary(image)

        const updateUser = await UserModel.findByIdAndUpdate(userId, {
            avatar: upload.url
        })

        return response.json({
            message: "upload profile",
            success: true,
            error: false,
            data: {
                _id: userId,
                avatar: upload.url
            }
        })

    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

// ============================================
// UPDATE USER DETAILS
// ============================================
export async function updateUserDetails(request, response) {
    try {
        const userId = request.userId //auth middleware
        const { name, email, mobile, password } = request.body

        let hashPassword = ""

        if (password) {
            const salt = await bcryptjs.genSalt(10)
            hashPassword = await bcryptjs.hash(password, salt)
        }

        const updateUser = await UserModel.updateOne({ _id: userId }, {
            ...(name && { name: name }),
            ...(email && { email: email }),
            ...(mobile && { mobile: parseInt(mobile) }),
            ...(password && { password: hashPassword })
        })

        return response.json({
            message: "Updated successfully",
            error: false,
            success: true,
            data: updateUser
        })

    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

// ============================================
// FORGOT PASSWORD - UPDATED FOR MOBILE SUPPORT
// ============================================
export async function forgotPasswordController(request, response) {
    try {
        const { email, mobile } = request.body

        if (!email && !mobile) {
            return response.status(400).json({
                message: "कृपया ईमेल या मोबाइल नंबर डालें",
                error: true,
                success: false
            })
        }

        // Find user by email or mobile
        const query = mobile 
            ? { mobile: parseInt(mobile) } 
            : { email: email }

        const user = await UserModel.findOne(query)

        if (!user) {
            return response.status(400).json({
                message: "यूज़र नहीं मिला",
                error: true,
                success: false
            })
        }

        const otp = generatedOtp()
        const expireTime = new Date().getTime() + 60 * 60 * 1000 // 1hr

        const update = await UserModel.findByIdAndUpdate(user._id, {
            forgot_password_otp: otp,
            forgot_password_expiry: new Date(expireTime).toISOString()
        })

        // Send OTP via email if email exists
        if (user.email && !user.email.includes('@dugilo.com')) {
            await sendEmail({
                sendTo: user.email,
                subject: "Forgot password from Dugilo",
                html: forgotPasswordTemplate({
                    name: user.name,
                    otp: otp
                })
            })
        }

        // TODO: Send OTP via SMS to mobile
        // await sendSMS(user.mobile, `Your Dugilo OTP: ${otp}`)

        return response.json({
            message: mobile 
                ? `OTP आपके मोबाइल ${mobile} पर भेजा गया है` 
                : "Check your email for OTP",
            error: false,
            success: true
        })

    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

// ============================================
// VERIFY FORGOT PASSWORD OTP
// ============================================
export async function verifyForgotPasswordOtp(request, response) {
    try {
        const { email, mobile, otp } = request.body

        if ((!email && !mobile) || !otp) {
            return response.status(400).json({
                message: "कृपया ईमेल/मोबाइल और OTP डालें",
                error: true,
                success: false
            })
        }

        // Find user
        const query = mobile 
            ? { mobile: parseInt(mobile) } 
            : { email: email }

        const user = await UserModel.findOne(query)

        if (!user) {
            return response.status(400).json({
                message: "यूज़र नहीं मिला",
                error: true,
                success: false
            })
        }

        const currentTime = new Date().toISOString()

        if (user.forgot_password_expiry < currentTime) {
            return response.status(400).json({
                message: "OTP समय समाप्त हो गया है",
                error: true,
                success: false
            })
        }

        if (otp !== user.forgot_password_otp) {
            return response.status(400).json({
                message: "गलत OTP",
                error: true,
                success: false
            })
        }

        // Clear OTP after verification
        await UserModel.findByIdAndUpdate(user?._id, {
            forgot_password_otp: "",
            forgot_password_expiry: ""
        })

        return response.json({
            message: "OTP सही है",
            error: false,
            success: true
        })

    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

// ============================================
// RESET PASSWORD
// ============================================
export async function resetpassword(request, response) {
    try {
        const { email, mobile, newPassword, confirmPassword } = request.body

        if ((!email && !mobile) || !newPassword || !confirmPassword) {
            return response.status(400).json({
                message: "सभी जानकारी भरें",
                error: true,
                success: false
            })
        }

        // Find user
        const query = mobile 
            ? { mobile: parseInt(mobile) } 
            : { email: email }

        const user = await UserModel.findOne(query)

        if (!user) {
            return response.status(400).json({
                message: "यूज़र नहीं मिला",
                error: true,
                success: false
            })
        }

        if (newPassword !== confirmPassword) {
            return response.status(400).json({
                message: "दोनों पासवर्ड एक जैसे होने चाहिए",
                error: true,
                success: false,
            })
        }

        const salt = await bcryptjs.genSalt(10)
        const hashPassword = await bcryptjs.hash(newPassword, salt)

        const update = await UserModel.findByIdAndUpdate(user._id, {
            password: hashPassword
        })

        return response.json({
            message: "पासवर्ड बदल दिया गया है",
            error: false,
            success: true
        })

    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

// ============================================
// REFRESH TOKEN
// ============================================
export async function refreshToken(request, response) {
    try {
        const refreshToken = request.cookies.refreshToken || request?.headers?.authorization?.split(" ")[1]

        if (!refreshToken) {
            return response.status(401).json({
                message: "Invalid token",
                error: true,
                success: false
            })
        }

        const verifyToken = await jwt.verify(refreshToken, process.env.SECRET_KEY_REFRESH_TOKEN)

        if (!verifyToken) {
            return response.status(401).json({
                message: "token is expired",
                error: true,
                success: false
            })
        }

        const userId = verifyToken?._id

        const newAccessToken = await generatedAccessToken(userId)

        const cookiesOption = {
            httpOnly: true,
            secure: true,
            sameSite: "None"
        }

        response.cookie('accessToken', newAccessToken, cookiesOption)

        return response.json({
            message: "New Access token generated",
            error: false,
            success: true,
            data: {
                accessToken: newAccessToken
            }
        })

    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

// ============================================
// GET USER DETAILS
// ============================================
export async function userDetails(request, response) {
    try {
        const userId = request.userId

        const user = await UserModel.findById(userId).select('-password -refresh_token')

        return response.json({
            message: 'user details',
            data: user,
            error: false,
            success: true
        })
    } catch (error) {
        return response.status(500).json({
            message: "Something is wrong",
            error: true,
            success: false
        })
    }
}