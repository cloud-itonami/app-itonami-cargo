import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recountPipelineSteps {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pipelineId: {
      displayName: 'PipelineId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduleExpression: {
      displayName: 'ScheduleExpression';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stepCount: {
      displayName: 'StepCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    triggerType: {
      displayName: 'TriggerType';
      multiplicity: false;
      nullable: false;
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
   * Recalculates stepCount for the target PipelineDeclaration by summing its constituent steps, ensuring manifest consistency.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly manifestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly pipelineId: ActionParam.PrimitiveType<'string'>;

    readonly scheduleExpression: ActionParam.PrimitiveType<'string'>;

    readonly stepCount: ActionParam.PrimitiveType<'integer'>;

    readonly triggerType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculates stepCount for the target PipelineDeclaration by summing its constituent steps, ensuring manifest consistency.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recountPipelineSteps.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recountPipelineSteps.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recalculates stepCount for the target PipelineDeclaration by summing its constituent steps, ensuring manifest consistency.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [manifestId]
 * @param {ActionParam.PrimitiveType<"string">} pipelineId
 * @param {ActionParam.PrimitiveType<"string">} scheduleExpression
 * @param {ActionParam.PrimitiveType<"integer">} stepCount
 * @param {ActionParam.PrimitiveType<"string">} triggerType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recountPipelineSteps extends ActionDefinition<recountPipelineSteps.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recountPipelineSteps';
    description: 'Recalculates stepCount for the target PipelineDeclaration by summing its constituent steps, ensuring manifest consistency.';
    displayName: 'Recount Pipeline Steps';
    modifiedEntities: {
      PipelineDeclaration: {
        created: true;
        modified: false;
      };
    };
    parameters: recountPipelineSteps.ParamsDefinition;
    rid: 'ri.action.recount-pipeline-steps';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'recount-pipeline-steps';

    signatures: recountPipelineSteps.Signatures;
  };
  apiName: 'recountPipelineSteps';
  type: 'action';
  unsanitizedApiName: 'recount-pipeline-steps';
  osdkMetadata: typeof $osdkMetadata;
}

export const recountPipelineSteps: recountPipelineSteps = {
  apiName: 'recountPipelineSteps',
  type: 'action',
  unsanitizedApiName: 'recount-pipeline-steps',
  osdkMetadata: $osdkMetadata,
};
