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
    contributionId: {
      displayName: 'ContributionId';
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
    encryptedAmount: {
      displayName: 'EncryptedAmount';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    encryptedCurrency: {
      displayName: 'EncryptedCurrency';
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
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ledgerEntryId: {
      displayName: 'LedgerEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Finalize a reward ledger entry, marking it as irreversible and updating the provider balance.
   */
  export interface Params {
    readonly contributionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly encryptedAmount: ActionParam.PrimitiveType<'string'>;

    readonly encryptedCurrency: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ledgerEntryId: ActionParam.PrimitiveType<'string'>;

    readonly settlementTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize a reward ledger entry, marking it as irreversible and updating the provider balance.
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
 * Finalize a reward ledger entry, marking it as irreversible and updating the provider balance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [contributionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} encryptedAmount
 * @param {ActionParam.PrimitiveType<"string">} encryptedCurrency
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"string">} ledgerEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} settlementTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleRewardLedgerEntry extends ActionDefinition<settleRewardLedgerEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleRewardLedgerEntry';
    description: 'Finalize a reward ledger entry, marking it as irreversible and updating the provider balance.';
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
