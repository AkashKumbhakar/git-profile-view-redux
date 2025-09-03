import React from 'react'
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import '../components/css/File.css'
import { useDispatch } from 'react-redux';
import { fetchLogin, fetchRepo } from './redux/slice/SliceFile';
const Homepage = () => {
    const form = useForm();
        const {register, handleSubmit, formState} = form;
        const {errors} = formState;
        const navigate = useNavigate();
         const dispatch=useDispatch()
         const loginHandler = (data)=>{
            console.log("Form Submitted : ", data);
             let loginData={
                username : data.username,   
            }
            
            dispatch(fetchLogin(loginData))
            dispatch(fetchRepo(loginData))
            navigate(`/dashboard`);
            
        }
  return (
    <div className='container'>
        <h1>GitHub Profile Viewer</h1>
          <form className='form-cls' onSubmit={handleSubmit(loginHandler)}>
                <label>Give the User Name : </label>
                <input className='form-input' type="text" placeholder="User Name" {...register("username")}/>
                <button className='submit-btn' type="submit">Submit</button>
              </form>
    </div>
  )
}

export default Homepage