import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace measureIdentityClaims {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimId: {
      displayName: 'ClaimId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimTimestamp: {
      displayName: 'ClaimTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    didSubject: {
      displayName: 'DidSubject';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    endpointUrl: {
      displayName: 'EndpointUrl';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measuredStatus: {
      displayName: 'MeasuredStatus';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    pipelineId: {
      displayName: 'PipelineId';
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
   * Re-fetches each IdentityClaim endpoint URL and updates measuredStatus and isResolved to reflect current network state, as with --network flag.
   */
  export interface Params {
    readonly claimId: ActionParam.PrimitiveType<'string'>;

    readonly claimTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly didSubject: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointUrl: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredStatus: ActionParam.PrimitiveType<'integer'>;

    readonly pipelineId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-fetches each IdentityClaim endpoint URL and updates measuredStatus and isResolved to reflect current network state, as with --network flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: measureIdentityClaims.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<measureIdentityClaims.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-fetches each IdentityClaim endpoint URL and updates measuredStatus and isResolved to reflect current network state, as with --network flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} claimId
 * @param {ActionParam.PrimitiveType<"timestamp">} [claimTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} didSubject
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} endpointUrl
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"integer">} measuredStatus
 * @param {ActionParam.PrimitiveType<"string">} [pipelineId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface measureIdentityClaims extends ActionDefinition<measureIdentityClaims.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'measureIdentityClaims';
    description: 'Re-fetches each IdentityClaim endpoint URL and updates measuredStatus and isResolved to reflect current network state, as with --network flag.';
    displayName: 'Measure Identity Claims';
    modifiedEntities: {
      IdentityClaim: {
        created: true;
        modified: false;
      };
    };
    parameters: measureIdentityClaims.ParamsDefinition;
    rid: 'ri.action.measure-identity-claims';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'measure-identity-claims';

    signatures: measureIdentityClaims.Signatures;
  };
  apiName: 'measureIdentityClaims';
  type: 'action';
  unsanitizedApiName: 'measure-identity-claims';
  osdkMetadata: typeof $osdkMetadata;
}

export const measureIdentityClaims: measureIdentityClaims = {
  apiName: 'measureIdentityClaims',
  type: 'action',
  unsanitizedApiName: 'measure-identity-claims',
  osdkMetadata: $osdkMetadata,
};
