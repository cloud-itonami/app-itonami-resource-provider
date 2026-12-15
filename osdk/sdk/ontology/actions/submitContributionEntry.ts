import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitContributionEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacityDelivered: {
      displayName: 'CapacityDelivered';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    contributionId: {
      displayName: 'ContributionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contributionTimestamp: {
      displayName: 'ContributionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    encryptedPayloadRef: {
      displayName: 'EncryptedPayloadRef';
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
    providerDid: {
      displayName: 'ProviderDid';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Record a sealed contribution with encrypted payload reference via sdk.encryptedWrite.
   */
  export interface Params {
    readonly capacityDelivered: ActionParam.PrimitiveType<'integer'>;

    readonly contributionId: ActionParam.PrimitiveType<'string'>;

    readonly contributionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly encryptedPayloadRef: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly providerDid?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStatus?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a sealed contribution with encrypted payload reference via sdk.encryptedWrite.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitContributionEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitContributionEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a sealed contribution with encrypted payload reference via sdk.encryptedWrite.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} capacityDelivered
 * @param {ActionParam.PrimitiveType<"string">} contributionId
 * @param {ActionParam.PrimitiveType<"timestamp">} contributionTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} encryptedPayloadRef
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [providerDid]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationStatus]
 */
export interface submitContributionEntry extends ActionDefinition<submitContributionEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitContributionEntry';
    description: 'Record a sealed contribution with encrypted payload reference via sdk.encryptedWrite.';
    displayName: 'Submit Contribution Entry';
    modifiedEntities: {
      ContributionEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: submitContributionEntry.ParamsDefinition;
    rid: 'ri.action.submit-contribution-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-contribution-entry';

    signatures: submitContributionEntry.Signatures;
  };
  apiName: 'submitContributionEntry';
  type: 'action';
  unsanitizedApiName: 'submit-contribution-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitContributionEntry: submitContributionEntry = {
  apiName: 'submitContributionEntry',
  type: 'action',
  unsanitizedApiName: 'submit-contribution-entry',
  osdkMetadata: $osdkMetadata,
};
