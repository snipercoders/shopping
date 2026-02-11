// //src/pages/UploadProduct.jsx

// import React, { useState } from 'react'
// import { FaCloudUploadAlt } from "react-icons/fa";
// import uploadImage from '../utils/UploadImage';
// import Loading from '../components/Loading';
// import ViewImage from '../components/ViewImage';
// import { MdDelete } from "react-icons/md";
// import { useSelector } from 'react-redux'
// import { IoClose } from "react-icons/io5";
// import AddFieldComponent from '../components/AddFieldComponent';
// import Axios from '../utils/Axios';
// import SummaryApi from '../common/SummaryApi';
// import AxiosToastError from '../utils/AxiosToastError';
// import successAlert from '../utils/SuccessAlert';
// import { useEffect } from 'react';

// const UploadProduct = () => {
//   const [data,setData] = useState({
//       name : "",
//       image : [],
//       category : [],
//       subCategory : [],
//       unit : "",
//       stock : "",
//       price : "",
//       discount : "",
//       description : "",
//       more_details : {},
//   })
//   const [imageLoading,setImageLoading] = useState(false)
//   const [ViewImageURL,setViewImageURL] = useState("")
//   const allCategory = useSelector(state => state.product.allCategory)
//   const [selectCategory,setSelectCategory] = useState("")
//   const [selectSubCategory,setSelectSubCategory] = useState("")
//   const allSubCategory = useSelector(state => state.product.allSubCategory)

//   const [openAddField,setOpenAddField] = useState(false)
//   const [fieldName,setFieldName] = useState("")


//   const handleChange = (e)=>{
//     const { name, value} = e.target 

//     setData((preve)=>{
//       return{
//           ...preve,
//           [name]  : value
//       }
//     })
//   }

//   const handleUploadImage = async(e)=>{
//     const file = e.target.files[0]

//     if(!file){
//       return 
//     }
//     setImageLoading(true)
//     const response = await uploadImage(file)
//     const { data : ImageResponse } = response
//     const imageUrl = ImageResponse.data.url 

//     setData((preve)=>{
//       return{
//         ...preve,
//         image : [...preve.image,imageUrl]
//       }
//     })
//     setImageLoading(false)

//   }

//   const handleDeleteImage = async(index)=>{
//       data.image.splice(index,1)
//       setData((preve)=>{
//         return{
//             ...preve
//         }
//       })
//   }

//   const handleRemoveCategory = async(index)=>{
//     data.category.splice(index,1)
//     setData((preve)=>{
//       return{
//         ...preve
//       }
//     })
//   }
//   const handleRemoveSubCategory = async(index)=>{
//       data.subCategory.splice(index,1)
//       setData((preve)=>{
//         return{
//           ...preve
//         }
//       })
//   }

//   const handleAddField = ()=>{
//     setData((preve)=>{
//       return{
//           ...preve,
//           more_details : {
//             ...preve.more_details,
//             [fieldName] : ""
//           }
//       }
//     })
//     setFieldName("")
//     setOpenAddField(false)
//   }

//   const handleSubmit = async(e)=>{
//     e.preventDefault()
//     console.log("data",data)

//     try {
//       const response = await Axios({
//           ...SummaryApi.createProduct,
//           data : data
//       })
//       const { data : responseData} = response

//       if(responseData.success){
//           successAlert(responseData.message)
//           setData({
//             name : "",
//             image : [],
//             category : [],
//             subCategory : [],
//             unit : "",
//             stock : "",
//             price : "",
//             discount : "",
//             description : "",
//             more_details : {},
//           })

//       }
//     } catch (error) {
//         AxiosToastError(error)
//     }


//   }

//   // useEffect(()=>{
//   //   successAlert("Upload successfully")
//   // },[])
//   return (
//     <section className=''>
//         <div className='p-2   bg-white shadow-md flex items-center justify-between'>
//             <h2 className='font-semibold'>Upload Product</h2>
//         </div>
//         <div className='grid p-3'>
//             <form className='grid gap-4' onSubmit={handleSubmit}>
//                 <div className='grid gap-1'>
//                   <label htmlFor='name' className='font-medium'>Name</label>
//                   <input 
//                     id='name'
//                     type='text'
//                     placeholder='Enter product name'
//                     name='name'
//                     value={data.name}
//                     onChange={handleChange}
//                     required
//                     className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded'
//                   />
//                 </div>
//                 <div className='grid gap-1'>
//                   <label htmlFor='description' className='font-medium'>Description</label>
//                   <textarea 
//                     id='description'
//                     type='text'
//                     placeholder='Enter product description'
//                     name='description'
//                     value={data.description}
//                     onChange={handleChange}
//                     required
//                     multiple 
//                     rows={3}
//                     className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded resize-none'
//                   />
//                 </div>
//                 <div>
//                     <p className='font-medium'>Image</p>
//                     <div>
//                       <label htmlFor='productImage' className='bg-blue-50 h-24 border rounded flex justify-center items-center cursor-pointer'>
//                           <div className='text-center flex justify-center items-center flex-col'>
//                             {
//                               imageLoading ?  <Loading/> : (
//                                 <>
//                                    <FaCloudUploadAlt size={35}/>
//                                    <p>Upload Image</p>
//                                 </>
//                               )
//                             }
//                           </div>
//                           <input 
//                             type='file'
//                             id='productImage'
//                             className='hidden'
//                             accept='image/*'
//                             onChange={handleUploadImage}
//                           />
//                       </label>
//                       {/**display uploded image*/}
//                       <div className='flex flex-wrap gap-4'>
//                         {
//                           data.image.map((img,index) =>{
//                               return(
//                                 <div key={img+index} className='h-20 mt-1 w-20 min-w-20 bg-blue-50 border relative group'>
//                                   <img
//                                     src={img}
//                                     alt={img}
//                                     className='w-full h-full object-scale-down cursor-pointer' 
//                                     onClick={()=>setViewImageURL(img)}
//                                   />
//                                   <div onClick={()=>handleDeleteImage(index)} className='absolute bottom-0 right-0 p-1 bg-red-600 hover:bg-red-600 rounded text-white hidden group-hover:block cursor-pointer'>
//                                     <MdDelete/>
//                                   </div>
//                                 </div>
//                               )
//                           })
//                         }
//                       </div>
//                     </div>

