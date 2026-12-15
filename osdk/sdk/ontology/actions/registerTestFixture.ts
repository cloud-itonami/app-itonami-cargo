import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerTestFixture {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assertionCount: {
      displayName: 'AssertionCount';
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
    expectedViolation: {
      displayName: 'ExpectedViolation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fixtureId: {
      displayName: 'FixtureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fixturePath: {
      displayName: 'FixturePath';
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
    requiresNetwork: {
      displayName: 'RequiresNetwork';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Links a new TestFixture to its expected ConformanceRule violation and records the assertion count for coverage tracking.
   */
  export interface Params {
    readonly assertionCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedViolation: ActionParam.PrimitiveType<'string'>;

    readonly fixtureId: ActionParam.PrimitiveType<'string'>;

    readonly fixturePath: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requiresNetwork?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Links a new TestFixture to its expected ConformanceRule violation and records the assertion count for coverage tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerTestFixture.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerTestFixture.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Links a new TestFixture to its expected ConformanceRule violation and records the assertion count for coverage tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} assertionCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} expectedViolation
 * @param {ActionParam.PrimitiveType<"string">} fixtureId
 * @param {ActionParam.PrimitiveType<"string">} fixturePath
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresNetwork]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerTestFixture extends ActionDefinition<registerTestFixture.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerTestFixture';
    description: 'Links a new TestFixture to its expected ConformanceRule violation and records the assertion count for coverage tracking.';
    displayName: 'Register Test Fixture';
    modifiedEntities: {
      TestFixture: {
        created: true;
        modified: false;
      };
    };
    parameters: registerTestFixture.ParamsDefinition;
    rid: 'ri.action.register-test-fixture';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-test-fixture';

    signatures: registerTestFixture.Signatures;
  };
  apiName: 'registerTestFixture';
  type: 'action';
  unsanitizedApiName: 'register-test-fixture';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerTestFixture: registerTestFixture = {
  apiName: 'registerTestFixture',
  type: 'action',
  unsanitizedApiName: 'register-test-fixture',
  osdkMetadata: $osdkMetadata,
};
