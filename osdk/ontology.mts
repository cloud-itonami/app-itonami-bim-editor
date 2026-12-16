import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBimProject = defineObject({
  apiName: "BimProject",
  displayName: "BIM Project",
  pluralDisplayName: "BIM Projects",
  description: "A top-level building information modelling project authored in the editor workspace.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    ifcSchemaVersion: str(),
    totalElementCount: int(),
    lastModifiedAt: ts(),
    isArchived: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFamilyDefinition = defineObject({
  apiName: "FamilyDefinition",
  displayName: "Family Definition",
  pluralDisplayName: "Family Definitions",
  description: "A parametric building element family (e.g. door, wall, beam) defined within a BIM project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    familyName: str(),
    ifcClass: str(),
    parametricCount: int(),
    defaultMaterialDensity: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntegrationBinding = defineObject({
  apiName: "IntegrationBinding",
  displayName: "Integration Binding",
  pluralDisplayName: "Integration Bindings",
  description: "A binding connecting the BIM editor to an external service or data source.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bindingType: str(),
    endpointUrl: str(),
    lastSyncedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInteractionSession = defineObject({
  apiName: "InteractionSession",
  displayName: "Interaction Session",
  pluralDisplayName: "Interaction Sessions",
  description: "An active editor interaction session capturing user actions and viewport state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionMode: str(),
    viewportZoomLevel: dbl(),
    isActive: bool(),
    startedAt: ts(),
    actionCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUiPanelConfig = defineObject({
  apiName: "UiPanelConfig",
  displayName: "UI Panel Configuration",
  pluralDisplayName: "UI Panel Configurations",
  description: "Configuration for a left-rail or floating UI panel in the editor workspace.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    panelId: str(),
    isVisible: bool(),
    dockPosition: str(),
    panelWidthPx: int(),
    lastConfiguredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsFamilyDefinition = defineLink({
  apiName: "containsFamilyDefinition",
  one: {
    object: objBimProject,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFamilyDefinition,
    metadata: {
      apiName: "childFamilies",
      displayName: "childFamilies",
      pluralDisplayName: "childFamilies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBindsToProject = defineLink({
  apiName: "bindsToProject",
  one: {
    object: objIntegrationBinding,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBimProject,
    metadata: {
      apiName: "childBindings",
      displayName: "childBindings",
      pluralDisplayName: "childBindings",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatesOnProject = defineLink({
  apiName: "operatesOnProject",
  one: {
    object: objInteractionSession,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBimProject,
    metadata: {
      apiName: "childSessions",
      displayName: "childSessions",
      pluralDisplayName: "childSessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConfiguresPanelForSession = defineLink({
  apiName: "configuresPanelForSession",
  one: {
    object: objUiPanelConfig,
    metadata: {
      apiName: "parentSession",
      displayName: "parentSession",
      pluralDisplayName: "parentSession",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInteractionSession,
    metadata: {
      apiName: "childPanels",
      displayName: "childPanels",
      pluralDisplayName: "childPanels",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReferencesFamilyInBinding = defineLink({
  apiName: "referencesFamilyInBinding",
  one: {
    object: objIntegrationBinding,
    metadata: {
      apiName: "parentFamily",
      displayName: "parentFamily",
      pluralDisplayName: "parentFamily",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFamilyDefinition,
    metadata: {
      apiName: "childBindings",
      displayName: "childBindings",
      pluralDisplayName: "childBindings",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "bimAuthoringWorkspaceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "bimAuthoringWorkspaceGovernedRecords",
      displayName: "bimAuthoringWorkspaceGovernedRecords",
      pluralDisplayName: "bimAuthoringWorkspaceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBimProject,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "bimAuthoringWorkspaceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "bimAuthoringWorkspaceDomainItems",
      displayName: "bimAuthoringWorkspaceDomainItems",
      pluralDisplayName: "bimAuthoringWorkspaceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBimProject,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateBimProject = defineCreateObjectAction({
  objectType: objBimProject,
  apiName: "create-bim-project",
  displayName: "Create BIM Project",
  description: "Initialises a new BIM project with a specified IFC schema version and project name.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    ifcSchemaVersion: reqStr(),
    totalElementCount: reqInt(),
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
  displayName: "Define Family Parametric",
  description: "Creates or updates a parametric family definition within a BIM project, setting IFC class and material density.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    familyName: reqStr(),
    ifcClass: reqStr(),
    parametricCount: reqInt(),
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
  description: "Establishes a new integration binding between the BIM editor and an external service, enforcing egress policy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bindingType: reqStr(),
    endpointUrl: reqStr(),
    lastSyncedAt: reqTs(),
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
  description: "Opens a new editor interaction session in the specified mode against a BIM project.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionMode: reqStr(),
    viewportZoomLevel: reqDbl(),
    isActive: reqBool(),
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
  description: "Updates the visibility, dock position, or width of an editor UI panel.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    panelId: reqStr(),
    isVisible: reqBool(),
    dockPosition: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
