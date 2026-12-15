import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProviderProfile } from './ProviderProfile.js';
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

export namespace RewardBalance {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'encryptedTotalBalance'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasPendingRewards'
    | 'lastUpdatedTimestamp'
    | 'providerDid'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly provider: $SingleLinkAccessor<ProviderProfile>;
  }

  export interface Props {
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
     *   display name: 'EncryptedTotalBalance'
     */
    readonly encryptedTotalBalance: $PropType['string'] | undefined;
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
     *   display name: 'HasPendingRewards'
     */
    readonly hasPendingRewards: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdatedTimestamp'
     */
    readonly lastUpdatedTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProviderDid'
     */
    readonly providerDid: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<RewardBalance, RewardBalance.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RewardBalance.Props = keyof RewardBalance.Props,
  > = $Osdk.Instance<RewardBalance, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RewardBalance.Props = keyof RewardBalance.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RewardBalance extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RewardBalance';
  primaryKeyApiName: 'providerDid';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RewardBalance.ObjectSet;
    props: RewardBalance.Props;
    linksType: RewardBalance.Links;
    strictProps: RewardBalance.StrictProps;
    requiredProps: 'providerDid';
    apiName: 'RewardBalance';
    description: 'Sealed aggregate balance for a provider, computed from all finalized ledger entries.';
    displayName: 'Reward Balance';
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
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'providerDid';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EncryptedTotalBalance'
       */
      encryptedTotalBalance: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HasPendingRewards'
       */
      hasPendingRewards: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdatedTimestamp'
       */
      lastUpdatedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProviderDid'
       */
      providerDid: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.RewardBalance';
    status: 'ACTIVE';
    titleProperty: 'providerDid';
    type: 'object';
    visibility: undefined;
  };
}

export const RewardBalance = {
  type: 'object',
  apiName: 'RewardBalance',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'providerDid',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RewardBalance',
  },
} satisfies RewardBalance & { internalDoNotUseMetadata: { rid: string } } as RewardBalance;
