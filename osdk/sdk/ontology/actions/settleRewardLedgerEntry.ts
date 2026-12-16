import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleRewardLedgerEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ledgerSequence: {
      displayName: 'LedgerSequence';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rewardAmount: {
      displayName: 'RewardAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    settled: {
      displayName: 'Settled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    settlementTimestamp: {
      displayName: 'SettlementTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a pending reward ledger entry as settled and updates the provider's sealed reward balance accordingly.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ledgerSequence?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly rewardAmount: ActionParam.PrimitiveType<'double'>;

    readonly settled: ActionParam.PrimitiveType<'boolean'>;

    readonly settlementTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a pending reward ledger entry as settled and updates the provider's sealed reward balance accordingly.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleRewardLedgerEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleRewardLedgerEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a pending reward ledger entry as settled and updates the provider's sealed reward balance accordingly.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [ledgerSequence]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} rewardAmount
 * @param {ActionParam.PrimitiveType<"boolean">} settled
 * @param {ActionParam.PrimitiveType<"timestamp">} settlementTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleRewardLedgerEntry extends ActionDefinition<settleRewardLedgerEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleRewardLedgerEntry';
    description: "Marks a pending reward ledger entry as settled and updates the provider's sealed reward balance accordingly.";
    displayName: 'Settle Reward Ledger Entry';
    modifiedEntities: {
      RewardLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: settleRewardLedgerEntry.ParamsDefinition;
    rid: 'ri.action.settle-reward-ledger-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-reward-ledger-entry';

    signatures: settleRewardLedgerEntry.Signatures;
  };
  apiName: 'settleRewardLedgerEntry';
  type: 'action';
  unsanitizedApiName: 'settle-reward-ledger-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleRewardLedgerEntry: settleRewardLedgerEntry = {
  apiName: 'settleRewardLedgerEntry',
  type: 'action',
  unsanitizedApiName: 'settle-reward-ledger-entry',
  osdkMetadata: $osdkMetadata,
};
