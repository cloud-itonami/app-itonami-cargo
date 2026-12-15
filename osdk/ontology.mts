import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cargo under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "The top-level JSON-LD declaration of the cargo actor: its identity, pipeline count, step count, and actor paths.",
  primaryKeyPropertyApiName: "manifestId",
  titlePropertyApiName: "manifestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    manifestId: str(),
    actorName: str(),
    pipelineCount: int(),
    stepCount: int(),
    actorPathCount: int(),
    manifestHash: str(),
    lastValidated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineDeclaration = defineObject({
  apiName: "PipelineDeclaration",
  displayName: "Pipeline Declaration",
  pluralDisplayName: "Pipeline Declarations",
  description: "A single pipeline entry within the actor manifest, classified by trigger type (cron, subscribeRepos, xrpc).",
  primaryKeyPropertyApiName: "pipelineId",
  titlePropertyApiName: "pipelineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pipelineId: str(),
    triggerType: str(),
    stepCount: int(),
    scheduleExpression: str(),
    isActive: bool(),
    manifestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityClaim = defineObject({
  apiName: "IdentityClaim",
  displayName: "Identity Claim",
  pluralDisplayName: "Identity Claims",
  description: "A measured identity assertion from docs/identity-claims.edn, pinning DID resolution, endpoint URLs, and HTTP status codes as test expectations.",
  primaryKeyPropertyApiName: "claimId",
  titlePropertyApiName: "claimId",
  implementsInterfaces: interfaceMapping,
  properties: {
    claimId: str(),
    didSubject: str(),
    endpointUrl: str(),
    measuredStatus: int(),
    claimTimestamp: ts(),
    isResolved: bool(),
    pipelineId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConformanceRule = defineObject({
  apiName: "ConformanceRule",
  displayName: "Conformance Rule",
  pluralDisplayName: "Conformance Rules",
  description: "A pure (I/O-free) validation rule from descriptor.cljk that checks structural constraints on the actor manifest.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleName: str(),
    isPure: bool(),
    violationMessage: str(),
    severity: str(),
    manifestId: str(),
    fixtureId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTestFixture = defineObject({
  apiName: "TestFixture",
  displayName: "Test Fixture",
  pluralDisplayName: "Test Fixtures",
  description: "A deliberately broken manifest or claims file used in test/ to verify that conformance rules reject invalid inputs.",
  primaryKeyPropertyApiName: "fixtureId",
  titlePropertyApiName: "fixtureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    fixtureId: str(),
    fixturePath: str(),
    expectedViolation: str(),
    assertionCount: int(),
    requiresNetwork: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDidDocument = defineObject({
  apiName: "DidDocument",
  displayName: "DID Document",
  pluralDisplayName: "DID Documents",
  description: "The .well-known/did.json artifact declaring the actor's decentralized identity, including verification methods and service endpoints.",
  primaryKeyPropertyApiName: "didId",
  titlePropertyApiName: "didId",
  implementsInterfaces: interfaceMapping,
  properties: {
    didId: str(),
    verificationMethodCount: int(),
    serviceEndpointCount: int(),
    isResolvable: bool(),
    documentHash: str(),
    claimId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkManifestContainsPipeline = defineLink({
  apiName: "manifestContainsPipeline",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "pipelines",
      displayName: "pipelines",
      pluralDisplayName: "pipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipelineDeclaration,
    metadata: {
      apiName: "containingManifest",
      displayName: "containingManifest",
      pluralDisplayName: "containingManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkManifestValidatedByRule = defineLink({
  apiName: "manifestValidatedByRule",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConformanceRule,
    metadata: {
      apiName: "validatedManifests",
      displayName: "validatedManifests",
      pluralDisplayName: "validatedManifests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkIdentityClaimForDid = defineLink({
  apiName: "identityClaimForDid",
  one: {
    object: objIdentityClaim,
    metadata: {
      apiName: "claims",
      displayName: "claims",
      pluralDisplayName: "claims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDidDocument,
    metadata: {
      apiName: "claimedDocument",
      displayName: "claimedDocument",
      pluralDisplayName: "claimedDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const linkFixtureTestsRule = defineLink({
  apiName: "fixtureTestsRule",
  one: {
    object: objTestFixture,
    metadata: {
      apiName: "testedRules",
      displayName: "testedRules",
      pluralDisplayName: "testedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConformanceRule,
    metadata: {
      apiName: "testingFixtures",
      displayName: "testingFixtures",
      pluralDisplayName: "testingFixtures",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "fixtureId",
});

export const linkPipelineDeclaresStep = defineLink({
  apiName: "pipelineDeclaresStep",
  one: {
    object: objPipelineDeclaration,
    metadata: {
      apiName: "relatedClaims",
      displayName: "relatedClaims",
      pluralDisplayName: "relatedClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityClaim,
    metadata: {
      apiName: "declaringPipeline",
      displayName: "declaringPipeline",
      pluralDisplayName: "declaringPipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "pipelineId",
});

export const actionValidateManifestConformance = defineCreateObjectAction({
  objectType: objActorManifest,
  apiName: "validate-manifest-conformance",
  displayName: "Validate Manifest Conformance",
  description: "Runs all ConformanceRule objects against the target ActorManifest and records pass/fail results, mirroring the kbb test suite execution.",
  status: "active",
  parameterConfiguration: {
    manifestId: reqStr(),
    actorName: reqStr(),
    pipelineCount: reqInt(),
    stepCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMeasureIdentityClaims = defineCreateObjectAction({
  objectType: objIdentityClaim,
  apiName: "measure-identity-claims",
  displayName: "Measure Identity Claims",
  description: "Re-fetches each IdentityClaim endpoint URL and updates measuredStatus and isResolved to reflect current network state, as with --network flag.",
  status: "active",
  parameterConfiguration: {
    claimId: reqStr(),
    didSubject: reqStr(),
    endpointUrl: reqStr(),
    measuredStatus: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterTestFixture = defineCreateObjectAction({
  objectType: objTestFixture,
  apiName: "register-test-fixture",
  displayName: "Register Test Fixture",
  description: "Links a new TestFixture to its expected ConformanceRule violation and records the assertion count for coverage tracking.",
  status: "active",
  parameterConfiguration: {
    fixtureId: reqStr(),
    fixturePath: reqStr(),
    expectedViolation: reqStr(),
    assertionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateDidResolutionStatus = defineCreateObjectAction({
  objectType: objDidDocument,
  apiName: "update-did-resolution-status",
  displayName: "Update DID Resolution Status",
  description: "Attempts DID resolution for the target DidDocument and updates isResolvable and documentHash accordingly.",
  status: "active",
  parameterConfiguration: {
    didId: reqStr(),
    verificationMethodCount: reqInt(),
    serviceEndpointCount: reqInt(),
    isResolvable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecountPipelineSteps = defineCreateObjectAction({
  objectType: objPipelineDeclaration,
  apiName: "recount-pipeline-steps",
  displayName: "Recount Pipeline Steps",
  description: "Recalculates stepCount for the target PipelineDeclaration by summing its constituent steps, ensuring manifest consistency.",
  status: "active",
  parameterConfiguration: {
    pipelineId: reqStr(),
    triggerType: reqStr(),
    stepCount: reqInt(),
    scheduleExpression: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
