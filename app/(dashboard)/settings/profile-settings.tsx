// ! ---------------------------------------------------------
// ? ------------------ Unused File --------------------------
// ! ---------------------------------------------------------

// 'use client';
// // import ProfileSection from '../../components/pages/settings/profile';
// // import SecuritySection from '../../components/pages/settings/security';
// import { H5 } from '@/components/atoms/Heading';

// import Text from '@/components/atoms/Text';
// import Image from 'next/image';
// import PersonIcon from '@mui/icons-material/Person';
// import Lock from '@mui/icons-material/Lock';
// import ChangePasswordForm from '@/components/pages/settings/ChangePasswordForm';
// import DynamicTabs from '@/components/molecules/Tabs';

// export default function ProfileSettings() {
//   return (
//     <div className="w-full p-6 bg-white rounded-lg shadow-sm ">
//       <div className="mb-8 flex">
//         <Image src={'/images/users/avatar.jpeg'} alt="profile" width={100} height={100} className="rounded-full" />
//         <div className="ml-4 flex flex-col justify-center">
//           <H5 className="font-bold">Ahmed Ali</H5>
//           <Text className="text-slate-500 dark:text-secondary-dark" size="base">
//             UI/UX Designer
//           </Text>
//         </div>
//       </div>

//       <DynamicTabs
//         tabs={[
//           {
//             label: 'Personal Information',
//             // content: <ProfileSection />,
//             content: <ProfileSettings />,
//             icon: <PersonIcon />,
//           },
//           {
//             label: 'Security',
//             // content: <SecuritySection />,
//             content: <ChangePasswordForm />,
//             icon: <Lock />,
//           },
//         ]}
//       />
//     </div>
//   );

//   /* <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
// <Tabs value={value} onChange={handleChange} aria-label="profile settings tabs">
//   <Tab
//     icon={<span className="w-5 h-5 mr-2 inline-block rounded-full bg-emerald-100" />}
//     iconPosition="start"
//     label="Personal Information"
//     className={value === 0 ? 'text-emerald-600' : ''}
//   />
//   <Tab icon={<Lock className="mr-2" />} iconPosition="start" label="Security" />
// </Tabs>
// </Box>

// <TabPanel value={value} index={0}>
// <form className="space-y-6">
//   <div className="grid md:grid-cols-2 gap-6">
//     <TextField label="First Name" defaultValue="Ahmed" fullWidth variant="outlined" />
//     <TextField label="Last Name" defaultValue="Safi" fullWidth variant="outlined" />
//   </div>

//   <div className="grid md:grid-cols-2 gap-6">
//     <LocalizationProvider dateAdapter={AdapterDayjs}>
//       <DatePicker
//         label="Date of Birth"
//         value={dateOfBirth}
//         onChange={(newValue) => setDateOfBirth(newValue)}
//         slots={{
//           openPickerIcon: CalendarToday,
//         }}
//         slotProps={{
//           textField: {
//             fullWidth: true,
//             variant: 'outlined',
//           },
//         }}
//       />
//     </LocalizationProvider>
//     <TextField
//       select
//       label="Location"
//       defaultValue="Palestine"
//       fullWidth
//       variant="outlined"
//       InputProps={{
//         endAdornment: (
//           <InputAdornment position="end">
//             <KeyboardArrowDown />
//           </InputAdornment>
//         ),
//       }}
//     >
//       <MenuItem value="Palestine">Palestine</MenuItem>
//       <MenuItem value="Jordan">Jordan</MenuItem>
//       <MenuItem value="Egypt">Egypt</MenuItem>
//     </TextField>
//   </div>

//   <TextField
//     label="Email"
//     type="email"
//     defaultValue="ahmed12@gmail.com"
//     fullWidth
//     required
//     variant="outlined"
//   />

//   <div className="grid md:grid-cols-6 gap-2">
//     <TextField select defaultValue="+972" variant="outlined" className="md:col-span-1">
//       <MenuItem value="+972">+972</MenuItem>
//       <MenuItem value="+971">+971</MenuItem>
//       <MenuItem value="+962">+962</MenuItem>
//     </TextField>
//     <TextField
//       label="Mobile Number"
//       defaultValue="599 091 287"
//       required
//       variant="outlined"
//       className="md:col-span-5"
//     />
//   </div>

//   <TextField label="ID Number" defaultValue="12458705" required fullWidth variant="outlined" />

//   <div className="flex justify-end">
//     <Button
//       variant="contained"
//       size="large"
//       className="bg-teal-600 hover:bg-teal-700 px-8 py-3 normal-case text-lg"
//     >
//       Save Changes
//     </Button>
//   </div>
// </form>
// </TabPanel>

// <TabPanel value={value} index={1}>
// <div className="min-h-[400px] flex items-center justify-center">
//   <Typography color="text.secondary">Security settings will be displayed here</Typography>
// </div>
// </TabPanel> */
// }
