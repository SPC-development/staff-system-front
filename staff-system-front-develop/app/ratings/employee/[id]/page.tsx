'use client';
import { useState } from 'react';
import { EMPLOYEE_RATINGS } from '@/mock/EmployeeRatings';
import { usePathname } from 'next/navigation';

const CustomStar = ({ fillPercentage }: { fillPercentage: number }) => (
  <div className="relative inline-block w-5 h-5">
    <svg viewBox="0 0 24 24" className="w-full h-full text-[#f8e7ae] fill-current">
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
    <div
      className="absolute top-0 left-0 overflow-hidden h-full text-[#ffb700] fill-current"
      style={{ width: `${fillPercentage}%` }}
    >
      <svg viewBox="0 0 24 24" className="w-5 h-5">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
      </svg>
    </div>
  </div>
);

const StarRatingDisplay = ({ value }: { value: number }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((index) => {
      const fill = Math.max(0, Math.min(100, (value - index + 1) * 100));
      return <CustomStar key={index} fillPercentage={fill} />;
    })}
  </div>
);

const RatingDetails = () => {
  const pathname = usePathname();
  const employeeId = pathname?.split('/')[3]; // id من الرابط
  const employeeData = EMPLOYEE_RATINGS.find(emp => emp.employeeId === employeeId);

  if (!employeeData) return <div className="p-6">Employee not found</div>;

  const [activeTab, setActiveTab] = useState<'projects' | 'medals'>('projects');

  // تقييم عام مع تعريف النوع في reduce
 // جمع كل التقييمات الخاصة بالموظف
const employeeRatings = EMPLOYEE_RATINGS.filter(r => r.employeeId === employeeId);

// تقييم عام
const generalRating =
  employeeRatings.reduce((sum: number, r) => sum + r.ratingValue, 0) /
  (employeeRatings.length || 1);
  return (
    <div className="p-6 bg-white min-h-screen interPageWrapper">
      <h1 className="text-2xl font-bold mb-6 text-[#1A1C1E]">{employeeData.employeeName}'s Ratings</h1>

      {/* General Rating */}
      <div className="bg-[#4685851A] rounded-xl p-5 flex justify-between items-center mb-8">
        <span className="text-[#44474E] font-medium">General Rating</span>
        <div className="flex items-center gap-2">
          <StarRatingDisplay value={generalRating} />
          <span className="text-gray-400 text-sm">({generalRating.toFixed(2)})</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-8 mb-6">
        <button
          onClick={() => setActiveTab('projects')}
          className={`pb-3 font-semibold ${activeTab === 'projects' ? 'text-[#007b70] border-b-2 border-[#007b70]' : 'text-[#8E9199]'}`}
        >
          Projects Rating
        </button>
        <button
          onClick={() => setActiveTab('medals')}
          className={`pb-3 font-semibold ${activeTab === 'medals' ? 'text-[#007b70] border-b-2 border-[#007b70]' : 'text-[#8E9199]'}`}
        >
          Medals
        </button>
      </div>

      {/* Projects Table */}
      {activeTab === 'projects' && (
        <div className="bg-[#F8F9FA] rounded-2xl overflow-hidden p-4 shadow-sm">
          <table className="w-full text-left border-separate border-spacing-0">
            <thead style={{ backgroundColor: '#ffffff' }}>
              <tr className="text-[#468585] text-lg font-semibold">
                <th className="px-6 py-4 text-[14px] font-[600] rounded-tl-xl rounded-bl-xl">Project Name</th>
                <th className="px-6 py-4 text-[14px] font-[600]">Manager</th>
                <th className="px-6 py-4 text-[14px] font-[600]">Date</th>
                <th className="px-6 py-4 text-[14px] font-[600] rounded-tr-xl rounded-br-xl">Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFF0F2] text-[#495057] text-lg font-medium">
            {employeeRatings.map((r: typeof EMPLOYEE_RATINGS[0]) => (
                <tr key={r.projectTitle}>
                  <td className="px-6 py-5 text-[14px] font-[500]">{r.projectTitle}</td>
                  <td className="px-6 py-5 text-[14px] font-[500]">{r.manager}</td>
                  <td className="px-6 py-5 text-[14px] font-[500]">{r.date}</td>
                  <td className="px-6 py-5 text-[14px] font-[500]">
                    <StarRatingDisplay value={r.ratingValue} />
                  </td>
                </tr>
              ))}

            </tbody>
          </table>
        </div>
      )}

    </div>
  );
};

export default RatingDetails;

