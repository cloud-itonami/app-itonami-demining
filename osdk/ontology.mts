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

export const objSurveyArea = defineObject({
  apiName: "SurveyArea",
  displayName: "Survey Area",
  pluralDisplayName: "Survey Areas",
  description: "A geographically bounded area designated for non-technical or technical survey under IMAS 08.10/08.20.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    areaCode: str(),
    totalAreaHectares: dbl(),
    surveyPhase: str(),
    hazardLevel: str(),
    lastSurveyDate: ts(),
    isActive: bool(),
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

export const objClearanceTeam = defineObject({
  apiName: "ClearanceTeam",
  displayName: "Clearance Team",
  pluralDisplayName: "Clearance Teams",
  description: "A deployed team of personnel authorized to conduct manual, dog, or mechanical clearance under IMAS 09.10.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    teamName: str(),
    teamSize: int(),
    clearanceMethod: str(),
    deploymentDate: ts(),
    isDeployed: bool(),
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

export const objLandReleaseRecord = defineObject({
  apiName: "LandReleaseRecord",
  displayName: "Land Release Record",
  pluralDisplayName: "Land Release Records",
  description: "A formal decision record documenting the release of an area from suspected explosive hazard under IMAS 07.11.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    releaseDecisionCode: str(),
    releasedAreaHectares: dbl(),
    decisionDate: ts(),
    isFinalized: bool(),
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

export const objEoreCampaign = defineObject({
  apiName: "EoreCampaign",
  displayName: "EORE Campaign",
  pluralDisplayName: "EORE Campaigns",
  description: "An Explosive Ordnance Risk Education campaign targeting communities in hazard-affected areas under IMAS 12.10.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignName: str(),
    targetPopulationEstimate: int(),
    startDate: ts(),
    endDate: ts(),
    isOngoing: bool(),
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

export const objVictimAssistanceReferral = defineObject({
  apiName: "VictimAssistanceReferral",
  displayName: "Victim Assistance Referral",
  pluralDisplayName: "Victim Assistance Referrals",
  description: "A referral record for an individual affected by explosive ordnance, routed to medical, psychosocial, or rehabilitation services.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    referralCode: str(),
    injuryType: str(),
    referralDate: ts(),
    serviceStatus: str(),
    isResolved: bool(),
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

export const objEquipmentInventory = defineObject({
  apiName: "EquipmentInventory",
  displayName: "Equipment Inventory",
  pluralDisplayName: "Equipment Inventorys",
  description: "An inventory record tracking demining equipment such as detectors, PPE, MDDs, and flails.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentType: str(),
    serialNumber: str(),
    operationalStatus: str(),
    lastInspectionDate: ts(),
    isServiceable: bool(),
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

export const linkSurveyAreaAssignedToTeam = defineLink({
  apiName: "surveyAreaAssignedToTeam",
  one: {
    object: objSurveyArea,
    metadata: {
      apiName: "assignedTeams",
      displayName: "assignedTeams",
      pluralDisplayName: "assignedTeams",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClearanceTeam,
    metadata: {
      apiName: "surveyAreas",
      displayName: "surveyAreas",
      pluralDisplayName: "surveyAreas",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLandReleaseFromSurveyArea = defineLink({
  apiName: "landReleaseFromSurveyArea",
  one: {
    object: objLandReleaseRecord,
    metadata: {
      apiName: "releaseRecords",
      displayName: "releaseRecords",
      pluralDisplayName: "releaseRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSurveyArea,
    metadata: {
      apiName: "sourceSurveyArea",
      displayName: "sourceSurveyArea",
      pluralDisplayName: "sourceSurveyArea",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEoreCampaignCoversSurveyArea = defineLink({
  apiName: "eoreCampaignCoversSurveyArea",
  one: {
    object: objEoreCampaign,
    metadata: {
      apiName: "coveredAreas",
      displayName: "coveredAreas",
      pluralDisplayName: "coveredAreas",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSurveyArea,
    metadata: {
      apiName: "sourceCampaign",
      displayName: "sourceCampaign",
      pluralDisplayName: "sourceCampaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVictimReferralLinkedToCampaign = defineLink({
  apiName: "victimReferralLinkedToCampaign",
  one: {
    object: objVictimAssistanceReferral,
    metadata: {
      apiName: "relatedReferrals",
      displayName: "relatedReferrals",
      pluralDisplayName: "relatedReferrals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEoreCampaign,
    metadata: {
      apiName: "originatingCampaign",
      displayName: "originatingCampaign",
      pluralDisplayName: "originatingCampaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEquipmentAssignedToTeam = defineLink({
  apiName: "equipmentAssignedToTeam",
  one: {
    object: objEquipmentInventory,
    metadata: {
      apiName: "assignedEquipment",
      displayName: "assignedEquipment",
      pluralDisplayName: "assignedEquipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClearanceTeam,
    metadata: {
      apiName: "operatingTeam",
      displayName: "operatingTeam",
      pluralDisplayName: "operatingTeam",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "deminingHmaToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "deminingHmaGovernedRecords",
      displayName: "deminingHmaGovernedRecords",
      pluralDisplayName: "deminingHmaGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSurveyArea,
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
  apiName: "deminingHmaToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "deminingHmaDomainItems",
      displayName: "deminingHmaDomainItems",
      pluralDisplayName: "deminingHmaDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSurveyArea,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateSurveyArea = defineCreateObjectAction({
  objectType: objSurveyArea,
  apiName: "initiate-survey-area",
  displayName: "Initiate Survey Area",
  description: "Creates a new survey area record and sets its initial survey phase to NTS.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    areaCode: reqStr(),
    totalAreaHectares: reqDbl(),
    surveyPhase: reqStr(),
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
  description: "Marks a clearance team as deployed and records the deployment date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    teamName: reqStr(),
    teamSize: reqInt(),
    clearanceMethod: reqStr(),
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
  description: "Creates a land release decision record linking a survey area to a formal release outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    releaseDecisionCode: reqStr(),
    releasedAreaHectares: reqDbl(),
    decisionDate: reqTs(),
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
  description: "Initiates a new EORE campaign with start date, target population, and associated survey areas.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignName: reqStr(),
    targetPopulationEstimate: reqInt(),
    startDate: reqTs(),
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
  description: "Registers a new victim assistance referral with injury type and initial service status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    referralCode: reqStr(),
    injuryType: reqStr(),
    referralDate: reqTs(),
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
  description: "Updates the operational status and inspection date of a piece of demining equipment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentType: reqStr(),
    serialNumber: reqStr(),
    operationalStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
