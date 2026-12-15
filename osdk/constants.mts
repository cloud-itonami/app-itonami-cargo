export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cargo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cargo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamicargodescriptor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCargo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Cargo Actor Descriptor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models the declarative identity, pipeline topology, and conformance rules of the etzhayyim cargo actor descriptor — a specification-only artifact that names what the actor claims without implementing" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-cargo-descriptor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorManifest": "manifestId",
  "PipelineDeclaration": "pipelineId",
  "IdentityClaim": "claimId",
  "ConformanceRule": "ruleId",
  "TestFixture": "fixtureId",
  "DidDocument": "didId"
} as const;
export const ACTION_BINDINGS = {
  "validate-manifest-conformance": {
    "objectType": "ActorManifest",
    "primaryKey": "manifestId"
  },
  "measure-identity-claims": {
    "objectType": "IdentityClaim",
    "primaryKey": "claimId"
  },
  "register-test-fixture": {
    "objectType": "TestFixture",
    "primaryKey": "fixtureId"
  },
  "update-did-resolution-status": {
    "objectType": "DidDocument",
    "primaryKey": "didId"
  },
  "recount-pipeline-steps": {
    "objectType": "PipelineDeclaration",
    "primaryKey": "pipelineId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
