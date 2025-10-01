import { interpolatePath } from './linkHelpers';
// PUBLIC API
export const routes = {
    HomeRoute: {
        to: "/",
        build: (options) => interpolatePath("/", undefined, options?.search, options?.hash),
    },
    AdminRoute: {
        to: "/admin",
        build: (options) => interpolatePath("/admin", undefined, options?.search, options?.hash),
    },
    ContractsRoute: {
        to: "/contracts/:clientId",
        build: (options) => interpolatePath("/contracts/:clientId", options.params, options?.search, options?.hash),
    },
};
// PUBLIC API
export { Link } from './Link';
//# sourceMappingURL=index.js.map