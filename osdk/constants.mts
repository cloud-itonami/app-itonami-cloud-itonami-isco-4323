export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4323" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-432-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitytransportdesk" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4323" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Transport Desk" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 4323 Transport Clerks ontology governing cargo manifest intake, hazmat validation, vehicle dispatch, and audit-ledger commitment for community transport operations." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-transport-desk-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CargoManifest": "manifestId",
  "Vehicle": "vehicleId",
  "TransportRun": "runId",
  "AuditLedgerEntry": "entryId",
  "HazmatClass": "hazmatCode",
  "GovernorPolicy": "policyId"
} as const;
export const ACTION_BINDINGS = {
  "propose-manifest": {
    "objectType": "CargoManifest",
    "primaryKey": "manifestId"
  },
  "validate-hazmat-subset": {
    "objectType": "CargoManifest",
    "primaryKey": "manifestId"
  },
  "dispatch-transport-run": {
    "objectType": "TransportRun",
    "primaryKey": "runId"
  },
  "commit-run-decision": {
    "objectType": "TransportRun",
    "primaryKey": "runId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "hold-transport-run": {
    "objectType": "TransportRun",
    "primaryKey": "runId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
