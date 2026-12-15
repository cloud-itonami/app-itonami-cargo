import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateManifestConformance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorName: {
      displayName: 'ActorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorPathCount: {
      displayName: 'ActorPathCount';
      multiplicity: false;
      nullable: true;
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
    lastValidated: {
      displayName: 'LastValidated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    manifestHash: {
      displayName: 'ManifestHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pipelineCount: {
      displayName: 'PipelineCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    stepCount: {
      displayName: 'StepCount';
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
   * Runs all ConformanceRule objects against the target ActorManifest and records pass/fail results, mirroring the kbb test suite execution.
   */
  export interface Params {
    readonly actorName: ActionParam.PrimitiveType<'string'>;

    readonly actorPathCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastValidated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly manifestHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly manifestId: ActionParam.PrimitiveType<'string'>;

    readonly pipelineCount: ActionParam.PrimitiveType<'integer'>;

    readonly stepCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs all ConformanceRule objects against the target ActorManifest and records pass/fail results, mirroring the kbb test suite execution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateManifestConformance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateManifestConformance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs all ConformanceRule objects against the target ActorManifest and records pass/fail results, mirroring the kbb test suite execution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorName
 * @param {ActionParam.PrimitiveType<"integer">} [actorPathCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastValidated]
 * @param {ActionParam.PrimitiveType<"string">} [manifestHash]
 * @param {ActionParam.PrimitiveType<"string">} manifestId
 * @param {ActionParam.PrimitiveType<"integer">} pipelineCount
 * @param {ActionParam.PrimitiveType<"integer">} stepCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateManifestConformance extends ActionDefinition<validateManifestConformance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateManifestConformance';
    description: 'Runs all ConformanceRule objects against the target ActorManifest and records pass/fail results, mirroring the kbb test suite execution.';
    displayName: 'Validate Manifest Conformance';
    modifiedEntities: {
      ActorManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: validateManifestConformance.ParamsDefinition;
    rid: 'ri.action.validate-manifest-conformance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-manifest-conformance';

    signatures: validateManifestConformance.Signatures;
  };
  apiName: 'validateManifestConformance';
  type: 'action';
  unsanitizedApiName: 'validate-manifest-conformance';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateManifestConformance: validateManifestConformance = {
  apiName: 'validateManifestConformance',
  type: 'action',
  unsanitizedApiName: 'validate-manifest-conformance',
  osdkMetadata: $osdkMetadata,
};
