import type { RouteDefinitionsToRoutes, OptionalRouteOptions, ParamValue } from './types';
export declare const routes: {
    readonly HomeRoute: {
        readonly to: "/";
        readonly build: (options?: OptionalRouteOptions) => string;
    };
    readonly AdminRoute: {
        readonly to: "/admin";
        readonly build: (options?: OptionalRouteOptions) => string;
    };
    readonly ContractsRoute: {
        readonly to: "/contracts/:clientId";
        readonly build: (options: OptionalRouteOptions & {
            params: {
                "clientId": ParamValue;
            };
        }) => string;
    };
};
export type Routes = RouteDefinitionsToRoutes<typeof routes>;
export { Link } from './Link';
//# sourceMappingURL=index.d.ts.map