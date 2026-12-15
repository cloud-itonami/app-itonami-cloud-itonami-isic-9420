export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9420" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-942-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tradeunionoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9420" as const;
export const ONTOLOGY_DISPLAY_NAME = "Trade Union Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 9420 trade-union operations covering dispute intake, grievance verification, compliance screening, strike authorization, and bargaining-position finalization." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/trade-union-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DisputeIntake": "entityId",
  "GrievanceVerification": "entityId",
  "ComplianceFlag": "entityId",
  "StrikeAuthorization": "entityId",
  "BargainingPosition": "entityId",
  "UnionMember": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "file-dispute-intake": {
    "objectType": "DisputeIntake",
    "primaryKey": "entityId"
  },
  "verify-grievance-evidence": {
    "objectType": "GrievanceVerification",
    "primaryKey": "entityId"
  },
  "raise-compliance-flag": {
    "objectType": "ComplianceFlag",
    "primaryKey": "entityId"
  },
  "authorize-strike-action": {
    "objectType": "StrikeAuthorization",
    "primaryKey": "entityId"
  },
  "finalize-bargaining-position": {
    "objectType": "BargainingPosition",
    "primaryKey": "entityId"
  },
  "register-union-member": {
    "objectType": "UnionMember",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
