export const routeNames = {
  overview: 'crossplaneOverview',
  providers: 'crossplane-providers',
  providerDetail: 'crossplane-provider',
  providerConfigDetail: 'crossplaneProviderConfigDetail',
  managedList: 'crossplaneManagedList',
  managedDetail: 'crossplaneManagedDetail',
  managedDetailNamespaced: 'crossplaneManagedDetailNamespaced',
  resources: 'crossplaneResources',
  compositions: 'crossplaneCompositions',
  crds: 'crossplaneCRDs',
  crdDetail: 'crossplaneCRDDetail',
  map: 'crossplaneMap',
} as const;

export const routePaths = {
  overview: '/crossplane/overview',
  providers: '/crossplane/providers',
  providerDetail: '/crossplane/providers/:name',
  providerConfigDetail: '/crossplane/providers/:providerName/providerconfigs/:configName',
  managedList: '/crossplane/providers/:providerName/resources/:group/:plural',
  managedDetail: '/crossplane/providers/:providerName/resources/:group/:plural/:name',
  managedDetailNamespaced:
    '/crossplane/providers/:providerName/resources/:group/:plural/:namespace/:name',
  resources: '/crossplane/resources',
  compositions: '/crossplane/compositions',
  crds: '/crossplane/crds',
  crdDetail: '/crossplane/crds/detail',
  map: '/crossplane/map',
} as const;
