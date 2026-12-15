import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishResourceListing {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    availabilityWindow: {
      displayName: 'AvailabilityWindow';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    capacityUnits: {
      displayName: 'CapacityUnits';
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
    isPlaintext: {
      displayName: 'IsPlaintext';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    listingId: {
      displayName: 'ListingId';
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
    resourceType: {
      displayName: 'ResourceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitPrice: {
      displayName: 'UnitPrice';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Create a new plaintext resource listing entry in the public catalog via sdk.write.
   */
  export interface Params {
    readonly availabilityWindow?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly capacityUnits: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPlaintext?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly listingId: ActionParam.PrimitiveType<'string'>;

    readonly providerDid?: ActionParam.PrimitiveType<'string'> | null;

    readonly resourceType: ActionParam.PrimitiveType<'string'>;

    readonly unitPrice: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new plaintext resource listing entry in the public catalog via sdk.write.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishResourceListing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishResourceListing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new plaintext resource listing entry in the public catalog via sdk.write.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [availabilityWindow]
 * @param {ActionParam.PrimitiveType<"integer">} capacityUnits
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPlaintext]
 * @param {ActionParam.PrimitiveType<"string">} listingId
 * @param {ActionParam.PrimitiveType<"string">} [providerDid]
 * @param {ActionParam.PrimitiveType<"string">} resourceType
 * @param {ActionParam.PrimitiveType<"double">} unitPrice
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishResourceListing extends ActionDefinition<publishResourceListing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishResourceListing';
    description: 'Create a new plaintext resource listing entry in the public catalog via sdk.write.';
    displayName: 'Publish Resource Listing';
    modifiedEntities: {
      ResourceListing: {
        created: true;
        modified: false;
      };
    };
    parameters: publishResourceListing.ParamsDefinition;
    rid: 'ri.action.publish-resource-listing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-resource-listing';

    signatures: publishResourceListing.Signatures;
  };
  apiName: 'publishResourceListing';
  type: 'action';
  unsanitizedApiName: 'publish-resource-listing';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishResourceListing: publishResourceListing = {
  apiName: 'publishResourceListing',
  type: 'action',
  unsanitizedApiName: 'publish-resource-listing',
  osdkMetadata: $osdkMetadata,
};