//                 </div>
//                 <div className='grid gap-1'>
//                   <label className='font-medium'>Category</label>
//                   <div>
//                     <select
//                       className='bg-blue-50 border w-full p-2 rounded'
//                       value={selectCategory}
//                       onChange={(e)=>{
//                         const value = e.target.value 
//                         const category = allCategory.find(el => el._id === value )
                        
//                         setData((preve)=>{
//                           return{
//                             ...preve,
//                             category : [...preve.category,category],
//                           }
//                         })
//                         setSelectCategory("")
//                       }}
//                     >
//                       <option value={""}>Select Category</option>
//                       {
//                         allCategory.map((c,index)=>{
//                           return(
//                             <option value={c?._id}>{c.name}</option>
//                           )
//                         })
//                       }
//                     </select>
//                     <div className='flex flex-wrap gap-3'>
//                       {
//                         data.category.map((c,index)=>{
//                           return(
//                             <div key={c._id+index+"productsection"} className='text-sm flex items-center gap-1 bg-blue-50 mt-2'>
//                               <p>{c.name}</p>
//                               <div className='hover:text-red-500 cursor-pointer' onClick={()=>handleRemoveCategory(index)}>
//                                 <IoClose size={20}/>
//                               </div>
//                             </div>
//                           )
//                         })
//                       }
//                     </div>
//                   </div>
//                 </div>
//                 <div className='grid gap-1'>
//                   <label className='font-medium'>Sub Category</label>
//                   <div>
//                     <select
//                       className='bg-blue-50 border w-full p-2 rounded'
//                       value={selectSubCategory}
//                       onChange={(e)=>{
//                         const value = e.target.value 
//                         const subCategory = allSubCategory.find(el => el._id === value )

//                         setData((preve)=>{
//                           return{
//                             ...preve,
//                             subCategory : [...preve.subCategory,subCategory]
//                           }
//                         })
//                         setSelectSubCategory("")
//                       }}
//                     >
//                       <option value={""} className='text-neutral-600'>Select Sub Category</option>
//                       {
//                         allSubCategory.map((c,index)=>{
//                           return(
//                             <option value={c?._id}>{c.name}</option>
//                           )
//                         })
//                       }
//                     </select>
//                     <div className='flex flex-wrap gap-3'>
//                       {
//                         data.subCategory.map((c,index)=>{
//                           return(
//                             <div key={c._id+index+"productsection"} className='text-sm flex items-center gap-1 bg-blue-50 mt-2'>
//                               <p>{c.name}</p>
//                               <div className='hover:text-red-500 cursor-pointer' onClick={()=>handleRemoveSubCategory(index)}>
//                                 <IoClose size={20}/>
//                               </div>
//                             </div>
//                           )
//                         })
//                       }
//                     </div>
//                   </div>
//                 </div>

//                 <div className='grid gap-1'>
//                   <label htmlFor='unit' className='font-medium'>Unit</label>
//                   <input 
//                     id='unit'
//                     type='text'
//                     placeholder='Enter product unit'
//                     name='unit'
//                     value={data.unit}
//                     onChange={handleChange}
//                     required
//                     className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded'
//                   />
//                 </div>

//                 <div className='grid gap-1'>
//                   <label htmlFor='stock' className='font-medium'>Number of Stock</label>
//                   <input 
//                     id='stock'
//                     type='number'
//                     placeholder='Enter product stock'
//                     name='stock'
//                     value={data.stock}
//                     onChange={handleChange}
//                     required
//                     className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded'
//                   />
//                 </div>

//                 <div className='grid gap-1'>
//                   <label htmlFor='price' className='font-medium'>Price</label>
//                   <input 
//                     id='price'
//                     type='number'
//                     placeholder='Enter product price'
//                     name='price'
//                     value={data.price}
//                     onChange={handleChange}
//                     required
//                     className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded'
//                   />
//                 </div>

//                 <div className='grid gap-1'>
//                   <label htmlFor='discount' className='font-medium'>Discount</label>
//                   <input 
//                     id='discount'
//                     type='number'
//                     placeholder='Enter product discount'
//                     name='discount'
//                     value={data.discount}
//                     onChange={handleChange}
//                     required
//                     className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded'
//                   />
//                 </div>


//                 {/**add more field**/}
//                   {
//                     Object?.keys(data?.more_details)?.map((k,index)=>{
//                         return(
//                           <div className='grid gap-1'>
//                             <label htmlFor={k} className='font-medium'>{k}</label>
//                             <input 
//                               id={k}
//                               type='text'
//                               value={data?.more_details[k]}
//                               onChange={(e)=>{
//                                   const value = e.target.value 
//                                   setData((preve)=>{
//                                     return{
//                                         ...preve,
//                                         more_details : {
//                                           ...preve.more_details,
//                                           [k] : value
//                                         }
//                                     }
//                                   })
//                               }}
//                               required
//                               className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded'
//                             />
//                           </div>
//                         )
//                     })
//                   }

