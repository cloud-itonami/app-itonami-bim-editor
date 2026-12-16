import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace configureUiPanel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dockPosition: {
      displayName: 'DockPosition';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVisible: {
      displayName: 'IsVisible';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastConfiguredAt: {
      displayName: 'LastConfiguredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    panelId: {
      displayName: 'PanelId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    panelWidthPx: {
      displayName: 'PanelWidthPx';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates the visibility, dock position, or width of an editor UI panel.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dockPosition: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVisible: ActionParam.PrimitiveType<'boolean'>;

    readonly lastConfiguredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly panelId: ActionParam.PrimitiveType<'string'>;

    readonly panelWidthPx?: ActionParam.PrimitiveType<'integer'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the visibility, dock position, or width of an editor UI panel.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: configureUiPanel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<configureUiPanel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the visibility, dock position, or width of an editor UI panel.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dockPosition
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isVisible
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastConfiguredAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} panelId
 * @param {ActionParam.PrimitiveType<"integer">} [panelWidthPx]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface configureUiPanel extends ActionDefinition<configureUiPanel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'configureUiPanel';
    description: 'Updates the visibility, dock position, or width of an editor UI panel.';
    displayName: 'Configure UI Panel';
    modifiedEntities: {
      UiPanelConfig: {
        created: true;
        modified: false;
      };
    };
    parameters: configureUiPanel.ParamsDefinition;
    rid: 'ri.action.configure-ui-panel';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'configure-ui-panel';

    signatures: configureUiPanel.Signatures;
  };
  apiName: 'configureUiPanel';
  type: 'action';
  unsanitizedApiName: 'configure-ui-panel';
  osdkMetadata: typeof $osdkMetadata;
}

export const configureUiPanel: configureUiPanel = {
  apiName: 'configureUiPanel',
  type: 'action',
  unsanitizedApiName: 'configure-ui-panel',
  osdkMetadata: $osdkMetadata,
};
