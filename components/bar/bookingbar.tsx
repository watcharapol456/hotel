// "use client";

// import { useState } from "react";

// export default function BookingForm() {
  
  


//   const [result, setResult] = useState<any>(null);



//   const handleBooking = async (e: React.FormEvent) => {
//     e.preventDefault();

//     const res = await fetch("/api/booking", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ checkIn, checkOut, adults, children, rooms }),
//     });

//     const data = await res.json();
//     setResult(data);
//   };

//   return (
//     <div className="p-4 max-w-md mx-auto space-y-3">
//       <form onSubmit={handleBooking} className="space-y-4">
        

       

//         <button
//           type="submit"
//           className="bg-blue-600 text-white px-4 py-2 rounded w-full"
//         >
//           Booking
//         </button>
//       </form>

//       {result && (
//         <div className="mt-4 border p-3 rounded bg-gray-50">
//           <p>
//             <b>Total Nights:</b> {result.nights}
//           </p>
//           <p>
//             <b>Base Price:</b> {result.basePrice} ฿
//           </p>
//           <p>
//             <b>VAT (7%):</b> {result.vat} ฿
//           </p>
//           <p>
//             <b>Total Price:</b> {result.total} ฿
//           </p>
//         </div>
//       )}
//     </div>
//   );
// }
