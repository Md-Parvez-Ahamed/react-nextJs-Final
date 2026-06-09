import ShoppingCart from "./components/ShoppingCart";

const App = () => {
  // const [update, setUpdate] = useState(0);

  // const handlePlusUpdate = () => {
  //   setUpdate((previousValue) => previousValue + 1);
  // };

  // const handleMinusUpdate = () => {
  //   // এখানে চাইলে মাইনাস ভ্যালু রোধ করতে 'previousValue > 0' কন্ডিশন দিতে পারেন
  //   setUpdate((previousValue) => previousValue - 1);
  // };

  // return (
  //   <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
  //     <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-lg border border-gray-100 text-center">
  //       {/* টাইটেল সেকশন */}
  //       <h2 className="text-lg font-semibold text-gray-800 mb-1">
  //         প্রোডাক্ট কোয়ান্টিটি
  //       </h2>
  //       <p className="text-xs text-gray-400 mb-6">
  //         আপনার প্রয়োজন মতো আইটেম সংখ্যা বাড়ান বা কমান
  //       </p>

  //       {/* মেইন কাউন্টার বক্স */}
  //       <div className="flex items-center justify-between bg-gray-100 rounded-xl p-2 max-w-[240px] mx-auto border border-gray-200">
  //         {/* মাইনাস বাটন */}
  //         <button
  //           onClick={handleMinusUpdate}
  //           className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-xl font-bold text-gray-600 shadow-sm transition-all hover:bg-red-50 hover:text-red-600 active:scale-95"
  //         >
  //           −
  //         </button>

  //         {/* বর্তমান মান/সংখ্যা */}
  //         <span className="text-2xl font-bold text-gray-800 select-none min-w-[40px]">
  //           {update}
  //         </span>

  //         {/* প্লাস বাটন */}
  //         <button
  //           onClick={handlePlusUpdate}
  //           className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-xl font-bold text-gray-600 shadow-sm transition-all hover:bg-green-50 hover:text-green-600 active:scale-95"
  //         >
  //           +
  //         </button>
  //       </div>

  //       {/* একটি চাক্ষুষ ফিডব্যাক মেসেজ */}
  //       {update > 0 && (
  //         <p className="mt-4 text-sm font-medium text-green-600 animate-pulse">
  //           আপনি {update} টি আইটেম সিলেক্ট করেছেন
  //         </p>
  //       )}
  //     </div>
  //   </div>
  // );

  return <ShoppingCart />;
};

export default App;
