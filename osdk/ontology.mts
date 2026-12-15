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
  description: "Common governed interface for cloud-itonami/app-itonami-bim-editor under ADR-2608130100 and ADR-0093.",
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

export const objBimProject = defineObject({
  apiName: "BimProject",
  displayName: "BIM Project",
  pluralDisplayName: "BIM Projects",
  description: "A top-level building information modeling project that aggregates families, interactions, and authored building models.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFamilyDefinition = defineObject({
  apiName: "FamilyDefinition",
  displayName: "Family Definition",
  pluralDisplayName: "Family Definitions",
  description: "A parametric family definition used in the building model, authored via the family_editor module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    familyName: str(),
    ifcClass: str(),
    parameterCount: int(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInteractionSession = defineObject({
  apiName: "InteractionSession",
  displayName: "Interaction Session",
  pluralDisplayName: "Interaction Sessions",
  description: "A user interaction session within the editor that captures viewport events, selection state, and orchestration commands.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionState: str(),
    viewportMode: str(),
    selectionCount: int(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntegrationBinding = defineObject({
  apiName: "IntegrationBinding",
  displayName: "Integration Binding",
  pluralDisplayName: "Integration Bindings",
  description: "A binding record that connects the editor app to external services such as kotoba-lang/bim, IFC exchange, or cloud collaboration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetService: str(),
    bindingProtocol: str(),
    isEnabled: bool(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUiPanelConfig = defineObject({
  apiName: "UiPanelConfig",
  displayName: "UI Panel Configuration",
  pluralDisplayName: "UI Panel Configurations",
  description: "Configuration record for a panel in the editor workspace (authoring rail, inspector, viewport).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    panelName: str(),
    isVisible: bool(),
    layoutOrder: int(),
    cssClass: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectContainsFamily = defineLink({
  apiName: "projectContainsFamily",
  one: {
    object: objBimProject,
    metadata: {
      apiName: "families",
      displayName: "families",
      pluralDisplayName: "families",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFamilyDefinition,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasInteraction = defineLink({
  apiName: "projectHasInteraction",
  one: {
    object: objBimProject,
    metadata: {
      apiName: "interactionSessions",
      displayName: "interactionSessions",
      pluralDisplayName: "interactionSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInteractionSession,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectBindsIntegration = defineLink({
  apiName: "projectBindsIntegration",
  one: {
    object: objBimProject,
    metadata: {
      apiName: "integrationBindings",
      displayName: "integrationBindings",
      pluralDisplayName: "integrationBindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntegrationBinding,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectRendersPanel = defineLink({
  apiName: "projectRendersPanel",
  one: {
    object: objBimProject,
    metadata: {
      apiName: "panelConfigs",
      displayName: "panelConfigs",
      pluralDisplayName: "panelConfigs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUiPanelConfig,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInteractionSelectsFamily = defineLink({
  apiName: "interactionSelectsFamily",
  one: {
    object: objInteractionSession,
    metadata: {
      apiName: "selectedFamilies",
      displayName: "selectedFamilies",
      pluralDisplayName: "selectedFamilies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFamilyDefinition,
    metadata: {
      apiName: "selectingSession",
      displayName: "selectingSession",
      pluralDisplayName: "selectingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateBimProject = defineCreateObjectAction({
  objectType: objBimProject,
  apiName: "create-bim-project",
  displayName: "Create BIM Project",
  description: "Creates a new BIM project with ISIC Rev.5 classification and domain slug assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    isicRev5Code: reqStr(),
    domainSlug: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDefineFamilyParametric = defineCreateObjectAction({
  objectType: objFamilyDefinition,
  apiName: "define-family-parametric",
  displayName: "Define Family Parameters",
  description: "Creates or updates a parametric family definition with IFC class mapping.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    familyName: reqStr(),
    ifcClass: reqStr(),
    parameterCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartInteractionSession = defineCreateObjectAction({
  objectType: objInteractionSession,
  apiName: "start-interaction-session",
  displayName: "Start Interaction Session",
  description: "Initiates a new editor interaction session bound to a project viewport.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionState: reqStr(),
    viewportMode: reqStr(),
    selectionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBindExternalIntegration = defineCreateObjectAction({
  objectType: objIntegrationBinding,
  apiName: "bind-external-integration",
  displayName: "Bind External Integration",
  description: "Establishes a new integration binding between the editor and an external BIM service.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetService: reqStr(),
    bindingProtocol: reqStr(),
    isEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfigureUiPanel = defineCreateObjectAction({
  objectType: objUiPanelConfig,
  apiName: "configure-ui-panel",
  displayName: "Configure UI Panel",
  description: "Updates visibility, layout order, and CSS class for a workspace panel.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    panelName: reqStr(),
    isVisible: reqBool(),
    layoutOrder: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
