export const REPO_FULL_NAME = "cloud-itonami/app-itonami-demining" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-demining-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.demininghma" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDemining" as const;
export const ONTOLOGY_DISPLAY_NAME = "Humanitarian Mine Action Ontology" as const;
export const ONTOLOGY_SUMMARY = "IMAS-conformant ontology for non-technical survey, technical survey, clearance, land release, EORE, and victim assistance operations in humanitarian mine action." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/demining-hma-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SurveyArea": "entityId",
  "ClearanceTeam": "entityId",
  "LandReleaseRecord": "entityId",
  "EoreCampaign": "entityId",
  "VictimAssistanceReferral": "entityId",
  "EquipmentInventory": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-survey-area": {
    "objectType": "SurveyArea",
    "primaryKey": "entityId"
  },
  "deploy-clearance-team": {
    "objectType": "ClearanceTeam",
    "primaryKey": "entityId"
  },
  "issue-land-release": {
    "objectType": "LandReleaseRecord",
    "primaryKey": "entityId"
  },
  "launch-eore-campaign": {
    "objectType": "EoreCampaign",
    "primaryKey": "entityId"
  },
  "register-victim-referral": {
    "objectType": "VictimAssistanceReferral",
    "primaryKey": "entityId"
  },
  "update-equipment-status": {
    "objectType": "EquipmentInventory",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
