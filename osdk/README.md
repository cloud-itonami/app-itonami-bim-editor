<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-bim-editor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-bim-editor-v1`
- **Display Name**: BIM Editor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `bimAuthoringWorkspaceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `bimAuthoringWorkspaceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `BimProject` (PK: `entityId`) — A top-level building information modelling project authored in the editor workspace.
- `FamilyDefinition` (PK: `entityId`) — A parametric building element family (e.g. door, wall, beam) defined within a BIM project.
- `IntegrationBinding` (PK: `entityId`) — A binding connecting the BIM editor to an external service or data source.
- `InteractionSession` (PK: `entityId`) — An active editor interaction session capturing user actions and viewport state.
- `UiPanelConfig` (PK: `entityId`) — Configuration for a left-rail or floating UI panel in the editor workspace.
