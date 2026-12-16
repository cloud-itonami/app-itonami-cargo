export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cargo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cargo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cargoactordescriptor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCargo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cargo Actor Descriptor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the cargo maritime-actor descriptor, covering actor declarations, DID identity, conformance rules, pipeline steps, and test fixtures." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "cargoActorDescriptorToRepositoryAnchor",
    "fromObject": "ActorManifest",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "cargoActorDescriptorToCanonicalParent",
    "fromObject": "ActorManifest",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/cargo-actor-descriptor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorManifest": "entityId",
  "DidDocument": "entityId",
  "IdentityClaim": "entityId",
  "PipelineDeclaration": "entityId",
  "ConformanceRule": "entityId",
  "TestFixture": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "validate-manifest-conformance": {
    "objectType": "ActorManifest",
    "primaryKey": "entityId"
  },
  "update-did-resolution-status": {
    "objectType": "DidDocument",
    "primaryKey": "entityId"
  },
  "register-test-fixture": {
    "objectType": "TestFixture",
    "primaryKey": "entityId"
  },
  "recount-pipeline-steps": {
    "objectType": "PipelineDeclaration",
    "primaryKey": "entityId"
  },
  "measure-identity-claims": {
    "objectType": "IdentityClaim",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