// 'use client';
// import { usePathname } from 'next/navigation';
// import { EMPLOYEE_RATINGS } from '@/mock/EmployeeRatings';

// // مكون النجوم الفرعي
// const CustomStar = ({ fillPercentage }: { fillPercentage: number }) => (
//   <div className="relative inline-block w-5 h-5">
//     <svg viewBox="0 0 24 24" className="w-full h-full text-[#fce497] fill-current">
//       <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
//     </svg>
//     <div
//       className="absolute top-0 left-0 overflow-hidden h-full text-[#ffb700] fill-current"
//       style={{ width: `${fillPercentage}%` }}
//     >
//       <svg viewBox="0 0 24 24" className="w-5 h-5">
//         <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
//       </svg>
//     </div>
//   </div>
// );

// const StarRatingDisplay = ({ value }: { value: number }) => (
//   <div className="flex gap-0.5">
//     {[1, 2, 3, 4, 5].map((index) => {
//       const fill = Math.max(0, Math.min(100, (value - index + 1) * 100));
//       return <CustomStar key={index} fillPercentage={fill} />;
//     })}
//   </div>
// );

// const RatingDetails = () => {
//   const pathname = usePathname();
//   const employeeId = pathname?.split('/')[3]; // ID الموظف من الرابط

//   // فلترة بيانات الموظف
//   const employeeRatings = EMPLOYEE_RATINGS.filter(r => r.employeeId === employeeId);

//   if (!employeeRatings || employeeRatings.length === 0) {
//     return <div className="p-6 text-center text-gray-500">Employee ratings not found.</div>;
//   }

//   const employeeName = employeeRatings[0].employeeName;

//   // حساب التقييم العام
//   const generalRating =
//     employeeRatings.reduce((sum: number, r: { ratingValue: number }) => sum + r.ratingValue, 0) /
//     (employeeRatings.length || 1);

//   return (
//     <div className="p-6 bg-white min-h-screen interPageWrapper">
//       <h1 className="text-2xl font-bold mb-6 text-[#1A1C1E]">{employeeName}'s Ratings</h1>

//       {/* التقييم العام */}
//       <div className="bg-[#4685851A] rounded-xl p-5 flex justify-between items-center mb-8">
//         <span className="text-[#44474E] font-medium">General Rating</span>
//         <div className="flex items-center gap-2">
//           <StarRatingDisplay value={generalRating} />
//           <span className="text-gray-400 text-sm">({generalRating.toFixed(2)})</span>
//         </div>
//       </div>

//       {/* Projects Rating */}
//       <h2 className="text-lg font-semibold mb-4 text-[#468585]">Projects Rating</h2>
//       <div className="bg-[#F8F9FA] rounded-2xl overflow-hidden p-4 shadow-sm mb-8">
//         <table className="w-full text-left border-separate border-spacing-0">
//           <thead>
//             <tr className="text-[#468585] text-sm font-semibold">
//               <th className="px-6 py-4 bg-white rounded-tl-xl rounded-bl-xl">Project Name</th>
//               <th className="px-6 py-4 bg-white">Project Manager</th>
//               <th className="px-6 py-4 bg-white">Date</th>
//               <th className="px-6 py-4 bg-white rounded-tr-xl rounded-br-xl">Rating</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-[#EFF0F2] text-[#495057]">
//             {employeeRatings.map((rating, index) => (
//               <tr key={index} className="bg-transparent hover:bg-gray-50 transition-colors">
//                 <td className="px-6 py-5 text-[14px] font-[500]">{rating.projectTitle}</td>
//                 <td className="px-6 py-5 text-[14px] font-[500]">{rating.manager ?? '-'}</td>
//                 <td className="px-6 py-5 text-[14px] font-[500]">{rating.date ?? '-'}</td>
//                 <td className="px-6 py-5">
//                   <StarRatingDisplay value={rating.ratingValue} />
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//     </div>
//   );
// };

// export default RatingDetails;















// 'use client';
// import { useState } from 'react';
// import { EMPLOYEE_RATINGS } from '@/mock/EmployeeRatings';
// import { usePathname } from 'next/navigation';

// const CustomStar = ({ fillPercentage }: { fillPercentage: number }) => (
//   <div className="relative inline-block w-5 h-5">
//     <svg viewBox="0 0 24 24" className="w-full h-full text-[#FFF9E5] fill-current">
//       <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
//     </svg>
//     <div
//       className="absolute top-0 left-0 overflow-hidden h-full text-[#FFB800] fill-current"
//       style={{ width: `${fillPercentage}%` }}
//     >
//       <svg viewBox="0 0 24 24" className="w-5 h-5">
//         <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
//       </svg>
//     </div>
//   </div>
// );

