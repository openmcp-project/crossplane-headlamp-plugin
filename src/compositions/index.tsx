import { ResourceListView } from '@kinvolk/headlamp-plugin/lib/CommonComponents';
import { Link } from '@mui/material';
import { ConditionBadge } from '../common/ConditionBadge';
import { CompositeResourceDefinition, Composition } from '../common/Resources';
import { openCRDDetailByGroupPlural } from '../crds/CRDList';

function establishedCondition(xrd: CompositeResourceDefinition): {
  isTrue: boolean | undefined;
  text: string;
} {
  const conditions: any[] = xrd?.jsonData?.status?.conditions ?? [];
  switch (conditions.find((c: any) => c.type === 'Established')?.status) {
    case 'True':
      return { isTrue: true, text: 'Established' };
    case 'False':
      return { isTrue: false, text: 'Not Established' };
    default:
      return { isTrue: undefined, text: 'Unknown' };
  }
}

function compositeType(comp: Composition): string {
  const typeRef = comp?.jsonData?.spec?.compositeTypeRef;
  return typeRef ? `${typeRef.apiVersion} / ${typeRef.kind}` : '—';
}

export default function CompositionList() {
  return (
    <>
      <ResourceListView
        title="Compositions"
        resourceClass={Composition}
        headerProps={{ titleSideActions: [] }}
        columns={[
          {
            id: 'name',
            label: 'Name',
            getValue: (comp: Composition) => comp?.metadata?.name,
          },
          {
            id: 'compositeType',
            label: 'Composite Type',
            getValue: compositeType,
          },
          'age',
        ]}
      />
      <ResourceListView
        title="Composite Resource Definitions"
        resourceClass={CompositeResourceDefinition}
        headerProps={{ titleSideActions: [] }}
        columns={[
          {
            id: 'name',
            label: 'Name',
            getValue: (xrd: CompositeResourceDefinition) => xrd?.metadata?.name,
            // The generated CRD's detail panel lists the XR instances in its Resources tab.
            render: (xrd: CompositeResourceDefinition) => (
              <Link
                component="button"
                type="button"
                sx={{ textAlign: 'left' }}
                onClick={() =>
                  openCRDDetailByGroupPlural(
                    xrd.jsonData?.spec?.group ?? '',
                    xrd.jsonData?.spec?.names?.plural ?? ''
                  )
                }
              >
                {xrd.metadata?.name}
              </Link>
            ),
          },
          {
            id: 'group',
            label: 'Group',
            getValue: (xrd: CompositeResourceDefinition) => xrd?.jsonData?.spec?.group ?? '—',
          },
          {
            id: 'kind',
            label: 'Kind',
            getValue: (xrd: CompositeResourceDefinition) => xrd?.jsonData?.spec?.names?.kind ?? '—',
          },
          {
            id: 'established',
            label: 'Established',
            getValue: (xrd: CompositeResourceDefinition) => establishedCondition(xrd).text,
            render: (xrd: CompositeResourceDefinition) => (
              <ConditionBadge {...establishedCondition(xrd)} />
            ),
          },
          'age',
        ]}
      />
    </>
  );
}
