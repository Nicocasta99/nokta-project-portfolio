import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Corre en todo excepto assets estáticos, API y archivos con extensión.
  matcher: ["/((?!api|_next|images|documents|.*\\..*).*)"],
};
