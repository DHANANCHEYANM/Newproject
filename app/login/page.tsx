import Image from "next/image";
import Link from "next/link";


export default function LoginPage() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-black text-white">

      
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center bg-gradient-to-br from-black to-gray-900 p-6">

        <Image
          src="/logo1.png"
          alt="KK Packaging Logo"
          width={500}
          height={450}
          priority
          className="mb-4 object-contain"
        />

        
        
      </div>

      
      <div className="w-full md:w-1/2 flex justify-center items-center p-6">

        <div className="w-full max-w-md p-6 md:p-8 rounded-2xl border border-cyan-400/30 bg-black/60 backdrop-blur-md shadow-lg">

          <h2 className="text-xl md:text-2xl font-semibold text-center mb-2">
            Welcome Back
          </h2>

          <p className="text-center text-gray-400 mb-6 text-sm md:text-base">
            Login to continue
          </p>

          <div className="mb-4">
            <label className="text-sm text-gray-300">Email</label>
            <input
              type="email"
              placeholder="example@gmail.com"
              className="w-full mt-1 p-2 rounded-md bg-black border border-gray-600 focus:border-cyan-400 outline-none text-sm"
            />
          </div>

         
          <div className="mb-2">
            <label className="text-sm text-gray-300">Password</label>
            <input
              type="password"
              placeholder="********"
              className="w-full mt-1 p-2 rounded-md bg-black border border-gray-600 focus:border-cyan-400 outline-none text-sm"
            />
          </div>
          
          


         <div className="text-right text-xs md:text-sm text-gray-400 mb-4">
             <Link href="/forgotpassword" className="hover:text-white">
                 Forgot Password?
             </Link>
         </div>
          
          <button className="w-full py-2 rounded-md bg-lime-400 text-black font-semibold hover:bg-lime-300 transition text-sm md:text-base">
            Login
          </button>
        </div>

      </div>
    </div>
  );
}