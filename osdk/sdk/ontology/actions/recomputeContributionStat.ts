import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recomputeContributionStat {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aggregationTimestamp: {
      displayName: 'AggregationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    contributionCount: {
      displayName: 'ContributionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    listingId: {
      displayName: 'ListingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resourceType: {
      displayName: 'ResourceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statId: {
      displayName: 'StatId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalCapacityContributed: {
      displayName: 'TotalCapacityContributed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Recalculate the plaintext aggregate statistic from verified contributions.
   */
  export interface Params {
    readonly aggregationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly contributionCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly listingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resourceType: ActionParam.PrimitiveType<'string'>;

    readonly statId: ActionParam.PrimitiveType<'string'>;

    readonly totalCapacityContributed: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculate the plaintext aggregate statistic from verified contributions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recomputeContributionStat.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recomputeContributionStat.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recalculate the plaintext aggregate statistic from verified contributions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [aggregationTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} contributionCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [listingId]
 * @param {ActionParam.PrimitiveType<"string">} resourceType
 * @param {ActionParam.PrimitiveType<"string">} statId
 * @param {ActionParam.PrimitiveType<"integer">} totalCapacityContributed
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recomputeContributionStat extends ActionDefinition<recomputeContributionStat.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recomputeContributionStat';
    description: 'Recalculate the plaintext aggregate statistic from verified contributions.';
    displayName: 'Recompute Contribution Statistic';
    modifiedEntities: {
      ContributionStat: {
        created: true;
        modified: false;
      };
    };
    parameters: recomputeContributionStat.ParamsDefinition;
    rid: 'ri.action.recompute-contribution-stat';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'recompute-contribution-stat';

    signatures: recomputeContributionStat.Signatures;
  };
  apiName: 'recomputeContributionStat';
  type: 'action';
  unsanitizedApiName: 'recompute-contribution-stat';
  osdkMetadata: typeof $osdkMetadata;
}

export const recomputeContributionStat: recomputeContributionStat = {
  apiName: 'recomputeContributionStat',
  type: 'action',
  unsanitizedApiName: 'recompute-contribution-stat',
  osdkMetadata: $osdkMetadata,
};
