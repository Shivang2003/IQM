import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const routeNames = {
  dashboard: "Dashboard",
  cases: "Case Queue",
  "case-details": "Case Details",
  verification: "Verification",
  distribution: "Distribution",
  reports: "Reports",
  exceptions: "Exceptions",
};

export default function Breadcrumbs() {
  const location = useLocation();

  const paths = location.pathname.split("/").filter(Boolean);

  return (
    <nav className="flex items-center gap-2 text-sm">
      <Link to="/" className="text-gray-500 hover:text-gray-900">
        Dashboard
      </Link>

      {paths.map((path, index) => {
        const isLast = index === paths.length - 1;
        const label =
          routeNames[path] ||
          (path.startsWith("IQM-") ? path : path);

        const url = "/" + paths.slice(0, index + 1).join("/");

        return (
          <div key={url} className="flex items-center gap-2">
            <ChevronRight size={15} className="text-gray-400" />

            {isLast ? (
              <span className="font-medium text-gray-900">
                {label}
              </span>
            ) : (
              <Link
                to={url}
                className="text-gray-500 hover:text-gray-900"
              >
                {label}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}