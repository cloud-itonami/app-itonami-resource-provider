import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerProviderProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    encryptedContactInfo: {
      displayName: 'EncryptedContactInfo';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    encryptedDisplayName: {
      displayName: 'EncryptedDisplayName';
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
    isSealed: {
      displayName: 'IsSealed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    providerDid: {
      displayName: 'ProviderDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationTimestamp: {
      displayName: 'RegistrationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    trustTier: {
      displayName: 'TrustTier';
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
  };

  /**
   * Create a new sealed provider profile with encrypted PII fields via sdk.encryptedWrite.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly encryptedContactInfo: ActionParam.PrimitiveType<'string'>;

    readonly encryptedDisplayName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSealed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly providerDid: ActionParam.PrimitiveType<'string'>;

    readonly registrationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly trustTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new sealed provider profile with encrypted PII fields via sdk.encryptedWrite.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerProviderProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerProviderProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new sealed provider profile with encrypted PII fields via sdk.encryptedWrite.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} encryptedContactInfo
 * @param {ActionParam.PrimitiveType<"string">} encryptedDisplayName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSealed]
 * @param {ActionParam.PrimitiveType<"string">} providerDid
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [trustTier]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerProviderProfile extends ActionDefinition<registerProviderProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerProviderProfile';
    description: 'Create a new sealed provider profile with encrypted PII fields via sdk.encryptedWrite.';
    displayName: 'Register Provider Profile';
    modifiedEntities: {
      ProviderProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: registerProviderProfile.ParamsDefinition;
    rid: 'ri.action.register-provider-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-provider-profile';

    signatures: registerProviderProfile.Signatures;
  };
  apiName: 'registerProviderProfile';
  type: 'action';
  unsanitizedApiName: 'register-provider-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerProviderProfile: registerProviderProfile = {
  apiName: 'registerProviderProfile',
  type: 'action',
  unsanitizedApiName: 'register-provider-profile',
  osdkMetadata: $osdkMetadata,
};
