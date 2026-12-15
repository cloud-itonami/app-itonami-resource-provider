import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ContributionEntry } from './ContributionEntry.js';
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

export namespace RewardLedgerEntry {
  export type PropertyKeys =
    | 'contributionId'
    | 'createdAt'
    | 'egressPermitted'
    | 'encryptedAmount'
    | 'encryptedCurrency'
    | 'executionMode'
    | 'governanceStatus'
    | 'isFinalized'
    | 'ledgerEntryId'
    | 'settlementTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly contribution: $SingleLinkAccessor<ContributionEntry>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ContributionId'
     */
    readonly contributionId: $PropType['string'] | undefined;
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
     *   display name: 'EncryptedAmount'
     */
    readonly encryptedAmount: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EncryptedCurrency'
     */
    readonly encryptedCurrency: $PropType['string'] | undefined;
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
     *   display name: 'IsFinalized'
     */
    readonly isFinalized: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LedgerEntryId'
     */
    readonly ledgerEntryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SettlementTimestamp'
     */
    readonly settlementTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RewardLedgerEntry, RewardLedgerEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RewardLedgerEntry.Props = keyof RewardLedgerEntry.Props,
  > = $Osdk.Instance<RewardLedgerEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RewardLedgerEntry.Props = keyof RewardLedgerEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RewardLedgerEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RewardLedgerEntry';
  primaryKeyApiName: 'ledgerEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RewardLedgerEntry.ObjectSet;
    props: RewardLedgerEntry.Props;
    linksType: RewardLedgerEntry.Links;
    strictProps: RewardLedgerEntry.StrictProps;
    requiredProps: 'ledgerEntryId';
    apiName: 'RewardLedgerEntry';
    description: 'Sealed immutable record of a reward transaction issued to a provider.';
    displayName: 'Reward Ledger Entry';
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
      contribution: $ObjectMetadata.Link<ContributionEntry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'ledgerEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ContributionId'
       */
      contributionId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EncryptedAmount'
       */
      encryptedAmount: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EncryptedCurrency'
       */
      encryptedCurrency: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsFinalized'
       */
      isFinalized: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LedgerEntryId'
       */
      ledgerEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettlementTimestamp'
       */
      settlementTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.RewardLedgerEntry';
    status: 'ACTIVE';
    titleProperty: 'ledgerEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const RewardLedgerEntry = {
  type: 'object',
  apiName: 'RewardLedgerEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'ledgerEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RewardLedgerEntry',
  },
} satisfies RewardLedgerEntry & { internalDoNotUseMetadata: { rid: string } } as RewardLedgerEntry;
