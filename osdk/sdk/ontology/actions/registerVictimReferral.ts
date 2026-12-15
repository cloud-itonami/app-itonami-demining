import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerVictimReferral {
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
    injuryType: {
      displayName: 'InjuryType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    referralDate: {
      displayName: 'ReferralDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    referralId: {
      displayName: 'ReferralId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    referralStatus: {
      displayName: 'ReferralStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    supportType: {
      displayName: 'SupportType';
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
   * Logs a new victim assistance referral for an individual affected by explosive ordnance.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly injuryType: ActionParam.PrimitiveType<'string'>;

    readonly referralDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly referralId: ActionParam.PrimitiveType<'string'>;

    readonly referralStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly supportType?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a new victim assistance referral for an individual affected by explosive ordnance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerVictimReferral.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerVictimReferral.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a new victim assistance referral for an individual affected by explosive ordnance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} injuryType
 * @param {ActionParam.PrimitiveType<"timestamp">} referralDate
 * @param {ActionParam.PrimitiveType<"string">} referralId
 * @param {ActionParam.PrimitiveType<"string">} [referralStatus]
 * @param {ActionParam.PrimitiveType<"string">} [supportType]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerVictimReferral extends ActionDefinition<registerVictimReferral.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerVictimReferral';
    description: 'Logs a new victim assistance referral for an individual affected by explosive ordnance.';
    displayName: 'Register Victim Referral';
    modifiedEntities: {
      VictimAssistanceReferral: {
        created: true;
        modified: false;
      };
    };
    parameters: registerVictimReferral.ParamsDefinition;
    rid: 'ri.action.register-victim-referral';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-victim-referral';

    signatures: registerVictimReferral.Signatures;
  };
  apiName: 'registerVictimReferral';
  type: 'action';
  unsanitizedApiName: 'register-victim-referral';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerVictimReferral: registerVictimReferral = {
  apiName: 'registerVictimReferral',
  type: 'action',
  unsanitizedApiName: 'register-victim-referral',
  osdkMetadata: $osdkMetadata,
};