// const StarRatingDisplay = ({ value }: { value: number }) => (
//   <div className="flex gap-0.5">
//     {[1, 2, 3, 4, 5].map((index) => {
//       const fill = Math.max(0, Math.min(100, (value - index + 1) * 100));
//       return <CustomStar key={index} fillPercentage={fill} />;
//     })}
//   </div>
// );

// const RatingDetails = () => {
//   const pathname = usePathname();
//   const employeeId = pathname?.split('/')[3]; // id من الرابط
//   const employeeData = EMPLOYEE_RATINGS.find(emp => emp.employeeId === employeeId);

//   if (!employeeData) return <div className="p-6">Employee not found</div>;

//   const [activeTab, setActiveTab] = useState<'projects' | 'medals'>('projects');

//   // تقييم عام
//   const generalRating =
//     employeeData.ratings.reduce((sum, r) => sum + r.ratingValue, 0) / (employeeData.ratings.length || 1);

//   return (
//     <div className="p-6 bg-white min-h-screen interPageWrapper">
//       <h1 className="text-2xl font-bold mb-6 text-[#1A1C1E]">{employeeData.employeeName}'s Ratings</h1>

//       {/* General Rating */}
//       <div className="bg-[#4685851A] rounded-xl p-5 flex justify-between items-center mb-8">
//         <span className="text-[#44474E] font-medium">General Rating</span>
//         <div className="flex items-center gap-2">
//           <StarRatingDisplay value={generalRating} />
//           <span className="text-gray-400 text-sm">({generalRating.toFixed(2)})</span>
//         </div>
//       </div>

//       {/* Tabs */}
//       <div className="flex gap-8 mb-6">
//         <button
//           onClick={() => setActiveTab('projects')}
//           className={`pb-3 font-semibold ${activeTab === 'projects' ? 'text-[#007b70] border-b-2 border-[#007b70]' : 'text-[#8E9199]'}`}
//         >
//           Projects Rating
//         </button>
//         <button
//           onClick={() => setActiveTab('medals')}
//           className={`pb-3 font-semibold ${activeTab === 'medals' ? 'text-[#007b70] border-b-2 border-[#007b70]' : 'text-[#8E9199]'}`}
//         >
//           Medals
//         </button>
//       </div>

//       {/* Projects Table */}
//       {activeTab === 'projects' && (
//         <div className="bg-[#F8F9FA] rounded-2xl overflow-hidden p-4 shadow-sm">
//           <table className="w-full text-left border-separate border-spacing-0">
//             <thead className="text-[#468585] text-lg font-semibold">
//               <tr>
//                 <th className="px-6 py-4 text-[14px] font-[600]">Project Name</th>
//                 <th className="px-6 py-4 text-[14px] font-[600]">Manager</th>
//                 <th className="px-6 py-4 text-[14px] font-[600]">Date</th>
//                 <th className="px-6 py-4 text-[14px] font-[600]">Rating</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-[#EFF0F2] text-[#495057] text-lg font-medium">
//               {employeeData.ratings.map(r => (
//                 <tr key={r.projectTitle}>
//                   <td className="px-6 py-5 text-[14px] font-[500]">{r.projectTitle}</td>
//                   <td className="px-6 py-5 text-[14px] font-[500]">{r.manager}</td>
//                   <td className="px-6 py-5 text-[14px] font-[500]">{r.date}</td>
//                   <td className="px-6 py-5 text-[14px] font-[500]">
//                     <StarRatingDisplay value={r.ratingValue} />
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* Medals Table */}
//       {activeTab === 'medals' && (
//         <div className="bg-[#F8F9FA] rounded-2xl overflow-hidden p-4 shadow-sm">
//           <table className="w-full text-left border-separate border-spacing-0">
//             <thead className="text-[#468585] text-lg font-semibold">
//               <tr>
//                 <th className="px-6 py-4 text-[14px] font-[600]">Month</th>
//                 <th className="px-6 py-4 text-[14px] font-[600]">Project Numbers</th>
//                 <th className="px-6 py-4 text-[14px] font-[600]">Medal</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-[#EFF0F2] text-[#495057] text-lg font-medium">
//               {employeeData.medals.map((m, index) => (
//                 <tr key={index}>
//                   <td className="px-6 py-5 text-[14px] font-[500]">{m.month}</td>
//                   <td className="px-6 py-5 text-[14px] font-[500]">{m.projectNumbers}</td>
//                   <td className="px-6 py-5 text-[14px] font-[500]">{m.medal}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default RatingDetails;



