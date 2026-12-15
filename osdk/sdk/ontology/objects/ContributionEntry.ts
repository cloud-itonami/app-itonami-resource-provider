import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProviderProfile } from './ProviderProfile.js';
import type { RewardLedgerEntry } from './RewardLedgerEntry.js';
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

export namespace ContributionEntry {
  export type PropertyKeys =
    | 'capacityDelivered'
    | 'contributionId'
    | 'contributionTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'encryptedPayloadRef'
    | 'executionMode'
    | 'governanceStatus'
    | 'providerDid'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationStatus';

  export interface Links {
    readonly provider: $SingleLinkAccessor<ProviderProfile>;
    readonly rewardEntries: RewardLedgerEntry.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CapacityDelivered'
     */
    readonly capacityDelivered: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContributionId'
     */
    readonly contributionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ContributionTimestamp'
     */
    readonly contributionTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'EncryptedPayloadRef'
     */
    readonly encryptedPayloadRef: $PropType['string'] | undefined;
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
     *   display name: 'ProviderDid'
     */
    readonly providerDid: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VerificationStatus'
     */
    readonly verificationStatus: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ContributionEntry, ContributionEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ContributionEntry.Props = keyof ContributionEntry.Props,
  > = $Osdk.Instance<ContributionEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ContributionEntry.Props = keyof ContributionEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ContributionEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ContributionEntry';
  primaryKeyApiName: 'contributionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ContributionEntry.ObjectSet;
    props: ContributionEntry.Props;
    linksType: ContributionEntry.Links;
    strictProps: ContributionEntry.StrictProps;
    requiredProps: 'contributionId';
    apiName: 'ContributionEntry';
    description: 'Sealed record of a single resource contribution made by a provider, including payload references.';
    displayName: 'Contribution Entry';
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
      rewardEntries: $ObjectMetadata.Link<RewardLedgerEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'contributionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CapacityDelivered'
       */
      capacityDelivered: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContributionId'
       */
      contributionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContributionTimestamp'
       */
      contributionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'EncryptedPayloadRef'
       */
      encryptedPayloadRef: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ProviderDid'
       */
      providerDid: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VerificationStatus'
       */
      verificationStatus: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ContributionEntry';
    status: 'ACTIVE';
    titleProperty: 'contributionId';
    type: 'object';
    visibility: undefined;
  };
}

export const ContributionEntry = {
  type: 'object',
  apiName: 'ContributionEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'contributionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ContributionEntry',
  },
} satisfies ContributionEntry & { internalDoNotUseMetadata: { rid: string } } as ContributionEntry;
