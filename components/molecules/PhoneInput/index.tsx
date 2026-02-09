// import React, { ChangeEvent } from 'react';

// interface PhoneInputProps {
//   id: string;
//   value: string;
//   onChange: (value: string) => void; // Fixed: Accepts string parameter
//   required?: boolean;
// }

// const PhoneInput: React.FC<PhoneInputProps> = ({ id, onChange, required = false, value }) => {
//   const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
//     onChange(e.target.value);
//   };

//   return (
//     <div className="flex">
//       <div className="flex items-center justify-center h-14 px-3 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg text-gray-700">
//         +92
//       </div>
//       <input
//         id={id}
//         type="tel"
//         value={value}
//         onChange={handleChange}
//         required={required}
//         className="flex-1 h-14 px-3 bg-gray-50 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
//         placeholder="000-000-0000"
//       />
//     </div>
//   );
// };

// export default PhoneInput;
