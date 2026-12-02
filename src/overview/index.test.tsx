import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createElement } from 'react';
import { Link as RouterLink, MemoryRouter, Route, useLocation } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => {
  const Container = ({ children }: any) => children;
  (window as any).pluginLib = {
    MuiCore: {
      Box: ({ children, onClick }: any) => createElement('div', { onClick }, children),
      Typography: ({ children }: any) => <span>{children}</span>,
      Paper: Container,
      CircularProgress: () => 'Loading',
      Alert: Container,
    },
  };
  return {
    createRouteURL: vi.fn<(routeName: string, params?: Record<string, unknown>) => string>(
      routeName =>
        routeName === 'crossplaneResources'
          ? '/sdk/resources'
          : routeName === 'crossplaneProviderConfigDetail'
          ? '/sdk/providerconfig'
          : '/sdk/provider'
    ),
  };
});

vi.mock('@kinvolk/headlamp-plugin/lib', () => ({
  Router: { createRouteURL: mocks.createRouteURL },
}));
vi.mock('@kinvolk/headlamp-plugin/lib/CommonComponents', () => ({
  Link: ({ routeName, params, children }: any) => (
    <RouterLink to={mocks.createRouteURL(routeName, params)}>{children}</RouterLink>
  ),
}));
vi.mock('../providers/provider', () => ({
  Provider: {
    useList: () => [
      [
        {
          metadata: { name: 'provider-aws' },
          jsonData: { status: { currentRevision: 'revision-a' } },
        },
      ],
      null,
    ],
  },
}));
vi.mock('../helpers', () => ({
  useAllManagedResources: () => ({
    items: [
      {
        _providerName: 'provider-aws',
        status: { conditions: [{ type: 'Ready', status: 'True' }] },
      },
    ],
    loading: false,
  }),
  useCRDsForProvider: () => [[{ jsonData: { spec: { names: { plural: 'providerconfigs' } } } }]],
}));
vi.mock('../helpers/useCustomResources', () => ({
  useCustomResourceList: () => ({ items: [{ metadata: { name: 'production' } }] }),
}));

import CrossplaneOverview from './index';

function Location() {
  const { pathname, search } = useLocation();
  return <div data-testid="location">{pathname + search}</div>;
}

function renderOverview() {
  render(
    <MemoryRouter initialEntries={['/c/cluster-a+cluster-b/crossplane/overview']}>
      <Route path="/c/:cluster/crossplane/overview">
        <CrossplaneOverview />
      </Route>
      <Location />
    </MemoryRouter>
  );
}

beforeEach(() => mocks.createRouteURL.mockClear());
afterEach(cleanup);

it('opens a provider card through its registered SDK route', () => {
  renderOverview();

  fireEvent.click(screen.getByText('provider-aws'));

  expect(mocks.createRouteURL).toHaveBeenCalledWith('crossplane-provider', {
    name: 'provider-aws',
  });
  expect(screen.getByTestId('location').textContent).toBe('/sdk/provider');
});

it.each([
  { index: 1, query: '?status=ready' },
  { index: 3, query: '?provider=provider-aws&status=ready' },
])(
  'keeps the Donut filter query when following the SDK resource URL ($query)',
  ({ index, query }) => {
    renderOverview();

    fireEvent.click(screen.getAllByText('Ready')[index]);

    expect(mocks.createRouteURL).toHaveBeenCalledWith('crossplaneResources');
    expect(screen.getByTestId('location').textContent).toBe(`/sdk/resources${query}`);
  }
);

it('opens the ProviderConfig through its registered SDK link', () => {
  renderOverview();

  fireEvent.click(screen.getByRole('link', { name: 'production' }));

  expect(mocks.createRouteURL).toHaveBeenCalledWith('crossplaneProviderConfigDetail', {
    providerName: 'provider-aws',
    configName: 'production',
  });
  expect(screen.getByTestId('location').textContent).toBe('/sdk/providerconfig');
});