//                 <div onClick={()=>setOpenAddField(true)} className=' hover:bg-primary-200 bg-white py-1 px-3 w-32 text-center font-semibold border border-primary-200 hover:text-neutral-900 cursor-pointer rounded'>
//                   Add Fields
//                 </div>

//                 <button
//                   className='bg-primary-100 hover:bg-primary-200 py-2 rounded font-semibold'
//                 >
//                   Submit
//                 </button>
//             </form>
//         </div>

//         {
//           ViewImageURL && (
//             <ViewImage url={ViewImageURL} close={()=>setViewImageURL("")}/>
//           )
//         }

//         {
//           openAddField && (
//             <AddFieldComponent 
//               value={fieldName}
//               onChange={(e)=>setFieldName(e.target.value)}
//               submit={handleAddField}
//               close={()=>setOpenAddField(false)} 
//             />
//           )
//         }
//     </section>
//   )
// }

// export default UploadProduct














// //src/pages/UploadProduct.jsx

// import React, { useState } from 'react'
// import { FaCloudUploadAlt } from "react-icons/fa";
// import uploadImage from '../utils/UploadImage';
// import Loading from '../components/Loading';
// import ViewImage from '../components/ViewImage';
// import { MdDelete } from "react-icons/md";
// import { useSelector } from 'react-redux'
// import { IoClose } from "react-icons/io5";
// import AddFieldComponent from '../components/AddFieldComponent';
// import Axios from '../utils/Axios';
// import SummaryApi from '../common/SummaryApi';
// import AxiosToastError from '../utils/AxiosToastError';
// import successAlert from '../utils/SuccessAlert';
// import { useEffect } from 'react';

// const UploadProduct = () => {
//   const [data,setData] = useState({
//       name : "",
//       image : [],
//       category : [],
//       subCategory : [],
//       unit : "",
//       stock : "",
//       price : "",
//       discount : "",
//       description : "",
//       more_details : {},
//   })
//   const [imageLoading,setImageLoading] = useState(false)
//   const [ViewImageURL,setViewImageURL] = useState("")
//   const allCategory = useSelector(state => state.product.allCategory)
//   const [selectCategory,setSelectCategory] = useState("")
//   const [manualCategory,setManualCategory] = useState("")
//   const [selectSubCategory,setSelectSubCategory] = useState("")
//   const [manualSubCategory,setManualSubCategory] = useState("")
//   const allSubCategory = useSelector(state => state.product.allSubCategory)

//   const [openAddField,setOpenAddField] = useState(false)
//   const [fieldName,setFieldName] = useState("")


//   const handleChange = (e)=>{
//     const { name, value} = e.target 

//     setData((preve)=>{
//       return{
//           ...preve,
//           [name]  : value
//       }
//     })
//   }

//   const handleUploadImage = async(e)=>{
//     const file = e.target.files[0]

//     if(!file){
//       return 
//     }
//     setImageLoading(true)
//     const response = await uploadImage(file)
//     const { data : ImageResponse } = response
//     const imageUrl = ImageResponse.data.url 

//     setData((preve)=>{
//       return{
//         ...preve,
//         image : [...preve.image,imageUrl]
//       }
//     })
//     setImageLoading(false)

//   }

//   const handleDeleteImage = async(index)=>{
//       data.image.splice(index,1)
//       setData((preve)=>{
//         return{
//             ...preve
//         }
//       })
//   }

//   const handleRemoveCategory = async(index)=>{
//     data.category.splice(index,1)
//     setData((preve)=>{
//       return{
//         ...preve
//       }
//     })
//   }
//   const handleRemoveSubCategory = async(index)=>{
//       data.subCategory.splice(index,1)
//       setData((preve)=>{
//         return{
//           ...preve
//         }
//       })
//   }

//   // Handle manual category addition
//   const handleAddManualCategory = () => {
//     if(manualCategory.trim()){
//       const newCategory = {
//         _id: `manual-${Date.now()}`, // Temporary ID for manual entries
//         name: manualCategory.trim()
//       }
//       setData((preve)=>{
//         return{
//           ...preve,
//           category : [...preve.category, newCategory]
//         }
//       })
//       setManualCategory("")
//     }
//   }

//   // Handle manual subcategory addition
//   const handleAddManualSubCategory = () => {
//     if(manualSubCategory.trim()){
//       const newSubCategory = {
//         _id: `manual-${Date.now()}`, // Temporary ID for manual entries
//         name: manualSubCategory.trim()
//       }
//       setData((preve)=>{
//         return{
//           ...preve,
//           subCategory : [...preve.subCategory, newSubCategory]
//         }
//       })
//       setManualSubCategory("")
//     }
//   }

//   const handleAddField = ()=>{
//     setData((preve)=>{
//       return{
//           ...preve,
//           more_details : {
//             ...preve.more_details,
//             [fieldName] : ""
//           }
//       }
//     })
//     setFieldName("")
//     setOpenAddField(false)
//   }

//   const handleSubmit = async(e)=>{
//     e.preventDefault()
//     console.log("data",data)

//     try {
//       const response = await Axios({
//           ...SummaryApi.createProduct,
//           data : data
//       })
//       const { data : responseData} = response

//       if(responseData.success){
//           successAlert(responseData.message)
//           setData({
//             name : "",
//             image : [],
//             category : [],
//             subCategory : [],
//             unit : "",
//             stock : "",
//             price : "",
//             discount : "",
//             description : "",
//             more_details : {},
//           })

