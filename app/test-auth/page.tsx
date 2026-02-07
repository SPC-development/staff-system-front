// 'use client';

// import React, { useState } from 'react';
// import { useAuth } from '@/hooks/useAuth';
// import { UserRoleType } from '@/context/AuthContext';

// export default function TestAuthPage() {
//   const { user, login, logout, hasRole, canAccess, loading } = useAuth();
//   const [targetPath, setTargetPath] = useState('/owner');

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen">
//         <div className="text-xl">Loading Auth State...</div>
//       </div>
//     );
//   }

//   const handleLogin = (role: UserRoleType) => {
//     login({
//       id: `test-${role}`,
//       name: `Test ${role.toUpperCase()}`,
//       email: `${role}@test.com`,
//       role,
//     });
//   };

//   return (
//     <div className="p-8 max-w-4xl mx-auto space-y-8">
//       <header className="border-b pb-4">
//         <h1 className="text-3xl font-bold mb-2">🔐 RBAC Verification Page</h1>
//         <p className="text-gray-600">Use this page to verify the authentication logic and role-based access control.</p>
//       </header>

//       {/* User State Section */}
//       <section className="bg-gray-50 p-6 rounded-lg border">
//         <h2 className="text-xl font-semibold mb-4">Current Auth State</h2>
//         <div className="grid grid-cols-2 gap-4">
//           <div>
//             <span className="font-bold block">Status:</span>
//             <span
//               className={`inline-block px-2 py-1 rounded text-sm ${user ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
//             >
//               {user ? 'Authenticated' : 'Not Authenticated'}
//             </span>
//           </div>
//           <div>
//             <span className="font-bold block">Role:</span>
//             <code className="bg-white px-2 py-1 rounded border">{user?.role || 'null'}</code>
//           </div>
//         </div>

//         {user && (
//           <div className="mt-4">
//             <h3 className="font-bold mb-2">User Object:</h3>
//             <pre className="bg-gray-900 text-green-400 p-4 rounded overflow-auto text-sm">
//               {JSON.stringify(user, null, 2)}
//             </pre>
//           </div>
//         )}
//       </section>

//       {/* Actions Section */}
//       <section className="space-y-6">
//         <h2 className="text-xl font-semibold">Actions</h2>

//         {!user ? (
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <ActionCard
//               title="Login as Owner"
//               desc="Full access to all routes"
//               color="bg-purple-600 hover:bg-purple-700"
//               onClick={() => handleLogin('owner')}
//             />
//             <ActionCard
//               title="Login as PM"
//               desc="Access to projects & management"
//               color="bg-blue-600 hover:bg-blue-700"
//               onClick={() => handleLogin('pm')}
//             />
//             <ActionCard
//               title="Login as Employee"
//               desc="Limited access (attendance only)"
//               color="bg-green-600 hover:bg-green-700"
//               onClick={() => handleLogin('employee')}
//             />
//           </div>
//         ) : (
//           <div className="space-y-4">
//             <button
//               onClick={logout}
//               className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition"
//             >
//               Sign Out
//             </button>

//             {/* Permission Check Playground */}
//             <div className="bg-white p-6 rounded-lg border shadow-sm">
//               <h3 className="font-bold mb-4">🛡️ Permission Checker</h3>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <h4 className="border-b pb-2 mb-2 text-sm text-gray-500 uppercase">Role Checks (hasRole)</h4>
//                   <ul className="space-y-2 text-sm">
//                     <CheckItem label="Is Owner?" result={hasRole(['owner'])} />
//                     <CheckItem label="Is PM?" result={hasRole(['pm'])} />
//                     <CheckItem label="Is Employee?" result={hasRole(['employee'])} />
//                     <CheckItem label="Is Management? (Owner OR PM)" result={hasRole(['owner', 'pm'])} />
//                   </ul>
//                 </div>

//                 <div>
//                   <h4 className="border-b pb-2 mb-2 text-sm text-gray-500 uppercase">Route Access (canAccess)</h4>
//                   <div className="flex gap-2 mb-3">
//                     <input
//                       type="text"
//                       value={targetPath}
//                       onChange={(e) => setTargetPath(e.target.value)}
//                       className="border rounded px-2 py-1 flex-1 text-sm"
//                       placeholder="/some/path"
//                     />
//                     <span
//                       className={`px-2 py-1 rounded text-sm font-bold ${canAccess(targetPath) ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
//                     >
//                       {canAccess(targetPath) ? 'ALLOWED' : 'DENIED'}
//                     </span>
//                   </div>
//                   <ul className="space-y-2 text-sm">
//                     <CheckItem label="Access /owner" result={canAccess('/owner')} />
//                     <CheckItem label="Access /projects" result={canAccess('/projects')} />
//                     <CheckItem label="Access /attendance" result={canAccess('/attendance')} />
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </section>
//     </div>
//   );
// }

// function ActionCard({
//   title,
//   desc,
//   color,
//   onClick,
// }: {
//   title: string;
//   desc: string;
//   color: string;
//   onClick: () => void;
// }) {
//   return (
//     <button onClick={onClick} className={`${color} text-white p-6 rounded-lg text-left transition hover:shadow-lg`}>
//       <div className="font-bold text-lg mb-1">{title}</div>
//       <div className="text-white/80 text-sm">{desc}</div>
//     </button>
//   );
// }

// function CheckItem({ label, result }: { label: string; result: boolean }) {
//   return (
//     <li className="flex justify-between items-center bg-gray-50 p-2 rounded">
//       <span>{label}</span>
//       {result ? (
//         <span className="text-green-600 font-bold flex items-center">
//           <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//           </svg>
//           Yes
//         </span>
//       ) : (
//         <span className="text-red-500 font-bold flex items-center">
//           <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
//           </svg>
//           No
//         </span>
//       )}
//     </li>
//   );
// }
