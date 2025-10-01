import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Root } from '../../../../src/client/Root.jsx'


import HomePage from '../../../../src/client/pages/HomePage.jsx'
import AdminPage from '../../../../src/client/pages/AdminPage.jsx'
import ContractsPage from '../../../../src/client/pages/ContractsPage.jsx'


import { DefaultRootErrorBoundary } from './components/DefaultRootErrorBoundary'

import { routes } from 'wasp/client/router'

export const routeNameToRouteComponent = {
  HomeRoute: HomePage,
  AdminRoute: AdminPage,
  ContractsRoute: ContractsPage,
} as const;

const waspDefinedRoutes = [
]
const userDefinedRoutes = Object.entries(routes).map(([routeKey, route]) => {
  return {
    path: route.to,
    Component: routeNameToRouteComponent[routeKey],
  }
})

const browserRouter = createBrowserRouter([{
  path: '/',
  element: <Root />,
  ErrorBoundary: DefaultRootErrorBoundary,
  children: [
    ...waspDefinedRoutes,
    ...userDefinedRoutes,
  ],
}])

export const router = <RouterProvider router={browserRouter} />