//       }
//     } catch (error) {
//         AxiosToastError(error)
//     }


//   }

//   // useEffect(()=>{
//   //   successAlert("Upload successfully")
//   // },[])
//   return (
//     <section className=''>
//         <div className='p-2   bg-white shadow-md flex items-center justify-between'>
//             <h2 className='font-semibold'>Upload Product</h2>
//         </div>
//         <div className='grid p-3'>
//             <form className='grid gap-4' onSubmit={handleSubmit}>
//                 <div className='grid gap-1'>
//                   <label htmlFor='name' className='font-medium'>Name</label>
//                   <input 
//                     id='name'
//                     type='text'
//                     placeholder='Enter product name'
//                     name='name'
//                     value={data.name}
//                     onChange={handleChange}
//                     required
//                     className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded'
//                   />
//                 </div>
//                 <div className='grid gap-1'>
//                   <label htmlFor='description' className='font-medium'>Description</label>
//                   <textarea 
//                     id='description'
//                     type='text'
//                     placeholder='Enter product description'
//                     name='description'
//                     value={data.description}
//                     onChange={handleChange}
//                     required
//                     multiple 
//                     rows={3}
//                     className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded resize-none'
//                   />
//                 </div>
//                 <div>
//                     <p className='font-medium'>Image</p>
//                     <div>
//                       <label htmlFor='productImage' className='bg-blue-50 h-24 border rounded flex justify-center items-center cursor-pointer'>
//                           <div className='text-center flex justify-center items-center flex-col'>
//                             {
//                               imageLoading ?  <Loading/> : (
//                                 <>
//                                    <FaCloudUploadAlt size={35}/>
//                                    <p>Upload Image</p>
//                                 </>
//                               )
//                             }
//                           </div>
//                           <input 
//                             type='file'
//                             id='productImage'
//                             className='hidden'
//                             accept='image/*'
//                             onChange={handleUploadImage}
//                           />
//                       </label>
//                       {/**display uploded image*/}
//                       <div className='flex flex-wrap gap-4'>
//                         {
//                           data.image.map((img,index) =>{
//                               return(
//                                 <div key={img+index} className='h-20 mt-1 w-20 min-w-20 bg-blue-50 border relative group'>
//                                   <img
//                                     src={img}
//                                     alt={img}
//                                     className='w-full h-full object-scale-down cursor-pointer' 
//                                     onClick={()=>setViewImageURL(img)}
//                                   />
//                                   <div onClick={()=>handleDeleteImage(index)} className='absolute bottom-0 right-0 p-1 bg-red-600 hover:bg-red-600 rounded text-white hidden group-hover:block cursor-pointer'>
//                                     <MdDelete/>
//                                   </div>
//                                 </div>
//                               )
//                           })
//                         }
//                       </div>
//                     </div>

//                 </div>
                
//                 {/* Category Section with Dropdown and Manual Input */}
//                 <div className='grid gap-1'>
//                   <label className='font-medium'>Category</label>
//                   <div className='grid gap-2'>
//                     {/* Dropdown Selection */}
//                     <select
//                       className='bg-blue-50 border w-full p-2 rounded'
//                       value={selectCategory}
//                       onChange={(e)=>{
//                         const value = e.target.value 
//                         const category = allCategory.find(el => el._id === value )
                        
//                         setData((preve)=>{
//                           return{
//                             ...preve,
//                             category : [...preve.category,category],
//                           }
//                         })
//                         setSelectCategory("")
//                       }}
//                     >
//                       <option value={""}>Select Category</option>
//                       {
//                         allCategory.map((c,index)=>{
//                           return(
//                             <option key={c._id} value={c?._id}>{c.name}</option>
//                           )
//                         })
//                       }
//                     </select>

//                     {/* Manual Input */}
//                     <div className='flex gap-2'>
//                       <input 
//                         type='text'
//                         placeholder='Or enter category manually'
//                         value={manualCategory}
//                         onChange={(e)=>setManualCategory(e.target.value)}
//                         onKeyPress={(e)=>{
//                           if(e.key === 'Enter'){
//                             e.preventDefault()
//                             handleAddManualCategory()
//                           }
//                         }}
//                         className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded flex-1'
//                       />
//                       <button
//                         type='button'
//                         onClick={handleAddManualCategory}
//                         className='bg-primary-100 hover:bg-primary-200 px-4 py-2 rounded font-semibold'
//                       >
//                         Add
//                       </button>
//                     </div>

//                     {/* Display Selected Categories */}
//                     <div className='flex flex-wrap gap-3'>
//                       {
//                         data.category.map((c,index)=>{
//                           return(
//                             <div key={c._id+index+"productsection"} className='text-sm flex items-center gap-1 bg-blue-50 mt-2 px-2 py-1 rounded'>
//                               <p>{c.name}</p>
//                               <div className='hover:text-red-500 cursor-pointer' onClick={()=>handleRemoveCategory(index)}>
//                                 <IoClose size={20}/>
//                               </div>
//                             </div>
//                           )
//                         })
//                       }
//                     </div>
//                   </div>
//                 </div>

//                 {/* Sub Category Section with Dropdown and Manual Input */}
//                 <div className='grid gap-1'>
//                   <label className='font-medium'>Sub Category</label>
//                   <div className='grid gap-2'>
//                     {/* Dropdown Selection */}
//                     <select
//                       className='bg-blue-50 border w-full p-2 rounded'
//                       value={selectSubCategory}
//                       onChange={(e)=>{
//                         const value = e.target.value 
//                         const subCategory = allSubCategory.find(el => el._id === value )

