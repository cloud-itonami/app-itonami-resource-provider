import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ResourceListing } from './ResourceListing.js';
import type { ContributionEntry } from './ContributionEntry.js';
import type { RewardBalance } from './RewardBalance.js';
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

export namespace ProviderProfile {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'encryptedContactInfo'
    | 'encryptedDisplayName'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSealed'
    | 'providerDid'
    | 'registrationTimestamp'
    | 'trustTier'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly balances: RewardBalance.ObjectSet;
    readonly contributions: ContributionEntry.ObjectSet;
    readonly listings: ResourceListing.ObjectSet;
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
     *   display name: 'EncryptedContactInfo'
     */
    readonly encryptedContactInfo: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EncryptedDisplayName'
     */
    readonly encryptedDisplayName: $PropType['string'] | undefined;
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
     *   display name: 'IsSealed'
     */
    readonly isSealed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProviderDid'
     */
    readonly providerDid: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RegistrationTimestamp'
     */
    readonly registrationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrustTier'
     */
    readonly trustTier: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProviderProfile, ProviderProfile.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProviderProfile.Props = keyof ProviderProfile.Props,
  > = $Osdk.Instance<ProviderProfile, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProviderProfile.Props = keyof ProviderProfile.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProviderProfile extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProviderProfile';
  primaryKeyApiName: 'providerDid';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProviderProfile.ObjectSet;
    props: ProviderProfile.Props;
    linksType: ProviderProfile.Links;
    strictProps: ProviderProfile.StrictProps;
    requiredProps: 'providerDid';
    apiName: 'ProviderProfile';
    description: 'Sealed (E2E encrypted) profile containing provider PII, identity, and contribution preferences.';
    displayName: 'Provider Profile';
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
      balances: $ObjectMetadata.Link<RewardBalance, true>;
      contributions: $ObjectMetadata.Link<ContributionEntry, true>;
      listings: $ObjectMetadata.Link<ResourceListing, true>;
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
       *   display name: 'EncryptedContactInfo'
       */
      encryptedContactInfo: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EncryptedDisplayName'
       */
      encryptedDisplayName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsSealed'
       */
      isSealed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProviderDid'
       */
      providerDid: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationTimestamp'
       */
      registrationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrustTier'
       */
      trustTier: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ProviderProfile';
    status: 'ACTIVE';
    titleProperty: 'providerDid';
    type: 'object';
    visibility: undefined;
  };
}

export const ProviderProfile = {
  type: 'object',
  apiName: 'ProviderProfile',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'providerDid',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProviderProfile',
  },
} satisfies ProviderProfile & { internalDoNotUseMetadata: { rid: string } } as ProviderProfile;
