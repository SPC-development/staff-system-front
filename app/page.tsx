'use client'; 

import React from 'react';
//import {useForm, SubmitHandler} from 'react-hook-form';
import TextInput from "@/components/ui/forms/inputs/TextInput";
// import { FaCalendarAlt } from "react-icons/fa";
import '@/app/globals.css';
import FormRow from '@/components/ui/forms/containers/FormRow';
import Label from '@/components/ui/forms/Label';
// import * as Yup from 'yup';
//import {ValidationSchema} from "../components/ui/forms/userFormValidation";
//import { yupResolver } from '@hookform/resolvers/yup';
// import { error } from 'console';



/* interface FormValues{
  firstName: string;
  lastName: string;
  email: string;
  location: string;
  dateOfBirth: string;
  idNumber: string;
  phoneNumber: string;
  
}
  */
const Home = () => {

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | { value: unknown }>) => {
    console.log(e.target.value);
  };

  /*const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState(''); */
  /*const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(ValidationSchema),
  });

  const onSubmit = (data: any) => {
    console.log(data);
  };



  const [selectedTime, setSelectedTime] = useState<string | ''>('');

  const handleTimeChange = (e: React.ChangeEvent<{ value: unknown }>) => {
    const value = e.target.value as string;
    setSelectedTime(value); 
  };
  */
  return (
    <div>
      {/* <form onSubmit={handleSubmit(onSubmit)}> */}
     {/* <form>
             حقل البريد الإلكتروني 
            <div className="flex flex-col space-y-6">

              <TextInput
                id = "firstName"
                label = "First Name"
                InputType="text"
                // value = {text}
                onChange={(e) => setEmail(e.target.value)}
                required={true}
               // register={register("firstName")}
               // error={String(errors.firstName?.message) || ""}       
                textColor = "text-sub-sub-primary-100"
                placeholder="Enter your email"
                bgColor = "bg-sub-sub-muted-light"
                borderRadius = "rounded-xl"
                />

              <TextInput
                id = "lastName"
                label = "Last Name"
                InputType="text"
                onChange={(e) => setEmail(e.target.value)}
                required={true}
               // register={register("lastName")}
                //error={String( errors.lastName?.message) || ""}
                textColor = "text-sub-sub-primary-100"
                placeholder="Enter your email"
                bgColor = "bg-sub-sub-muted-light"
                borderRadius = "rounded-xl"
                />

              <TextInput
                id="email"
                label="Email"
                InputType="email"
                onChange={(e) => setEmail(e.target.value)}
                required={true}
                //register={register("email")}
                //error={String(errors.email?.message || "")}
                textColor = "text-sub-sub-primary-100"
                placeholder="Enter your email"
                bgColor = "bg-sub-sub-muted-light"
                borderRadius = "rounded-xl"

              />


              <TextInput
                id="phoneNumber"
                label="Phone Number"
                onChange={(e) => setPhone(e.target.value)}
                required={true}
                InputType="tel"
                prefix="+972"
                options={['+970', '+972', '+1', '+44']} // الخيارات
                //register = {register("phoneNumber", )}
                //error={String(errors.phoneNumber?.message || "")}
                textColor = "text-sub-sub-primary-100"
                placeholder="Enter your phone"
                bgColor = "bg-sub-sub-muted-light"
                borderRadius = "rounded-xl"
              />

              <TextInput
                id="location"
                onChange={(e) => setLocation(e.target.value)}
                label="Location"
                InputType="text"
                options={['Gaza', 'Jerusalem', 'Ramallah', 'Hebron']} // الخيارات
                icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" height="20px" width="18px"  >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 9.75l-7.5 7.5-7.5-7.5" />
                </svg>
                }
                //register={register("location")}
                //error={String(errors.location?.message || "")}
                textColor = "text-sub-sub-primary-100"
                placeholder="Enter your location"
                bgColor = "bg-sub-sub-muted-light"
                borderRadius = "rounded-xl"
                />    

              <TextInput
                id="date"
                onChange={(e) => setDate(e.target.value)}
                label="Date Of Birth"
                InputType="date" 
                icon={<svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="18px" fill="#939393" >
                  <path d="M200-80q-33 0-56.5-23.5T120-160v-560q0-33 23.5-56.5T200-800h40v-80h80v80h320v-80h80v80h40q33 0 56.5 23.5T840-720v560q0 33-23.5 56.5T760-80H200Zm0-80h560v-400H200v400Zm0-480h560v-80H200v80Zm0 0v-80 80Zm280 240q-17 0-28.5-11.5T440-440q0-17 11.5-28.5T480-480q17 0 28.5 11.5T520-440q0 17-11.5 28.5T480-400Zm-160 0q-17 0-28.5-11.5T280-440q0-17 11.5-28.5T320-480q17 0 28.5 11.5T360-440q0 17-11.5 28.5T320-400Zm320 0q-17 0-28.5-11.5T600-440q0-17 11.5-28.5T640-480q17 0 28.5 11.5T680-440q0 17-11.5 28.5T640-400ZM480-240q-17 0-28.5-11.5T440-280q0-17 11.5-28.5T480-320q17 0 28.5 11.5T520-280q0 17-11.5 28.5T480-240Zm-160 0q-17 0-28.5-11.5T280-280q0-17 11.5-28.5T320-320q17 0 28.5 11.5T360-280q0 17-11.5 28.5T320-240Zm320 0q-17 0-28.5-11.5T600-280q0-17 11.5-28.5T640-320q17 0 28.5 11.5T680-280q0 17-11.5 28.5T640-240Z"/>
                </svg>
                
                }
               // register={register("dateOfBirth")}
                //error={String(errors.dateOfBirth?.message || "")}
                textColor = "text-sub-sub-primary-100"
                placeholder="Enter your date"
                bgColor = "bg-sub-sub-muted-light"
                borderRadius = "rounded-xl"
                />            

            </div>
              <button type="submit" className="px-4 py-2 bg-sub-sub-primary-100  text-white-100 rounded-lg mt-10">
                Save Changes
              </button>

      </form> */}




        <form>
            <div className="flex flex-col space-y-6">
              <FormRow>
                <Label htmlFor='firstName'>First Name</Label>
                <TextInput
                  id = 'firstName'
                  type='text'
                  onChange={handleInputChange}
                  />
              </FormRow>
  
            </div>
        </form>
    </div>
  );
};

export default Home;
