import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => {
  const Container = ({ children }: any) => children;
  (window as any).pluginLib = {
    MuiCore: { Typography: Container, Box: Container, Chip: ({ label }: any) => label },
  };
  return {
    createRouteURL: vi.fn(() => '/sdk/resource'),
    scope: 'Cluster',
    namespace: undefined as string | undefined,
  };
});

vi.mock('@kinvolk/headlamp-plugin/lib', () => ({
  Router: { createRouteURL: mocks.createRouteURL },
  K8s: {
    ResourceClasses: {
      CustomResourceDefinition: {
        useList: () => [
          [
            {
              jsonData: {
                spec: {
                  group: 'example.org',
                  names: { plural: 'buckets', kind: 'Bucket' },
                  scope: mocks.scope,
                },
              },
            },
          ],
          null,
        ],
      },
    },
  },
}));
vi.mock('../helpers/useCustomResources', () => ({
  useCustomResourceList: () => ({
    items: [{ metadata: { name: 'sample', namespace: mocks.namespace } }],
    error: null,
  }),
}));

import ManagedList from './ManagedList';

beforeEach(() => mocks.createRouteURL.mockClear());
afterEach(cleanup);

it.each([
  { scope: 'Cluster', namespace: undefined, route: 'crossplaneManagedDetail' },
  { scope: 'Namespaced', namespace: 'team-a', route: 'crossplaneManagedDetailNamespaced' },
])('opens a $scope resource through its registered SDK route', ({ scope, namespace, route }) => {
  mocks.scope = scope;
  mocks.namespace = namespace;
  render(
    <MemoryRouter
      initialEntries={[
        '/c/cluster-a+cluster-b/crossplane/providers/provider-aws/resources/example.org/buckets',
      ]}
    >
      <Route path="/c/:cluster/crossplane/providers/:providerName/resources/:group/:plural">
        <ManagedList />
      </Route>
      <Route path="/sdk/resource">Resource destination</Route>
    </MemoryRouter>
  );

  fireEvent.click(screen.getByText('sample'));
  expect(mocks.createRouteURL).toHaveBeenCalledWith(route, {
    providerName: 'provider-aws',
    group: 'example.org',
    plural: 'buckets',
    name: 'sample',
    ...(namespace ? { namespace } : {}),
  });
  expect(screen.getByText('Resource destination')).toBeTruthy();
});
