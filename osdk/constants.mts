export const REPO_FULL_NAME = "cloud-itonami/app-itonami-bim-editor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-bim-editor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bimauthoringworkspace" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiBimEditor" as const;
export const ONTOLOGY_DISPLAY_NAME = "BIM Editor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kami-app-bim-editor workspace covering BIM project authoring, parametric family definitions, external integration bindings, interaction sessions, and UI panel configuration." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "bimAuthoringWorkspaceToRepositoryAnchor",
    "fromObject": "BimProject",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "bimAuthoringWorkspaceToCanonicalParent",
    "fromObject": "BimProject",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/bim-authoring-workspace-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BimProject": "entityId",
  "FamilyDefinition": "entityId",
  "IntegrationBinding": "entityId",
  "InteractionSession": "entityId",
  "UiPanelConfig": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-bim-project": {
    "objectType": "BimProject",
    "primaryKey": "entityId"
  },
  "define-family-parametric": {
    "objectType": "FamilyDefinition",
    "primaryKey": "entityId"
  },
  "bind-external-integration": {
    "objectType": "IntegrationBinding",
    "primaryKey": "entityId"
  },
  "start-interaction-session": {
    "objectType": "InteractionSession",
    "primaryKey": "entityId"
  },
  "configure-ui-panel": {
    "objectType": "UiPanelConfig",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
