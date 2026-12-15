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
  description: "Common governed interface for cloud-itonami/app-itonami-demining under ADR-2608130100 and ADR-0093.",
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

export const objSurveyArea = defineObject({
  apiName: "SurveyArea",
  displayName: "Survey Area",
  pluralDisplayName: "Survey Areas",
  description: "A geographic area designated for non-technical or technical survey under IMAS 08.10/08.20.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    areaCode: str(),
    regionName: str(),
    totalAreaHectares: dbl(),
    surveyStatus: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClearanceTeam = defineObject({
  apiName: "ClearanceTeam",
  displayName: "Clearance Team",
  pluralDisplayName: "Clearance Teams",
  description: "A deployed team of personnel conducting manual, dog, or mechanical clearance under IMAS 09.10.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    teamId: str(),
    teamName: str(),
    methodType: str(),
    personnelCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLandReleaseRecord = defineObject({
  apiName: "LandReleaseRecord",
  displayName: "Land Release Record",
  pluralDisplayName: "Land Release Records",
  description: "A formal decision record documenting land release under IMAS 07.11, including area cleared, destroyed, or released.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    releaseId: str(),
    decisionDate: ts(),
    areaReleasedHectares: dbl(),
    releaseMethod: str(),
    approvedBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEoreCampaign = defineObject({
  apiName: "EoreCampaign",
  displayName: "EORE Campaign",
  pluralDisplayName: "EORE Campaigns",
  description: "An Explosive Ordnance Risk Education campaign under IMAS 12.10 targeting at-risk communities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignId: str(),
    campaignName: str(),
    targetPopulationEstimate: int(),
    startDate: ts(),
    endDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVictimAssistanceReferral = defineObject({
  apiName: "VictimAssistanceReferral",
  displayName: "Victim Assistance Referral",
  pluralDisplayName: "Victim Assistance Referrals",
  description: "A referral record for an individual affected by explosive ordnance, linking to medical, rehabilitation, or socio-economic support.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    referralId: str(),
    referralDate: ts(),
    injuryType: str(),
    referralStatus: str(),
    supportType: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentInventory = defineObject({
  apiName: "EquipmentInventory",
  displayName: "Equipment Inventory",
  pluralDisplayName: "Equipment Inventorys",
  description: "An inventory record for detectors, PPE, mine detection dogs, or mechanical clearance equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inventoryId: str(),
    equipmentType: str(),
    quantity: int(),
    operationalStatus: str(),
    lastInspection: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSurveyAreaHasClearanceTeam = defineLink({
  apiName: "surveyAreaHasClearanceTeam",
  one: {
    object: objSurveyArea,
    metadata: {
      apiName: "clearanceTeams",
      displayName: "clearanceTeams",
      pluralDisplayName: "clearanceTeams",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClearanceTeam,
    metadata: {
      apiName: "surveyArea",
      displayName: "surveyArea",
      pluralDisplayName: "surveyArea",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClearanceTeamProducesLandRelease = defineLink({
  apiName: "clearanceTeamProducesLandRelease",
  one: {
    object: objClearanceTeam,
    metadata: {
      apiName: "landReleaseRecords",
      displayName: "landReleaseRecords",
      pluralDisplayName: "landReleaseRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLandReleaseRecord,
    metadata: {
      apiName: "clearanceTeam",
      displayName: "clearanceTeam",
      pluralDisplayName: "clearanceTeam",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSurveyAreaInformsEoreCampaign = defineLink({
  apiName: "surveyAreaInformsEoreCampaign",
  one: {
    object: objSurveyArea,
    metadata: {
      apiName: "eoreCampaigns",
      displayName: "eoreCampaigns",
      pluralDisplayName: "eoreCampaigns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEoreCampaign,
    metadata: {
      apiName: "surveyArea",
      displayName: "surveyArea",
      pluralDisplayName: "surveyArea",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLandReleaseTriggersVictimAssistance = defineLink({
  apiName: "landReleaseTriggersVictimAssistance",
  one: {
    object: objLandReleaseRecord,
    metadata: {
      apiName: "victimAssistanceReferrals",
      displayName: "victimAssistanceReferrals",
      pluralDisplayName: "victimAssistanceReferrals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVictimAssistanceReferral,
    metadata: {
      apiName: "landReleaseRecord",
      displayName: "landReleaseRecord",
      pluralDisplayName: "landReleaseRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClearanceTeamUsesEquipment = defineLink({
  apiName: "clearanceTeamUsesEquipment",
  one: {
    object: objClearanceTeam,
    metadata: {
      apiName: "equipmentRecords",
      displayName: "equipmentRecords",
      pluralDisplayName: "equipmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentInventory,
    metadata: {
      apiName: "clearanceTeam",
      displayName: "clearanceTeam",
      pluralDisplayName: "clearanceTeam",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateSurveyArea = defineCreateObjectAction({
  objectType: objSurveyArea,
  apiName: "initiate-survey-area",
  displayName: "Initiate Survey Area",
  description: "Creates a new survey area record and sets status to pending for NTS or TS assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    areaCode: reqStr(),
    regionName: reqStr(),
    totalAreaHectares: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployClearanceTeam = defineCreateObjectAction({
  objectType: objClearanceTeam,
  apiName: "deploy-clearance-team",
  displayName: "Deploy Clearance Team",
  description: "Registers a new clearance team and assigns it to a survey area for operational deployment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    teamId: reqStr(),
    teamName: reqStr(),
    methodType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueLandRelease = defineCreateObjectAction({
  objectType: objLandReleaseRecord,
  apiName: "issue-land-release",
  displayName: "Issue Land Release",
  description: "Records a formal land release decision following clearance completion under IMAS 07.11.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    releaseId: reqStr(),
    decisionDate: reqTs(),
    areaReleasedHectares: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLaunchEoreCampaign = defineCreateObjectAction({
  objectType: objEoreCampaign,
  apiName: "launch-eore-campaign",
  displayName: "Launch EORE Campaign",
  description: "Creates a new EORE campaign record linked to a survey area for risk education delivery.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignId: reqStr(),
    campaignName: reqStr(),
    targetPopulationEstimate: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterVictimReferral = defineCreateObjectAction({
  objectType: objVictimAssistanceReferral,
  apiName: "register-victim-referral",
  displayName: "Register Victim Referral",
  description: "Logs a new victim assistance referral for an individual affected by explosive ordnance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    referralId: reqStr(),
    referralDate: reqTs(),
    injuryType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateEquipmentStatus = defineCreateObjectAction({
  objectType: objEquipmentInventory,
  apiName: "update-equipment-status",
  displayName: "Update Equipment Status",
  description: "Updates the operational status of a detector, PPE, MDD, or mechanical equipment record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inventoryId: reqStr(),
    equipmentType: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
