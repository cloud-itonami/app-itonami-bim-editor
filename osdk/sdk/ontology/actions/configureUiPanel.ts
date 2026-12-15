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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cssClass: {
      displayName: 'CssClass';
      multiplicity: false;
      nullable: true;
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
    layoutOrder: {
      displayName: 'LayoutOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    panelName: {
      displayName: 'PanelName';
      multiplicity: false;
      nullable: false;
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
   * Updates visibility, layout order, and CSS class for a workspace panel.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cssClass?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVisible: ActionParam.PrimitiveType<'boolean'>;

    readonly layoutOrder: ActionParam.PrimitiveType<'integer'>;

    readonly panelName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates visibility, layout order, and CSS class for a workspace panel.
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
 * Updates visibility, layout order, and CSS class for a workspace panel.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [cssClass]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isVisible
 * @param {ActionParam.PrimitiveType<"integer">} layoutOrder
 * @param {ActionParam.PrimitiveType<"string">} panelName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface configureUiPanel extends ActionDefinition<configureUiPanel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'configureUiPanel';
    description: 'Updates visibility, layout order, and CSS class for a workspace panel.';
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
