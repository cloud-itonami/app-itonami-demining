import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateEquipmentStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    equipmentType: {
      displayName: 'EquipmentType';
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
    inventoryId: {
      displayName: 'InventoryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastInspection: {
      displayName: 'LastInspection';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operationalStatus: {
      displayName: 'OperationalStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Updates the operational status of a detector, PPE, MDD, or mechanical equipment record.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inventoryId: ActionParam.PrimitiveType<'string'>;

    readonly lastInspection?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operationalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the operational status of a detector, PPE, MDD, or mechanical equipment record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateEquipmentStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateEquipmentStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the operational status of a detector, PPE, MDD, or mechanical equipment record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} equipmentType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inventoryId
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspection]
 * @param {ActionParam.PrimitiveType<"string">} [operationalStatus]
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateEquipmentStatus extends ActionDefinition<updateEquipmentStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateEquipmentStatus';
    description: 'Updates the operational status of a detector, PPE, MDD, or mechanical equipment record.';
    displayName: 'Update Equipment Status';
    modifiedEntities: {
      EquipmentInventory: {
        created: true;
        modified: false;
      };
    };
    parameters: updateEquipmentStatus.ParamsDefinition;
    rid: 'ri.action.update-equipment-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-equipment-status';

    signatures: updateEquipmentStatus.Signatures;
  };
  apiName: 'updateEquipmentStatus';
  type: 'action';
  unsanitizedApiName: 'update-equipment-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateEquipmentStatus: updateEquipmentStatus = {
  apiName: 'updateEquipmentStatus',
  type: 'action',
  unsanitizedApiName: 'update-equipment-status',
  osdkMetadata: $osdkMetadata,
};
