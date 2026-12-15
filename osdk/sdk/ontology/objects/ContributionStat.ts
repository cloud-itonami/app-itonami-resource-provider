import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ResourceListing } from './ResourceListing.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ContributionStat {
  export type PropertyKeys =
    | 'aggregationTimestamp'
    | 'contributionCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'listingId'
    | 'resourceType'
    | 'statId'
    | 'totalCapacityContributed'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly listing: $SingleLinkAccessor<ResourceListing>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AggregationTimestamp'
     */
    readonly aggregationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContributionCount'
     */
    readonly contributionCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ListingId'
     */
    readonly listingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResourceType'
     */
    readonly resourceType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatId'
     */
    readonly statId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TotalCapacityContributed'
     */
    readonly totalCapacityContributed: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ContributionStat, ContributionStat.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ContributionStat.Props = keyof ContributionStat.Props,
  > = $Osdk.Instance<ContributionStat, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ContributionStat.Props = keyof ContributionStat.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ContributionStat extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ContributionStat';
  primaryKeyApiName: 'statId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ContributionStat.ObjectSet;
    props: ContributionStat.Props;
    linksType: ContributionStat.Links;
    strictProps: ContributionStat.StrictProps;
    requiredProps: 'statId';
    apiName: 'ContributionStat';
    description: 'Plaintext aggregate statistic derived from contributions, used for public catalog analytics.';
    displayName: 'Contribution Statistic';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      listing: $ObjectMetadata.Link<ResourceListing, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'statId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AggregationTimestamp'
       */
      aggregationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContributionCount'
       */
      contributionCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ListingId'
       */
      listingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResourceType'
       */
      resourceType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatId'
       */
      statId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalCapacityContributed'
       */
      totalCapacityContributed: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ContributionStat';
    status: 'ACTIVE';
    titleProperty: 'statId';
    type: 'object';
    visibility: undefined;
  };
}

export const ContributionStat = {
  type: 'object',
  apiName: 'ContributionStat',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'statId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ContributionStat',
  },
} satisfies ContributionStat & { internalDoNotUseMetadata: { rid: string } } as ContributionStat;
