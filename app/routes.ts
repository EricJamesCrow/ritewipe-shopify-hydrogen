import type {RouteConfig} from '@remix-run/dev/routes';
import {flatRoutes} from '@remix-run/fs-routes';

export const routes: RouteConfig = (routeManifest) => {
  return {
    ...flatRoutes({
      rootDirectory: 'app/routes',
    })(routeManifest),
  };
};
