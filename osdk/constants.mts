export const REPO_FULL_NAME = "cloud-itonami/app-itonami-bim-editor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-bim-editor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bimauthoringworkspace" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiBimEditor" as const;
export const ONTOLOGY_DISPLAY_NAME = "BIM Authoring Workspace Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kami-app-bim-editor workspace that orchestrates building model authoring, family editing, project management, and interaction through the kotoba-lang/bim library stack." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "InteractionSession": "entityId",
  "IntegrationBinding": "entityId",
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
  "start-interaction-session": {
    "objectType": "InteractionSession",
    "primaryKey": "entityId"
  },
  "bind-external-integration": {
    "objectType": "IntegrationBinding",
    "primaryKey": "entityId"
  },
  "configure-ui-panel": {
    "objectType": "UiPanelConfig",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
