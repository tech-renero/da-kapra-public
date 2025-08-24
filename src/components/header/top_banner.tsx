import Link from "next/link";
export default function Top_banner() {
  return (
    <>
      <div className="h-10 w-full bg-primary flex items-center justify-between px-2">
        <div className="h-10 w-[33.33%] flex items-center justify-start">
          <select
            id="language"
            className="bg-transparent text-white font-bold flex items-center justify-start"
          >
            <option className="text-black" value="en">
              English
            </option>
            <option className="text-black" value="hi">
              Hindi
            </option>
            <option className="text-black" value="bn">
              Bengali
            </option>
          </select>
        </div>
        <div className="h-10 w-[33.33%] flex items-center justify-center">
          <span className="text-white font-bold text-sm hidden md:block">
            Free Shipping on orders over ₹5000
          </span>
        </div>
        <div className="h-10 w-[33.33%] flex items-center justify-end">
          <div className="flex items-center space-x-2 font-bold mr-1">
            <Link
              href="/login"
              className="text-white hover:underline font-bold"
            >
              Login
            </Link>
            <span className="text-white">|</span>
            <Link
              href="/register"
              className="text-white hover:underline font-bold"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
