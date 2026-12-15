import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateDidResolutionStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimId: {
      displayName: 'ClaimId';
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
    didId: {
      displayName: 'DidId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    documentHash: {
      displayName: 'DocumentHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isResolvable: {
      displayName: 'IsResolvable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    serviceEndpointCount: {
      displayName: 'ServiceEndpointCount';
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
    verificationMethodCount: {
      displayName: 'VerificationMethodCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Attempts DID resolution for the target DidDocument and updates isResolvable and documentHash accordingly.
   */
  export interface Params {
    readonly claimId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly didId: ActionParam.PrimitiveType<'string'>;

    readonly documentHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolvable: ActionParam.PrimitiveType<'boolean'>;

    readonly serviceEndpointCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationMethodCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Attempts DID resolution for the target DidDocument and updates isResolvable and documentHash accordingly.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateDidResolutionStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateDidResolutionStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Attempts DID resolution for the target DidDocument and updates isResolvable and documentHash accordingly.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [claimId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} didId
 * @param {ActionParam.PrimitiveType<"string">} [documentHash]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isResolvable
 * @param {ActionParam.PrimitiveType<"integer">} serviceEndpointCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} verificationMethodCount
 */
export interface updateDidResolutionStatus extends ActionDefinition<updateDidResolutionStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateDidResolutionStatus';
    description: 'Attempts DID resolution for the target DidDocument and updates isResolvable and documentHash accordingly.';
    displayName: 'Update DID Resolution Status';
    modifiedEntities: {
      DidDocument: {
        created: true;
        modified: false;
      };
    };
    parameters: updateDidResolutionStatus.ParamsDefinition;
    rid: 'ri.action.update-did-resolution-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-did-resolution-status';

    signatures: updateDidResolutionStatus.Signatures;
  };
  apiName: 'updateDidResolutionStatus';
  type: 'action';
  unsanitizedApiName: 'update-did-resolution-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateDidResolutionStatus: updateDidResolutionStatus = {
  apiName: 'updateDidResolutionStatus',
  type: 'action',
  unsanitizedApiName: 'update-did-resolution-status',
  osdkMetadata: $osdkMetadata,
};
