// export default function Container({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     // outer container
//     <div className="w-full flex items-center justify-center ">
//       {/* the white card */}
//       <div className="h-screen w-4/5 bg-white-100 p-gap-13 pr-gap-30 border rounded-xl">{children}</div>
//     </div>
//   );
// }
export default function Container({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    /* 1. إزالة bg-white-100 لجعل الخلفية شفافة */
    /* 2. تغيير w-4/5 إلى w-full ليأخذ المحتوى كامل العرض */
    <div className="w-full flex items-center justify-center bg-transparent">
      {/* 3. إزالة border و rounded-xl والـ padding (p-gap-13) */}
      <div className="min-h-screen w-full bg-transparent p-0 m-0 border-none shadow-none">{children}</div>
    </div>
  );
}
