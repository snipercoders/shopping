
// // server/models/User.model.js - UPDATED FOR DUGILO

// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema({
//     name : {
//         type : String,
//         required : [true,"Provide name"]
//     },
//     email : {
//         type : String,
//         required : [true, "provide email"],
//         unique : true
//     },
//     password : {
//         type : String,
//         required : [true, "provide password"]
//     },
//     avatar : {
//         type : String,
//         default : ""
//     },
//     mobile : {
//         type : Number,
//         default : null,
//         // Make mobile unique and required later for Dugilo
//         // unique: true,
//         // required: [true, "Mobile number required"]
//     },
//     refresh_token : {
//         type : String,
//         default : ""
//     },
//     verify_email : {
//         type : Boolean,
//         default : false
//     },
//     last_login_date : {
//         type : Date,
//         default : ""
//     },
//     status : {
//         type : String,
//         enum : ["Active","Inactive","Suspended"],
//         default : "Active"
//     },
//     address_details : [
//         {
//             type : mongoose.Schema.ObjectId,
//             ref : 'address'
//         }
//     ],
//     shopping_cart : [
//         {
//             type : mongoose.Schema.ObjectId,
//             ref : 'cartProduct'
//         }
//     ],
//     orderHistory : [
//         {
//             type : mongoose.Schema.ObjectId,
//             ref : 'order'
//         }
//     ],
//     forgot_password_otp : {
//         type : String,
//         default : null
//     },
//     forgot_password_expiry : {
//         type : Date,
//         default : ""
//     },
//     role : {
//         type : String,
//         // UPDATED: Add Dugilo-specific roles
//         enum : ['CUSTOMER', 'SHOPKEEPER', 'RIDER', 'ADMIN', 'SUPERADMIN'],
//         default : "CUSTOMER"  // Changed from USER to CUSTOMER
//     },
//     // NEW FIELDS FOR DUGILO
//     location : {
//         type : {
//             type : String,
//             enum : ['Point'],
//             default : 'Point'
//         },
//         coordinates : {
//             type : [Number],  // [longitude, latitude]
//             default : [0, 0]
//         },
//         address : {
//             type : String,
//             default : ""
//         },
//         area : {
//             type : String,
//             default : ""  // Chenani, Ramnagar, etc.
//         }
//     },
//     // For Shopkeepers
//     shopDetails : {
//         shopName : {
//             type : String,
//             default : ""
//         },
//         coverageRadius : {
//             type : Number,
//             default : 2  // km
//         },
//         teamMembers : [{
//             name : String,
//             whatsapp : String
//         }],
//         isActive : {
//             type : Boolean,
//             default : true
//         }
//     },
//     // For Riders
//     riderDetails : {
//         vehicleType : {
//             type : String,
//             enum : ['bike', 'scooter', 'bicycle'],
//             default : 'bike'
//         },
//         vehicleNumber : {
//             type : String,
//             default : ""
//         },
//         isAvailable : {
//             type : Boolean,
//             default : true
//         },
//         currentOrder : {
//             type : mongoose.Schema.ObjectId,
//             ref : 'order',
//             default : null
//         }
//     },
//     // Payment tracking
//     earnings : {
//         today : {
//             type : Number,
//             default : 0
//         },
//         thisMonth : {
//             type : Number,
//             default : 0
//         },
//         pending : {
//             type : Number,
//             default : 0
//         }
//     }
// },{
//     timestamps : true
// })

// // Create geospatial index for location-based queries
// userSchema.index({ 'location.coordinates': '2dsphere' })

// const UserModel = mongoose.model("User", userSchema)

// export default UserModel













// server/models/user.model.js - UPDATED WITH ALL IMPORTANT FIELDS

import mongoose from 'mongoose'

const addressSchema = new mongoose.Schema({
    address_line: { type: String, default: "" },
    city: { type: String, default: "" },
    state: { type: String, default: "" },
    pincode: { type: String, default: "" },
    country: { type: String, default: "" },
    mobile: { type: String, default: "" },
    status: { type: Boolean, default: true }
}, { _id: true })

const locationSchema = new mongoose.Schema({
    type: { type: String, default: "Point" },
    coordinates: { type: [Number], default: [0, 0] } // [longitude, latitude]
}, { _id: false })

const shopDetailsSchema = new mongoose.Schema({
    shopName: { type: String, default: "" },
    shopAddress: { type: String, default: "" },
    shopLicense: { type: String, default: "" },
    isVerified: { type: Boolean, default: false },
    commission: { type: Number, default: 0 }
}, { _id: false })

const riderDetailsSchema = new mongoose.Schema({
    vehicleType: { type: String, default: "" }, // bike, scooter, cycle
    vehicleNumber: { type: String, default: "" },
    drivingLicense: { type: String, default: "" },
    isAvailable: { type: Boolean, default: false },
    currentLocation: locationSchema
}, { _id: false })

const earningsSchema = new mongoose.Schema({
    totalEarnings: { type: Number, default: 0 },
    pendingAmount: { type: Number, default: 0 },
    withdrawnAmount: { type: Number, default: 0 },
    lastWithdrawal: { type: Date, default: null }
}, { _id: false })

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"]
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true
    },
    password: {
        type: String,
        required: [true, "Password is required"]
    },
    avatar: {
        type: String,
        default: ""
    },
    mobile: {
        type: Number,
        required: [true, "Mobile number is required"],
        unique: true
    },
    refresh_token: {
        type: String,
        default: ""
    },
    verify_email: {
        type: Boolean,
        default: false
    },
    last_login_date: {
        type: Date,
        default: null
    },
    status: {
        type: String,
        enum: ["Active", "Inactive", "Blocked"],
        default: "Active"
    },
    address_details: {
        type: [addressSchema],
        default: []
    },
    shopping_cart: {
        type: [
            {
                type: mongoose.Schema.ObjectId,
                ref: 'cartproduct'
            }
        ],
        default: []
    },
    orderHistory: {
        type: [
            {
                type: mongoose.Schema.ObjectId,
                ref: 'order'
            }
        ],
        default: []
    },
    forgot_password_otp: {
        type: String,
        default: null
    },
    forgot_password_expiry: {
        type: Date,
        default: null
    },
    role: {
        type: String,
        enum: ['CUSTOMER', 'ADMIN', 'SUPERADMIN', 'SHOPKEEPER', 'RIDER'],
        default: 'CUSTOMER'
    },
    location: {
        type: locationSchema,
        default: { type: "Point", coordinates: [0, 0] }
    },
    shopDetails: {
        type: shopDetailsSchema,
        default: {}
    },
    riderDetails: {
        type: riderDetailsSchema,
        default: {}
    },
    earnings: {
        type: earningsSchema,
        default: {
            totalEarnings: 0,
            pendingAmount: 0,
            withdrawnAmount: 0,
            lastWithdrawal: null
        }
    }
}, {
    timestamps: true
})

// Index for geospatial queries
userSchema.index({ location: '2dsphere' })

const UserModel = mongoose.model('user', userSchema)

export default UserModel