//                         setData((preve)=>{
//                           return{
//                             ...preve,
//                             subCategory : [...preve.subCategory,subCategory]
//                           }
//                         })
//                         setSelectSubCategory("")
//                       }}
//                     >
//                       <option value={""} className='text-neutral-600'>Select Sub Category</option>
//                       {
//                         allSubCategory.map((c,index)=>{
//                           return(
//                             <option key={c._id} value={c?._id}>{c.name}</option>
//                           )
//                         })
//                       }
//                     </select>

//                     {/* Manual Input */}
//                     <div className='flex gap-2'>
//                       <input 
//                         type='text'
//                         placeholder='Or enter sub category manually'
//                         value={manualSubCategory}
//                         onChange={(e)=>setManualSubCategory(e.target.value)}
//                         onKeyPress={(e)=>{
//                           if(e.key === 'Enter'){
//                             e.preventDefault()
//                             handleAddManualSubCategory()
//                           }
//                         }}
//                         className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded flex-1'
//                       />
//                       <button
//                         type='button'
//                         onClick={handleAddManualSubCategory}
//                         className='bg-primary-100 hover:bg-primary-200 px-4 py-2 rounded font-semibold'
//                       >
//                         Add
//                       </button>
//                     </div>

//                     {/* Display Selected Sub Categories */}
//                     <div className='flex flex-wrap gap-3'>
//                       {
//                         data.subCategory.map((c,index)=>{
//                           return(
//                             <div key={c._id+index+"productsection"} className='text-sm flex items-center gap-1 bg-blue-50 mt-2 px-2 py-1 rounded'>
//                               <p>{c.name}</p>
//                               <div className='hover:text-red-500 cursor-pointer' onClick={()=>handleRemoveSubCategory(index)}>
//                                 <IoClose size={20}/>
//                               </div>
//                             </div>
//                           )
//                         })
//                       }
//                     </div>
//                   </div>
//                 </div>

//                 <div className='grid gap-1'>
//                   <label htmlFor='unit' className='font-medium'>Unit</label>
//                   <input 
//                     id='unit'
//                     type='text'
//                     placeholder='Enter product unit'
//                     name='unit'
//                     value={data.unit}
//                     onChange={handleChange}
//                     required
//                     className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded'
//                   />
//                 </div>

//                 <div className='grid gap-1'>
//                   <label htmlFor='stock' className='font-medium'>Number of Stock</label>
//                   <input 
//                     id='stock'
//                     type='number'
//                     placeholder='Enter product stock'
//                     name='stock'
//                     value={data.stock}
//                     onChange={handleChange}
//                     required
//                     className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded'
//                   />
//                 </div>

//                 <div className='grid gap-1'>
//                   <label htmlFor='price' className='font-medium'>Price</label>
//                   <input 
//                     id='price'
//                     type='number'
//                     placeholder='Enter product price'
//                     name='price'
//                     value={data.price}
//                     onChange={handleChange}
//                     required
//                     className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded'
//                   />
//                 </div>

//                 <div className='grid gap-1'>
//                   <label htmlFor='discount' className='font-medium'>Discount</label>
//                   <input 
//                     id='discount'
//                     type='number'
//                     placeholder='Enter product discount'
//                     name='discount'
//                     value={data.discount}
//                     onChange={handleChange}
//                     required
//                     className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded'
//                   />
//                 </div>


//                 {/**add more field**/}
//                   {
//                     Object?.keys(data?.more_details)?.map((k,index)=>{
//                         return(
//                           <div key={k+index} className='grid gap-1'>
//                             <label htmlFor={k} className='font-medium'>{k}</label>
//                             <input 
//                               id={k}
//                               type='text'
//                               value={data?.more_details[k]}
//                               onChange={(e)=>{
//                                   const value = e.target.value 
//                                   setData((preve)=>{
//                                     return{
//                                         ...preve,
//                                         more_details : {
//                                           ...preve.more_details,
//                                           [k] : value
//                                         }
//                                     }
//                                   })
//                               }}
//                               required
//                               className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded'
//                             />
//                           </div>
//                         )
//                     })
//                   }

//                 <div onClick={()=>setOpenAddField(true)} className=' hover:bg-primary-200 bg-white py-1 px-3 w-32 text-center font-semibold border border-primary-200 hover:text-neutral-900 cursor-pointer rounded'>
//                   Add Fields
//                 </div>

//                 <button
//                   className='bg-primary-100 hover:bg-primary-200 py-2 rounded font-semibold'
//                 >
//                   Submit
//                 </button>
//             </form>
//         </div>

//         {
//           ViewImageURL && (
//             <ViewImage url={ViewImageURL} close={()=>setViewImageURL("")}/>
//           )
//         }

//         {
//           openAddField && (
//             <AddFieldComponent 
//               value={fieldName}
//               onChange={(e)=>setFieldName(e.target.value)}
//               submit={handleAddField}
//               close={()=>setOpenAddField(false)} 
//             />
//           )
//         }
//     </section>
//   )
// }

// export default UploadProduct












//src/pages/UploadProduct.jsx

import React, { useState } from 'react'
import { FaCloudUploadAlt } from "react-icons/fa";
import uploadImage from '../utils/UploadImage';
import Loading from '../components/Loading';
import ViewImage from '../components/ViewImage';
import { MdDelete } from "react-icons/md";
import { useSelector } from 'react-redux'
import { IoClose } from "react-icons/io5";
import AddFieldComponent from '../components/AddFieldComponent';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import AxiosToastError from '../utils/AxiosToastError';
import successAlert from '../utils/SuccessAlert';
import { useEffect } from 'react';

