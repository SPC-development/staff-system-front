// ! ---------------------------------------------------------
// ? ------------------ Unused File --------------------------
// ! ---------------------------------------------------------

// 'use client';
// import { useState } from 'react';
// import { EMPLOYEE_RATINGS } from '@/mock/EmployeeRatings';
// import { usePathname } from 'next/navigation';

// const CustomStar = ({ fillPercentage }: { fillPercentage: number }) => (
//   <div className="relative inline-block w-5 h-5">
//     <svg viewBox="0 0 24 24" className="w-full h-full text-[#f8e7ae] fill-current">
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
//   const employeeId = pathname?.split('/')[2];
//   const [activeTab, setActiveTab] = useState<'projects' | 'medals'>('projects');
//   const employeeData = EMPLOYEE_RATINGS.find((emp) => emp.employeeId === employeeId);

//   if (!employeeData) return <div className="p-6">Employee not found</div>;

//   const employeeRatings = EMPLOYEE_RATINGS.filter((r) => r.employeeId === employeeId);

//   const generalRating =
//     employeeRatings.reduce((sum: number, r) => sum + r.ratingValue, 0) / (employeeRatings.length || 1);

//   const goldenCount = employeeData.medals?.filter((m) => m.type === 'Golden').length || 0;
//   const silverCount = employeeData.medals?.filter((m) => m.type === 'Silver').length || 0;
//   const bronzeCount = employeeData.medals?.filter((m) => m.type === 'Bronze').length || 0;

//   return (
//     <div className="p-6 bg-white min-h-screen interPageWrapper">
//       <h1 className="text-2xl font-bold mb-6 text-[#1A1C1E]">{employeeData.employeeName}'s Ratings</h1>

//       {/* General Rating */}
//       <div className="bg-[#4685851A] rounded-xl p-5 flex justify-between items-center mb-8">
//         <span className="text-[#44474E] font-medium">General Rating</span>
//         <div className="flex items-center gap-2">
//           <StarRatingDisplay value={generalRating} />
//         </div>
//       </div>

//       {/* Tabs */}
//       <div className="flex gap-8 mb-6">
//         <button
//           onClick={() => setActiveTab('projects')}
//           className={`pb-3 font-semibold ${
//             activeTab === 'projects' ? 'text-[#007b70] border-b-2 border-[#007b70]' : 'text-[#8E9199]'
//           }`}
//         >
//           Projects Rating
//         </button>
//         <button
//           onClick={() => setActiveTab('medals')}
//           className={`pb-3 font-semibold ${
//             activeTab === 'medals' ? 'text-[#007b70] border-b-2 border-[#007b70]' : 'text-[#8E9199]'
//           }`}
//         >
//           Medals
//         </button>
//       </div>

//       {/* Projects Table */}
//       {activeTab === 'projects' && (
//         <div className="bg-[#F8F9FA] rounded-2xl overflow-x-auto p-4 shadow-sm">
//           <table className="w-full text-left border-separate border-spacing-0">
//             <thead style={{ backgroundColor: '#ffffff' }}>
//               <tr className="text-[#468585] text-lg font-semibold">
//                 <th className="px-6 py-4 text-[14px] font-[600] rounded-tl-xl rounded-bl-xl">Project Name</th>
//                 <th className="px-6 py-4 text-[14px] font-[600]">Manager</th>
//                 <th className="px-6 py-4 text-[14px] font-[600]">Date</th>
//                 <th className="px-6 py-4 text-[14px] font-[600] rounded-tr-xl rounded-br-xl">Rating</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-[#EFF0F2] text-[#495057] text-lg font-medium">
//               {employeeRatings.map((r: (typeof EMPLOYEE_RATINGS)[0]) => (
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

//       {/* Medals Section */}
//       {activeTab === 'medals' && (
//         <div className="animate-fadeIn">
//           {/* Medal Summary */}
//           <div className="flex gap-10 mb-8 px-2 items-center">
//             <div className="flex items-center gap-2">
//               <span className="text-xl">🏅</span>
//               <span className="text-[14px] font-semibold text-[#44474E]">Golden : {goldenCount}</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <span className="text-xl">🥈</span>
//               <span className="text-[14px] font-semibold text-[#44474E]">Silver : {silverCount}</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <span className="text-xl">🥉</span>
//               <span className="text-[14px] font-semibold text-[#44474E]">Bronze : {bronzeCount}</span>
//             </div>
//           </div>

//           {/* Medals Table */}
//           <div className="bg-[#F8F9FA] rounded-2xl overflow-x-auto p-4 ">
//             <table className="w-full text-left border-separate border-spacing-0">
//               <thead style={{ backgroundColor: '#ffffff' }}>
//                 <tr className="text-[#468585]">
//                   <th className="px-6 py-4 text-[14px] font-[600] rounded-tl-xl rounded-bl-xl">The Month</th>
//                   <th className="px-6 py-4 text-[14px] font-[600]">Project Numbers</th>
//                   <th className="px-6 py-4 text-[14px] font-[600] rounded-tr-xl rounded-br-xl">Medal</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-[#EFF0F2] text-[#495057] text-[14px]">
//                 {employeeData.medals?.map((m, idx) => (
//                   <tr key={idx} className="hover:bg-white/50 transition-colors rounded-lg">
//                     <td className="px-6 py-5 text-[14px] font-medium">{m.month}</td>
//                     <td className="px-6 py-5 text-[14px] font-medium">{m.projectsCount} Projects</td>
//                     <td className="px-6 py-5">
//                       <div className="flex items-center gap-2">
//                         <span>{m.type === 'Golden' ? '🏅' : m.type === 'Silver' ? '🥈' : '🥉'}</span>
//                         <span> {m.type ? `${m.type} Medal` : 'Medal'}</span>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default RatingDetails;
