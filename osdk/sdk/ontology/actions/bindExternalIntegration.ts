import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace bindExternalIntegration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bindingProtocol: {
      displayName: 'BindingProtocol';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isEnabled: {
      displayName: 'IsEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    targetService: {
      displayName: 'TargetService';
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
   * Establishes a new integration binding between the editor and an external BIM service.
   */
  export interface Params {
    readonly bindingProtocol: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly targetService: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Establishes a new integration binding between the editor and an external BIM service.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: bindExternalIntegration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<bindExternalIntegration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Establishes a new integration binding between the editor and an external BIM service.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bindingProtocol
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isEnabled
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} targetService
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface bindExternalIntegration extends ActionDefinition<bindExternalIntegration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'bindExternalIntegration';
    description: 'Establishes a new integration binding between the editor and an external BIM service.';
    displayName: 'Bind External Integration';
    modifiedEntities: {
      IntegrationBinding: {
        created: true;
        modified: false;
      };
    };
    parameters: bindExternalIntegration.ParamsDefinition;
    rid: 'ri.action.bind-external-integration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'bind-external-integration';

    signatures: bindExternalIntegration.Signatures;
  };
  apiName: 'bindExternalIntegration';
  type: 'action';
  unsanitizedApiName: 'bind-external-integration';
  osdkMetadata: typeof $osdkMetadata;
}

export const bindExternalIntegration: bindExternalIntegration = {
  apiName: 'bindExternalIntegration',
  type: 'action',
  unsanitizedApiName: 'bind-external-integration',
  osdkMetadata: $osdkMetadata,
};
