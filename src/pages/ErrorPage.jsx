import { NavLink, useNavigate, useRouteError } from "react-router";

export default function ErrorPage() {
  const error = useRouteError();
  const navigate = useNavigate();
  const handleOnClick = () => {
    navigate(-1);
  };
  console.log(error);

  return (
    <div className="center-container">
      <main className="w-full max-w-md bg-white rounded-2xl shadow-md p-6">
        <div className="text-center">
          <p className="text-base font-semibold text-[#ff6d4d]">404</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-balance text-gray-900 sm:text-7xl">
            Page not found
          </h1>
          <p className="mt-6 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">
            Sorry, we couldn’t find the page you’re looking for.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <NavLink
              to={"/dashboard"}
              href="#"
              className="rounded-md bg-[#ff6d4d] px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#000000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#df6145]"
            >
              Go to Dashboard
            </NavLink>
            <NavLink
              to={"/support"}
              className="text-sm font-semibold text-gray-900"
              onClick={handleOnClick}
            >
              Go Back <span aria-hidden="true">&rarr;</span>
            </NavLink>
          </div>
        </div>
      </main>
    </div>
  );
}
