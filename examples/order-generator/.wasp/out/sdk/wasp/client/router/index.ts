import { interpolatePath } from './linkHelpers'
import type {
  RouteDefinitionsToRoutes,
  OptionalRouteOptions,
  ParamValue,
  ExpandRouteOnOptionalStaticSegments,
} from './types'

// PUBLIC API
export const routes = {
  HomeRoute: {
    to: "/",
    build: (
      options?:
      OptionalRouteOptions
    ) => interpolatePath(
        
        "/",
        undefined,
        options?.search,
        options?.hash
      ),
  },
  AdminRoute: {
    to: "/admin",
    build: (
      options?:
      OptionalRouteOptions
    ) => interpolatePath(
        
        "/admin",
        undefined,
        options?.search,
        options?.hash
      ),
  },
  ContractsRoute: {
    to: "/contracts/:clientId",
    build: (
      options: OptionalRouteOptions
      & { params: {"clientId": ParamValue;}}
    ) => interpolatePath(
        
        "/contracts/:clientId",
        options.params,
        options?.search,
        options?.hash
      ),
  },
} as const;

// PRIVATE API
export type Routes = RouteDefinitionsToRoutes<typeof routes>

// PUBLIC API
export { Link } from './Link'
