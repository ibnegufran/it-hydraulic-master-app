// import { useState } from "react";
// import { MdChevronDown } from "react-icons/md";

// export default function ReminderSelector({ setOrders }) {

//   const [open, setOpen] = useState(false);

//   // TODO — connect your reminder list
//   const reminders = [
//     "3/8 Male",
//     "1/2 Bend",
//     "5/8 Cap"
//   ];

//   return (
//     <div>
//       <button
//         className="w-full flex justify-between items-center bg-gray-100 p-3 rounded-lg"
//         onClick={() => setOpen(!open)}
//       >
//         Add from Reminder
//         <MdChevronDown />
//       </button>

//       {open && (
//         <div className="mt-2 space-y-2">

//           {reminders.map((r, i) => (
//             <button
//               key={i}
//               className="w-full bg-white shadow p-2 rounded-lg text-left"
//               onClick={() => {
//                 setOrders(prev => [...prev, {
//                   label: r,
//                   qty: 1
//                 }]);
//               }}
//             >
//               {r}
//             </button>
//           ))}

//         </div>
//       )}
//     </div>
//   );
// }
