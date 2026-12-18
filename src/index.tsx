import { registerRoute, registerSidebarEntry } from '@kinvolk/headlamp-plugin/lib';
import { crossplaneMonochromeIcon } from './common/crossplaneIcon';
import CompositionList from './compositions';
import CRDList, { CRDDetail } from './crds/CRDList';
import ManagedDetail from './managed/ManagedDetail';
import ManagedList from './managed/ManagedList';
import CrossplaneMap from './map/custom/CrossplaneMap';
import { registerHeadlampMap } from './map/headlamp/registerHeadlampMap';
import CrossplaneOverview from './overview';
import ProviderConfigDetail from './providerconfigs/ProviderConfigDetail';
import { ProviderDetails } from './providers/ProviderDetails';
import { ProviderList } from './providers/ProviderList';
import ResourceList from './resources/ResourceList';
import { routeNames, routePaths } from './routes';

// ── Sidebar ──────────────────────────────────────────────────────────────────

registerSidebarEntry({
  parent: null,
  name: 'crossplane',
  label: 'Crossplane',
  url: routePaths.overview,
  icon: crossplaneMonochromeIcon,
});

registerSidebarEntry({
  parent: 'crossplane',
  name: 'crossplane-overview',
  label: 'Overview',
  url: routePaths.overview,
});

registerSidebarEntry({
  parent: 'crossplane',
  name: 'crossplane-providers',
  label: 'Providers',
  url: routePaths.providers,
});

registerSidebarEntry({
  parent: 'crossplane',
  name: 'crossplane-resources',
  label: 'Resources',
  url: routePaths.resources,
});

registerSidebarEntry({
  parent: 'crossplane',
  name: 'crossplane-compositions',
  label: 'Compositions',
  url: routePaths.compositions,
});

registerSidebarEntry({
  parent: 'crossplane',
  name: 'crossplane-crds',
  label: 'CRDs',
  url: routePaths.crds,
});

registerSidebarEntry({
  parent: 'crossplane',
  name: 'crossplane-map',
  label: 'Map (preview)',
  url: routePaths.map,
});

// ── Routes ───────────────────────────────────────────────────────────────────

registerRoute({
  path: routePaths.overview,
  sidebar: 'crossplane-overview',
  name: routeNames.overview,
  exact: true,
  component: CrossplaneOverview,
});

registerRoute({
  path: routePaths.providers,
  sidebar: 'crossplane-providers',
  name: routeNames.providers,
  exact: true,
  component: ProviderList,
});

registerRoute({
  path: routePaths.providerDetail,
  sidebar: 'crossplane-providers',
  name: routeNames.providerDetail,
  exact: true,
  component: ProviderDetails,
});

registerRoute({
  path: routePaths.providerConfigDetail,
  sidebar: 'crossplane-providers',
  name: routeNames.providerConfigDetail,
  exact: true,
  component: ProviderConfigDetail,
});

// Namespaced managed resource detail (namespace + name both present)
registerRoute({
  path: routePaths.managedDetailNamespaced,
  sidebar: 'crossplane-providers',
  name: routeNames.managedDetailNamespaced,
  exact: true,
  component: ManagedDetail,
});

// Cluster-scoped managed resource detail
registerRoute({
  path: routePaths.managedDetail,
  sidebar: 'crossplane-providers',
  name: routeNames.managedDetail,
  exact: true,
  component: ManagedDetail,
});

// Managed resource list for a provider CRD type
registerRoute({
  path: routePaths.managedList,
  sidebar: 'crossplane-providers',
  name: routeNames.managedList,
  exact: true,
  component: ManagedList,
});

registerRoute({
  path: routePaths.resources,
  sidebar: 'crossplane-resources',
  name: routeNames.resources,
  exact: true,
  component: ResourceList,
});

registerRoute({
  path: routePaths.compositions,
  sidebar: 'crossplane-compositions',
  name: routeNames.compositions,
  exact: true,
  component: CompositionList,
});

registerRoute({
  path: routePaths.crds,
  sidebar: 'crossplane-crds',
  name: routeNames.crds,
  exact: true,
  component: CRDList,
});

registerRoute({
  path: routePaths.crdDetail,
  sidebar: 'crossplane-crds',
  name: routeNames.crdDetail,
  exact: true,
  component: CRDDetail,
});

registerRoute({
  path: routePaths.map,
  sidebar: 'crossplane-map',
  name: routeNames.map,
  exact: true,
  isFullWidth: true,
  component: CrossplaneMap,
});

// ── Map integration ───────────────────────────────────────────────────────────

registerHeadlampMap();
