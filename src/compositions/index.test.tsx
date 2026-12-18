import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { afterEach, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ openCRDDetailByGroupPlural: vi.fn() }));

vi.mock('@kinvolk/headlamp-plugin/lib/CommonComponents', () => ({
  // Renders each column's cell from the resource class's list, like the real table does.
  ResourceListView: ({ resourceClass, columns }: any) => {
    const [items] = resourceClass.useList();
    return (
      <div>
        {items.map((item: any) =>
          columns
            .filter((col: any) => typeof col !== 'string')
            .map((col: any) => (
              <span key={`${item.metadata.name}-${col.id}`}>
                {col.render ? col.render(item) : col.getValue(item)}
              </span>
            ))
        )}
      </div>
    );
  },
  StatusLabel: ({ children }: any) => children,
}));
vi.mock('../common/Resources', () => ({
  Composition: { useList: () => [[], null] },
  CompositeResourceDefinition: {
    useList: () => [
      [
        {
          metadata: { name: 'webservices.platform.example.org' },
          jsonData: {
            spec: {
              group: 'platform.example.org',
              names: { kind: 'WebService', plural: 'webservices' },
            },
            status: { conditions: [{ type: 'Established', status: 'True' }] },
          },
        },
      ],
      null,
    ],
  },
}));
vi.mock('../crds/CRDList', () => ({
  openCRDDetailByGroupPlural: mocks.openCRDDetailByGroupPlural,
}));

import CompositionList from './index';

afterEach(cleanup);

it('opens the XR instances of an XRD when its name is clicked', () => {
  render(<CompositionList />);
  fireEvent.click(screen.getByRole('button', { name: 'webservices.platform.example.org' }));
  expect(mocks.openCRDDetailByGroupPlural).toHaveBeenCalledWith(
    'platform.example.org',
    'webservices'
  );
});
