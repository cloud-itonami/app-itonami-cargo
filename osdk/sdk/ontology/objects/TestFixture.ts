import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ConformanceRule } from './ConformanceRule.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TestFixture {
  export type PropertyKeys =
    | 'assertionCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expectedViolation'
    | 'fixtureId'
    | 'fixturePath'
    | 'governanceStatus'
    | 'requiresNetwork'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly testedRules: ConformanceRule.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssertionCount'
     */
    readonly assertionCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpectedViolation'
     */
    readonly expectedViolation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FixtureId'
     */
    readonly fixtureId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FixturePath'
     */
    readonly fixturePath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresNetwork'
     */
    readonly requiresNetwork: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TestFixture, TestFixture.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TestFixture.Props = keyof TestFixture.Props,
  > = $Osdk.Instance<TestFixture, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TestFixture.Props = keyof TestFixture.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TestFixture extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TestFixture';
  primaryKeyApiName: 'fixtureId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TestFixture.ObjectSet;
    props: TestFixture.Props;
    linksType: TestFixture.Links;
    strictProps: TestFixture.StrictProps;
    requiredProps: 'fixtureId';
    apiName: 'TestFixture';
    description: 'A deliberately broken manifest or claims file used in test/ to verify that conformance rules reject invalid inputs.';
    displayName: 'Test Fixture';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      testedRules: $ObjectMetadata.Link<ConformanceRule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'fixtureId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssertionCount'
       */
      assertionCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpectedViolation'
       */
      expectedViolation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FixtureId'
       */
      fixtureId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FixturePath'
       */
      fixturePath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresNetwork'
       */
      requiresNetwork: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TestFixture';
    status: 'ACTIVE';
    titleProperty: 'fixtureId';
    type: 'object';
    visibility: undefined;
  };
}

export const TestFixture = {
  type: 'object',
  apiName: 'TestFixture',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'fixtureId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TestFixture',
  },
} satisfies TestFixture & { internalDoNotUseMetadata: { rid: string } } as TestFixture;
