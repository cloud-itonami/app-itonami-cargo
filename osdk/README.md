<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cargo — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cargo-v1`
- **Display Name**: Cargo Actor Descriptor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `cargoActorDescriptorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `cargoActorDescriptorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorManifest` (PK: `entityId`) — Top-level declaration of what the cargo actor names, requires, and pipelines it owns.
- `DidDocument` (PK: `entityId`) — Decentralized Identifier document for the cargo actor, used for identity claims and resolution.
- `IdentityClaim` (PK: `entityId`) — A measured identity claim binding the actor's name and delivery surface to fixed test expectations.
- `PipelineDeclaration` (PK: `entityId`) — A single pipeline declared by the cargo actor, including trigger type and step composition.
- `ConformanceRule` (PK: `entityId`) — A pure conformance rule from the descriptor that validates structural invariants of the actor manifest.
- `TestFixture` (PK: `entityId`) — A deliberately broken fixture used to verify that conformance rules reject invalid manifests.
