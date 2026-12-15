import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProviderProfile } from './ProviderProfile.js';
import type { ContributionStat } from './ContributionStat.js';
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

export namespace ResourceListing {
  export type PropertyKeys =
    | 'availabilityWindow'
    | 'capacityUnits'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPlaintext'
    | 'listingId'
    | 'providerDid'
    | 'resourceType'
    | 'unitPrice'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly provider: $SingleLinkAccessor<ProviderProfile>;
    readonly statistics: ContributionStat.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AvailabilityWindow'
     */
    readonly availabilityWindow: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CapacityUnits'
     */
    readonly capacityUnits: $PropType['integer'] | undefined;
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
     *   display name: 'IsPlaintext'
     */
    readonly isPlaintext: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ListingId'
     */
    readonly listingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProviderDid'
     */
    readonly providerDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResourceType'
     */
    readonly resourceType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitPrice'
     */
    readonly unitPrice: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ResourceListing, ResourceListing.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResourceListing.Props = keyof ResourceListing.Props,
  > = $Osdk.Instance<ResourceListing, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResourceListing.Props = keyof ResourceListing.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ResourceListing extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ResourceListing';
  primaryKeyApiName: 'listingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ResourceListing.ObjectSet;
    props: ResourceListing.Props;
    linksType: ResourceListing.Links;
    strictProps: ResourceListing.StrictProps;
    requiredProps: 'listingId';
    apiName: 'ResourceListing';
    description: 'A public, plaintext catalog entry describing a resource offering on the marketplace.';
    displayName: 'Resource Listing';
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
      provider: $ObjectMetadata.Link<ProviderProfile, false>;
      statistics: $ObjectMetadata.Link<ContributionStat, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'listingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AvailabilityWindow'
       */
      availabilityWindow: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CapacityUnits'
       */
      capacityUnits: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsPlaintext'
       */
      isPlaintext: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ListingId'
       */
      listingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProviderDid'
       */
      providerDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResourceType'
       */
      resourceType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitPrice'
       */
      unitPrice: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.ResourceListing';
    status: 'ACTIVE';
    titleProperty: 'listingId';
    type: 'object';
    visibility: undefined;
  };
}

export const ResourceListing = {
  type: 'object',
  apiName: 'ResourceListing',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'listingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ResourceListing',
  },
} satisfies ResourceListing & { internalDoNotUseMetadata: { rid: string } } as ResourceListing;
