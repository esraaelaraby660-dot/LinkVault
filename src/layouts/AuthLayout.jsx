import { Outlet } from "react-router-dom";


export default function AuthLayout({ paddingy="lg:py-10"}) {
  return (
    <div className={`bg-bg-body min-h-screen w-full flex items-start justify-center py-4 md:py-6  ${paddingy}`}>
      <div className="w-full max-w-md mx-auto">
        <Outlet/>
      </div>
    </div>
  )
}