// 'use client';
// import { useState } from 'react';
// import { usePathname } from 'next/navigation';
// import { EMPLOYEE_RATINGS } from '@/mock/EmployeeRatings';

// // مكون النجوم الفرعي (Custom Star)
// const CustomStar = ({ fillPercentage }: { fillPercentage: number }) => (
//   <div className="relative inline-block w-5 h-5">
//     <svg viewBox="0 0 24 24" className="w-full h-full text-[#fce497] fill-current">
//       <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
//     </svg>
//     <div
//       className="absolute top-0 left-0 overflow-hidden h-full text-[#ffb700] fill-current"
//       style={{ width: `${fillPercentage}%` }}
//     >
//       <svg viewBox="0 0 24 24" className="w-5 h-5">
//         <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
//       </svg>
//     </div>
//   </div>
// );

// const StarRatingDisplay = ({ value }: { value: number }) => (
//   <div className="flex gap-0.5">
//     {[1, 2, 3, 4, 5].map((index) => {
//       const fill = Math.max(0, Math.min(100, (value - index + 1) * 100));
//       return <CustomStar key={index} fillPercentage={fill} />;
//     })}
//   </div>
// );

// const RatingDetails = () => {
//   const [activeTab, setActiveTab] = useState<'projects' | 'medals'>('projects');
//   const pathname = usePathname();
//   const employeeId = pathname?.split('/')[3]; // جلب الـ ID من الرابط الديناميكي

//   // فلترة البيانات بناءً على الموظف
//   const employeeRatings = EMPLOYEE_RATINGS.filter(r => r.employeeId === employeeId);

//   if (!employeeRatings || employeeRatings.length === 0) {
//     return <div className="p-6">Employee not found</div>;
//   }

//   const employeeName = employeeRatings[0].employeeName;
//   const generalRating = employeeRatings.reduce((sum, r) => sum + r.ratingValue, 0) / (employeeRatings.length || 1);

//   return (
//     <div className="p-6 bg-white min-h-screen interPageWrapper">
//       <h1 className="text-2xl font-bold mb-6 text-[#1A1C1E]">{employeeName}'s Ratings</h1>

//       {/* تقييم عام (General Rating) */}
//       <div className="bg-[#4685851A] rounded-xl p-5 flex justify-between items-center mb-8">
//         <span className="text-[#44474E] font-medium">General Rating</span>
//         <div className="flex items-center gap-2">
//           <StarRatingDisplay value={generalRating} />
//           <span className="text-gray-400 text-sm">({generalRating.toFixed(2)})</span>
//         </div>
//       </div>

//       {/* التبويبات (Tabs) */}
//       <div className="flex gap-8 mb-6 ">
//         <button
//           onClick={() => setActiveTab('projects')}
//           className={`pb-3 font-semibold transition-all ${activeTab === 'projects' ? 'text-[#007b70] border-b-2 border-[#007b70]' : 'text-[#8E9199]'}`}
//         >
//           Projects Rating
//         </button>
//         <button
//           onClick={() => setActiveTab('medals')}
//           className={`pb-3 font-semibold transition-all ${activeTab === 'medals' ? 'text-[#007b70] border-b-2 border-[#007b70]' : 'text-[#8E9199]'}`}
//         >
//           Medals
//         </button>
//       </div>

//       {/* عرض جدول المشاريع */}
//       {activeTab === 'projects' && (
//         <div className="bg-[#F8F9FA] rounded-2xl overflow-hidden p-4 shadow-sm">
//           <table className="w-full text-left">
//             <thead className="bg-white">
//               <tr className="text-[#468585] text-sm font-semibold">
//                 <th className="px-6 py-4 rounded-l-xl">Project Name</th>
//                 <th className="px-6 py-4">Project Manager</th>
//                 <th className="px-6 py-4">Date</th>
//                 <th className="px-6 py-4 rounded-r-xl">Rating</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-[#EFF0F2]">
//               {employeeRatings.map((rating, idx) => (
//                 <tr key={idx}>
//                   <td className="px-6 py-5 text-sm font-medium">{rating.projectTitle}</td>
//                   <td className="px-6 py-5 text-sm">{rating.manager ?? '-'}</td>
//                   <td className="px-6 py-5 text-sm">{rating.date ?? '-'}</td>
//                   <td className="px-6 py-5"><StarRatingDisplay value={rating.ratingValue} /></td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

     
//     </div>
//   );
// };

// export default RatingDetails;