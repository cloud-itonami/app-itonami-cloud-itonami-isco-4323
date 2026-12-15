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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-4323 under ADR-2608130100 and ADR-0093.",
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

export const objCargoManifest = defineObject({
  apiName: "CargoManifest",
  displayName: "Cargo Manifest",
  pluralDisplayName: "Cargo Manifests",
  description: "A proposed or committed manifest of goods for a transport run, subject to weight-ceiling and hazmat-subset invariants.",
  primaryKeyPropertyApiName: "manifestId",
  titlePropertyApiName: "manifestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    manifestId: str(),
    totalWeightKg: dbl(),
    hazmatClasses: str(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVehicle = defineObject({
  apiName: "Vehicle",
  displayName: "Vehicle",
  pluralDisplayName: "Vehicles",
  description: "A registered transport vehicle with payload capacity and approved hazmat class set.",
  primaryKeyPropertyApiName: "vehicleId",
  titlePropertyApiName: "vehicleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    vehicleId: str(),
    maxPayloadKg: dbl(),
    approvedHazmatClasses: str(),
    isActive: bool(),
    lastInspectedAt: ts(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTransportRun = defineObject({
  apiName: "TransportRun",
  displayName: "Transport Run",
  pluralDisplayName: "Transport Runs",
  description: "A dispatched transport operation linking a manifest to a vehicle, governed by the advisor-governor pipeline.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    dispatchedAt: ts(),
    outcome: str(),
    governorDecision: str(),
    humanApprovalRequired: bool(),
    manifestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record in the append-only audit ledger capturing a governance decision or state transition.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorId: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHazmatClass = defineObject({
  apiName: "HazmatClass",
  displayName: "Hazmat Class",
  pluralDisplayName: "Hazmat Classes",
  description: "A reference entry for a hazardous-materials classification code used in manifest validation.",
  primaryKeyPropertyApiName: "hazmatCode",
  titlePropertyApiName: "hazmatCode",
  implementsInterfaces: interfaceMapping,
  properties: {
    hazmatCode: str(),
    hazmatLabel: str(),
    riskLevel: int(),
    isApprovedGlobally: bool(),
    manifestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A configuration record defining the rules the TransportClerksGovernor applies during the decide phase.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    maxWeightTolerancePercent: dbl(),
    requireHumanApproval: bool(),
    policyVersion: int(),
    effectiveFrom: ts(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkManifestAssignedToRun = defineLink({
  apiName: "manifestAssignedToRun",
  one: {
    object: objCargoManifest,
    metadata: {
      apiName: "transportRuns",
      displayName: "transportRuns",
      pluralDisplayName: "transportRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransportRun,
    metadata: {
      apiName: "manifest",
      displayName: "manifest",
      pluralDisplayName: "manifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkRunUsesVehicle = defineLink({
  apiName: "runUsesVehicle",
  one: {
    object: objTransportRun,
    metadata: {
      apiName: "vehicles",
      displayName: "vehicles",
      pluralDisplayName: "vehicles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicle,
    metadata: {
      apiName: "transportRun",
      displayName: "transportRun",
      pluralDisplayName: "transportRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkRunRecordedInLedger = defineLink({
  apiName: "runRecordedInLedger",
  one: {
    object: objTransportRun,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "transportRun",
      displayName: "transportRun",
      pluralDisplayName: "transportRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkManifestContainsHazmat = defineLink({
  apiName: "manifestContainsHazmat",
  one: {
    object: objCargoManifest,
    metadata: {
      apiName: "hazmatClassesViaManifestContainsHazmat",
      displayName: "hazmatClassesViaManifestContainsHazmat",
      pluralDisplayName: "hazmatClassesViaManifestContainsHazmat",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHazmatClass,
    metadata: {
      apiName: "manifest",
      displayName: "manifest",
      pluralDisplayName: "manifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkRunGovernedByPolicy = defineLink({
  apiName: "runGovernedByPolicy",
  one: {
    object: objTransportRun,
    metadata: {
      apiName: "policies",
      displayName: "policies",
      pluralDisplayName: "policies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "transportRun",
      displayName: "transportRun",
      pluralDisplayName: "transportRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const actionProposeManifest = defineCreateObjectAction({
  objectType: objCargoManifest,
  apiName: "propose-manifest",
  displayName: "Propose Manifest",
  description: "Creates a new cargo manifest in draft status and initiates the intake phase of the advisor-governor pipeline.",
  status: "active",
  parameterConfiguration: {
    manifestId: reqStr(),
    totalWeightKg: reqDbl(),
    hazmatClasses: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateHazmatSubset = defineCreateObjectAction({
  objectType: objCargoManifest,
  apiName: "validate-hazmat-subset",
  displayName: "Validate Hazmat Subset",
  description: "Checks that every hazmat class on the manifest is a member of the assigned vehicle's approved-hazmat-classes set; rejects unauthorized classes.",
  status: "active",
  parameterConfiguration: {
    manifestId: reqStr(),
    totalWeightKg: reqDbl(),
    hazmatClasses: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchTransportRun = defineCreateObjectAction({
  objectType: objTransportRun,
  apiName: "dispatch-transport-run",
  displayName: "Dispatch Transport Run",
  description: "Creates a transport run linking a validated manifest to a vehicle and triggers the advise-govern-decide pipeline.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    dispatchedAt: reqTs(),
    outcome: reqStr(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitRunDecision = defineCreateObjectAction({
  objectType: objTransportRun,
  apiName: "commit-run-decision",
  displayName: "Commit Run Decision",
  description: "Records the governor's commit decision on a transport run, subject to payload-ceiling and hazmat-subset invariants.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    dispatchedAt: reqTs(),
    outcome: reqStr(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable entry to the audit ledger capturing a governance action or state transition.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldTransportRun = defineCreateObjectAction({
  objectType: objTransportRun,
  apiName: "hold-transport-run",
  displayName: "Hold Transport Run",
  description: "Places a transport run on hold pending human-approval interrupt resolution.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    dispatchedAt: reqTs(),
    outcome: reqStr(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