const UploadProduct = () => {
  const [data,setData] = useState({
      name : "",
      image : [],
      category : [],
      subCategory : [],
      unit : "",
      stock : "",
      price : "",
      discount : "",
      description : "",
      more_details : {},
  })
  const [imageLoading,setImageLoading] = useState(false)
  const [ViewImageURL,setViewImageURL] = useState("")
  const allCategory = useSelector(state => state.product.allCategory)
  const [selectCategory,setSelectCategory] = useState("")
  const [manualCategory,setManualCategory] = useState("")
  const [selectSubCategory,setSelectSubCategory] = useState("")
  const [manualSubCategory,setManualSubCategory] = useState("")
  const allSubCategory = useSelector(state => state.product.allSubCategory)

  const [openAddField,setOpenAddField] = useState(false)
  const [fieldName,setFieldName] = useState("")
  const [isCreatingCategory,setIsCreatingCategory] = useState(false)
  const [isCreatingSubCategory,setIsCreatingSubCategory] = useState(false)


  const handleChange = (e)=>{
    const { name, value} = e.target 

    setData((preve)=>{
      return{
          ...preve,
          [name]  : value
      }
    })
  }

  const handleUploadImage = async(e)=>{
    const file = e.target.files[0]

    if(!file){
      return 
    }
    setImageLoading(true)
    const response = await uploadImage(file)
    const { data : ImageResponse } = response
    const imageUrl = ImageResponse.data.url 

    setData((preve)=>{
      return{
        ...preve,
        image : [...preve.image,imageUrl]
      }
    })
    setImageLoading(false)

  }

  const handleDeleteImage = async(index)=>{
      data.image.splice(index,1)
      setData((preve)=>{
        return{
            ...preve
        }
      })
  }

  const handleRemoveCategory = async(index)=>{
    data.category.splice(index,1)
    setData((preve)=>{
      return{
        ...preve
      }
    })
  }
  
  const handleRemoveSubCategory = async(index)=>{
      data.subCategory.splice(index,1)
      setData((preve)=>{
        return{
          ...preve
        }
      })
  }

  // Handle manual category creation - EXACTLY LIKE SUBCATEGORY
  const handleAddManualCategory = async() => {
    if(!manualCategory.trim()){
      alert("Please enter a category name")
      return
    }

    // Check if category already exists in the selected list
    const alreadySelected = data.category.some(cat => 
      cat.name.toLowerCase() === manualCategory.trim().toLowerCase()
    )
    
    if(alreadySelected){
      alert("This category is already added")
      setManualCategory("")
      return
    }

    setIsCreatingCategory(true)
    try {
      console.log("Creating category with data:", { name: manualCategory.trim(), image: "https://via.placeholder.com/150" })
      console.log("API Endpoint:", SummaryApi.addCategory)
      
      // Create new category in database
      const response = await Axios({
        ...SummaryApi.addCategory,  // Changed from createCategory to addCategory
        data: {
          name: manualCategory.trim(),
          image: "https://via.placeholder.com/150"  // Placeholder image since backend requires it
        }
      })
      
      console.log("Full API Response:", response)
      
      const { data: responseData } = response
      
      console.log("Response Data:", responseData)
      
      if(responseData.success){
        // Add the newly created category to the product
        const newCategory = responseData.data
        setData((preve)=>{
          return{
            ...preve,
            category : [...preve.category, newCategory]
          }
        })
        setManualCategory("")
        successAlert("Category created and added successfully")
      } else {
        console.log("API returned success: false")
        alert(responseData.message || "Failed to create category")
      }
    } catch (error) {
      console.error("Category creation error:", error)
      console.error("Error response:", error.response)
      AxiosToastError(error)
    } finally {
      setIsCreatingCategory(false)
    }
  }

  // Handle manual subcategory creation
  const handleAddManualSubCategory = async() => {
    if(!manualSubCategory.trim()){
      alert("Please enter a sub category name")
      return
    }

    // Check if subcategory already exists in the selected list
    const alreadySelected = data.subCategory.some(subCat => 
      subCat.name.toLowerCase() === manualSubCategory.trim().toLowerCase()
    )
    
    if(alreadySelected){
      alert("This sub category is already added")
      setManualSubCategory("")
      return
    }

    setIsCreatingSubCategory(true)
    try {
      console.log("Creating subcategory with data:", { name: manualSubCategory.trim(), image: "" })
      console.log("API Endpoint:", SummaryApi.createSubCategory)
      
      // Create new subcategory in database
      const response = await Axios({
        ...SummaryApi.createSubCategory,
        data: {
          name: manualSubCategory.trim(),
          image: ""
        }
      })
      
      console.log("Full API Response:", response)
      
      const { data: responseData } = response
      
      console.log("Response Data:", responseData)
      
      if(responseData.success){
        // Add the newly created subcategory to the product
        const newSubCategory = responseData.data
        setData((preve)=>{
          return{
            ...preve,
            subCategory : [...preve.subCategory, newSubCategory]
          }
        })
        setManualSubCategory("")
        successAlert("Sub Category created and added successfully")
      } else {
        console.log("API returned success: false")
        alert(responseData.message || "Failed to create sub category")
      }
    } catch (error) {
      console.error("SubCategory creation error:", error)
      console.error("Error response:", error.response)
      AxiosToastError(error)
    } finally {
      setIsCreatingSubCategory(false)
    }
  }

  const handleAddField = ()=>{
    setData((preve)=>{
      return{
          ...preve,
          more_details : {
            ...preve.more_details,
            [fieldName] : ""
          }
      }
    })
    setFieldName("")
    setOpenAddField(false)
  }

  const handleSubmit = async(e)=>{
    e.preventDefault()
    
    // Extract only the IDs for category and subCategory to match the schema
    const submitData = {
      ...data,
      category: data.category.map(cat => cat._id),
      subCategory: data.subCategory.map(subCat => subCat._id)
    }
    
    console.log("data",submitData)

    try {
      const response = await Axios({
          ...SummaryApi.createProduct,
          data : submitData
      })
      const { data : responseData} = response

      if(responseData.success){
          successAlert(responseData.message)
          setData({
            name : "",
            image : [],
            category : [],
            subCategory : [],
            unit : "",
            stock : "",
            price : "",
            discount : "",
            description : "",
            more_details : {},
          })

      }
    } catch (error) {
        AxiosToastError(error)
    }


  }

  return (
    <section className=''>
        <div className='p-2   bg-white shadow-md flex items-center justify-between'>
            <h2 className='font-semibold'>Upload Product</h2>
        </div>
        <div className='grid p-3'>
            <form className='grid gap-4' onSubmit={handleSubmit}>
                <div className='grid gap-1'>
                  <label htmlFor='name' className='font-medium'>Name</label>
                  <input 
                    id='name'
                    type='text'
                    placeholder='Enter product name'
                    name='name'
                    value={data.name}
                    onChange={handleChange}
                    required
                    className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded'
                  />
                </div>
                <div className='grid gap-1'>
                  <label htmlFor='description' className='font-medium'>Description</label>
                  <textarea 
                    id='description'
                    type='text'
                    placeholder='Enter product description'
                    name='description'
                    value={data.description}
                    onChange={handleChange}
                    required
                    multiple 
                    rows={3}
                    className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded resize-none'
                  />
                </div>
                <div>
                    <p className='font-medium'>Image</p>
                    <div>
                      <label htmlFor='productImage' className='bg-blue-50 h-24 border rounded flex justify-center items-center cursor-pointer'>
                          <div className='text-center flex justify-center items-center flex-col'>
                            {
                              imageLoading ?  <Loading/> : (
                                <>
                                   <FaCloudUploadAlt size={35}/>
                                   <p>Upload Image</p>
                                </>
                              )
                            }
                          </div>
                          <input 
                            type='file'
                            id='productImage'
                            className='hidden'
                            accept='image/*'
                            onChange={handleUploadImage}
                          />
                      </label>
                      {/**display uploded image*/}
                      <div className='flex flex-wrap gap-4'>
                        {
                          data.image.map((img,index) =>{
                              return(
                                <div key={img+index} className='h-20 mt-1 w-20 min-w-20 bg-blue-50 border relative group'>
                                  <img
                                    src={img}
                                    alt={img}
                                    className='w-full h-full object-scale-down cursor-pointer' 
                                    onClick={()=>setViewImageURL(img)}
                                  />
                                  <div onClick={()=>handleDeleteImage(index)} className='absolute bottom-0 right-0 p-1 bg-red-600 hover:bg-red-600 rounded text-white hidden group-hover:block cursor-pointer'>
                                    <MdDelete/>
                                  </div>
                                </div>
                              )
                          })
                        }
                      </div>
                    </div>

                </div>
                
                {/* Category Section - EXACTLY LIKE SUBCATEGORY */}
                <div className='grid gap-1'>
                  <label className='font-medium'>Category</label>
                  <div className='grid gap-2'>
                    {/* Dropdown Selection */}
                    <select
                      className='bg-blue-50 border w-full p-2 rounded'
                      value={selectCategory}
                      onChange={(e)=>{
                        const value = e.target.value 
                        const category = allCategory.find(el => el._id === value )
                        
                        // Check if category already exists in selection
                        const alreadyExists = data.category.some(cat => cat._id === value)
                        
                        if(!alreadyExists && category){
                          setData((preve)=>{
                            return{
                              ...preve,
                              category : [...preve.category,category],
                            }
                          })
                        }
                        setSelectCategory("")
                      }}
                    >
                      <option value={""}>Select Category</option>
                      {
                        allCategory.map((c,index)=>{
                          return(
                            <option key={c._id} value={c?._id}>{c.name}</option>
                          )
                        })
                      }
                    </select>

                    {/* Manual Input */}
                    <div className='flex gap-2'>
                      <input 
                        type='text'
                        placeholder='Or create new category'
                        value={manualCategory}
                        onChange={(e)=>setManualCategory(e.target.value)}
                        onKeyPress={(e)=>{
                          if(e.key === 'Enter'){
                            e.preventDefault()
                            handleAddManualCategory()
                          }
                        }}
                        className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded flex-1'
                        disabled={isCreatingCategory}
                      />
                      <button
                        type='button'
                        onClick={handleAddManualCategory}
                        disabled={isCreatingCategory}
                        className='bg-primary-100 hover:bg-primary-200 px-4 py-2 rounded font-semibold disabled:opacity-50 disabled:cursor-not-allowed'
                      >
                        {isCreatingCategory ? 'Creating...' : 'Add'}
                      </button>
                    </div>

                    {/* Display Selected Categories */}
                    <div className='flex flex-wrap gap-3'>
                      {
                        data.category.map((c,index)=>{
                          return(
                            <div key={c._id+index+"categorysection"} className='text-sm flex items-center gap-1 bg-blue-50 mt-2 px-2 py-1 rounded'>
                              <p>{c.name}</p>
                              <div className='hover:text-red-500 cursor-pointer' onClick={()=>handleRemoveCategory(index)}>
                                <IoClose size={20}/>
                              </div>
                            </div>
                          )
                        })
                      }
                    </div>
                  </div>
                </div>

                {/* Sub Category Section */}
                <div className='grid gap-1'>
                  <label className='font-medium'>Sub Category</label>
                  <div className='grid gap-2'>
                    {/* Dropdown Selection */}
                    <select
                      className='bg-blue-50 border w-full p-2 rounded'
                      value={selectSubCategory}
                      onChange={(e)=>{
                        const value = e.target.value 
                        const subCategory = allSubCategory.find(el => el._id === value )

                        // Check if subcategory already exists in selection
                        const alreadyExists = data.subCategory.some(subCat => subCat._id === value)
                        
                        if(!alreadyExists && subCategory){
                          setData((preve)=>{
                            return{
                              ...preve,
                              subCategory : [...preve.subCategory,subCategory]
                            }
                          })
                        }
                        setSelectSubCategory("")
                      }}
                    >
                      <option value={""} className='text-neutral-600'>Select Sub Category</option>
                      {
                        allSubCategory.map((c,index)=>{
                          return(
                            <option key={c._id} value={c?._id}>{c.name}</option>
                          )
                        })
                      }
                    </select>

                    {/* Manual Input */}
                    <div className='flex gap-2'>
                      <input 
                        type='text'
                        placeholder='Or create new sub category'
                        value={manualSubCategory}
                        onChange={(e)=>setManualSubCategory(e.target.value)}
                        onKeyPress={(e)=>{
                          if(e.key === 'Enter'){
                            e.preventDefault()
                            handleAddManualSubCategory()
                          }
                        }}
                        className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded flex-1'
                        disabled={isCreatingSubCategory}
                      />
                      <button
                        type='button'
                        onClick={handleAddManualSubCategory}
                        disabled={isCreatingSubCategory}
                        className='bg-primary-100 hover:bg-primary-200 px-4 py-2 rounded font-semibold disabled:opacity-50 disabled:cursor-not-allowed'
                      >
                        {isCreatingSubCategory ? 'Creating...' : 'Add'}
                      </button>
                    </div>

                    {/* Display Selected Sub Categories */}
                    <div className='flex flex-wrap gap-3'>
                      {
                        data.subCategory.map((c,index)=>{
                          return(
                            <div key={c._id+index+"subcategorysection"} className='text-sm flex items-center gap-1 bg-blue-50 mt-2 px-2 py-1 rounded'>
                              <p>{c.name}</p>
                              <div className='hover:text-red-500 cursor-pointer' onClick={()=>handleRemoveSubCategory(index)}>
                                <IoClose size={20}/>
                              </div>
                            </div>
                          )
                        })
                      }
                    </div>
                  </div>
                </div>

                <div className='grid gap-1'>
                  <label htmlFor='unit' className='font-medium'>Unit</label>
                  <input 
                    id='unit'
                    type='text'
                    placeholder='Enter product unit'
                    name='unit'
                    value={data.unit}
                    onChange={handleChange}
                    required
                    className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded'
                  />
                </div>

                <div className='grid gap-1'>
                  <label htmlFor='stock' className='font-medium'>Number of Stock</label>
                  <input 
                    id='stock'
                    type='number'
                    placeholder='Enter product stock'
                    name='stock'
                    value={data.stock}
                    onChange={handleChange}
                    required
                    className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded'
                  />
                </div>

                <div className='grid gap-1'>
                  <label htmlFor='price' className='font-medium'>Price</label>
                  <input 
                    id='price'
                    type='number'
                    placeholder='Enter product price'
                    name='price'
                    value={data.price}
                    onChange={handleChange}
                    required
                    className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded'
                  />
                </div>

                <div className='grid gap-1'>
                  <label htmlFor='discount' className='font-medium'>Discount</label>
                  <input 
                    id='discount'
                    type='number'
                    placeholder='Enter product discount'
                    name='discount'
                    value={data.discount}
                    onChange={handleChange}
                    required
                    className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded'
                  />
                </div>


                {/**add more field**/}
                  {
                    Object?.keys(data?.more_details)?.map((k,index)=>{
                        return(
                          <div key={k+index} className='grid gap-1'>
                            <label htmlFor={k} className='font-medium'>{k}</label>
                            <input 
                              id={k}
                              type='text'
                              value={data?.more_details[k]}
                              onChange={(e)=>{
                                  const value = e.target.value 
                                  setData((preve)=>{
                                    return{
                                        ...preve,
                                        more_details : {
                                          ...preve.more_details,
                                          [k] : value
                                        }
                                    }
                                  })
                              }}
                              required
                              className='bg-blue-50 p-2 outline-none border focus-within:border-primary-200 rounded'
                            />
                          </div>
                        )
                    })
                  }

                <div onClick={()=>setOpenAddField(true)} className=' hover:bg-primary-200 bg-white py-1 px-3 w-32 text-center font-semibold border border-primary-200 hover:text-neutral-900 cursor-pointer rounded'>
                  Add Fields
                </div>

                <button
                  className='bg-primary-100 hover:bg-primary-200 py-2 rounded font-semibold'
                >
                  Submit
                </button>
            </form>
        </div>

        {
          ViewImageURL && (
            <ViewImage url={ViewImageURL} close={()=>setViewImageURL("")}/>
          )
        }

        {
          openAddField && (
            <AddFieldComponent 
              value={fieldName}
              onChange={(e)=>setFieldName(e.target.value)}
              submit={handleAddField}
              close={()=>setOpenAddField(false)} 
            />
          )
        }
    </section>
  )
}

export default UploadProduct