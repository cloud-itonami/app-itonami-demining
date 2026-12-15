import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateSurveyArea {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    areaCode: {
      displayName: 'AreaCode';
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
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    regionName: {
      displayName: 'RegionName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surveyStatus: {
      displayName: 'SurveyStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalAreaHectares: {
      displayName: 'TotalAreaHectares';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Creates a new survey area record and sets status to pending for NTS or TS assessment.
   */
  export interface Params {
    readonly areaCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly regionName: ActionParam.PrimitiveType<'string'>;

    readonly surveyStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalAreaHectares: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new survey area record and sets status to pending for NTS or TS assessment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateSurveyArea.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateSurveyArea.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new survey area record and sets status to pending for NTS or TS assessment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} areaCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} regionName
 * @param {ActionParam.PrimitiveType<"string">} [surveyStatus]
 * @param {ActionParam.PrimitiveType<"double">} totalAreaHectares
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateSurveyArea extends ActionDefinition<initiateSurveyArea.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateSurveyArea';
    description: 'Creates a new survey area record and sets status to pending for NTS or TS assessment.';
    displayName: 'Initiate Survey Area';
    modifiedEntities: {
      SurveyArea: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateSurveyArea.ParamsDefinition;
    rid: 'ri.action.initiate-survey-area';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-survey-area';

    signatures: initiateSurveyArea.Signatures;
  };
  apiName: 'initiateSurveyArea';
  type: 'action';
  unsanitizedApiName: 'initiate-survey-area';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateSurveyArea: initiateSurveyArea = {
  apiName: 'initiateSurveyArea',
  type: 'action',
  unsanitizedApiName: 'initiate-survey-area',
  osdkMetadata: $osdkMetadata,
};
