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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9420 under ADR-2608130100 and ADR-0093.",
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

export const objDisputeIntake = defineObject({
  apiName: "DisputeIntake",
  displayName: "Dispute Intake Record",
  pluralDisplayName: "Dispute Intake Records",
  description: "A filed dispute or grievance entry submitted by a union member for triage and routing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberId: str(),
    disputeCategory: str(),
    filedAt: ts(),
    severityScore: int(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGrievanceVerification = defineObject({
  apiName: "GrievanceVerification",
  displayName: "Grievance Verification",
  pluralDisplayName: "Grievance Verifications",
  description: "Verification record confirming the validity and evidence sufficiency of a filed grievance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    disputeId: str(),
    evidenceCount: int(),
    verificationResult: str(),
    verifiedAt: ts(),
    confidenceLevel: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFlag = defineObject({
  apiName: "ComplianceFlag",
  displayName: "Compliance Flag",
  pluralDisplayName: "Compliance Flags",
  description: "A screening flag indicating regulatory or contractual compliance status for a union activity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flagType: str(),
    regulatoryBody: str(),
    raisedAt: ts(),
    isResolved: bool(),
    riskScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStrikeAuthorization = defineObject({
  apiName: "StrikeAuthorization",
  displayName: "Strike Authorization",
  pluralDisplayName: "Strike Authorizations",
  description: "Authorization record for a proposed strike action, including member vote results and legal clearance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedStartDate: ts(),
    memberVoteCount: int(),
    voteThresholdMet: bool(),
    legalClearance: str(),
    authorizedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBargainingPosition = defineObject({
  apiName: "BargainingPosition",
  displayName: "Bargaining Position",
  pluralDisplayName: "Bargaining Positions",
  description: "A finalized bargaining position document representing the union's negotiating stance on a specific issue.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    positionTitle: str(),
    demandAmount: dbl(),
    finalizedAt: ts(),
    isPublic: bool(),
    negotiationRound: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUnionMember = defineObject({
  apiName: "UnionMember",
  displayName: "Union Member",
  pluralDisplayName: "Union Members",
  description: "A registered member of the trade union with identity, dues status, and participation records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberName: str(),
    duesPaidThrough: ts(),
    isActive: bool(),
    joinedAt: ts(),
    participationRate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDisputeHasVerification = defineLink({
  apiName: "disputeHasVerification",
  one: {
    object: objDisputeIntake,
    metadata: {
      apiName: "verifications",
      displayName: "verifications",
      pluralDisplayName: "verifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGrievanceVerification,
    metadata: {
      apiName: "dispute",
      displayName: "dispute",
      pluralDisplayName: "dispute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerificationTriggersCompliance = defineLink({
  apiName: "verificationTriggersCompliance",
  one: {
    object: objGrievanceVerification,
    metadata: {
      apiName: "complianceFlags",
      displayName: "complianceFlags",
      pluralDisplayName: "complianceFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFlag,
    metadata: {
      apiName: "verification",
      displayName: "verification",
      pluralDisplayName: "verification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceBlocksStrike = defineLink({
  apiName: "complianceBlocksStrike",
  one: {
    object: objComplianceFlag,
    metadata: {
      apiName: "blockedStrikes",
      displayName: "blockedStrikes",
      pluralDisplayName: "blockedStrikes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStrikeAuthorization,
    metadata: {
      apiName: "complianceFlag",
      displayName: "complianceFlag",
      pluralDisplayName: "complianceFlag",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStrikeInformsBargaining = defineLink({
  apiName: "strikeInformsBargaining",
  one: {
    object: objStrikeAuthorization,
    metadata: {
      apiName: "bargainingPositions",
      displayName: "bargainingPositions",
      pluralDisplayName: "bargainingPositions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBargainingPosition,
    metadata: {
      apiName: "strikeAuthorization",
      displayName: "strikeAuthorization",
      pluralDisplayName: "strikeAuthorization",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberFilesDispute = defineLink({
  apiName: "memberFilesDispute",
  one: {
    object: objUnionMember,
    metadata: {
      apiName: "disputes",
      displayName: "disputes",
      pluralDisplayName: "disputes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisputeIntake,
    metadata: {
      apiName: "member",
      displayName: "member",
      pluralDisplayName: "member",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionFileDisputeIntake = defineCreateObjectAction({
  objectType: objDisputeIntake,
  apiName: "file-dispute-intake",
  displayName: "File Dispute Intake",
  description: "Creates a new dispute intake record from a member-submitted grievance form.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberId: reqStr(),
    disputeCategory: reqStr(),
    filedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyGrievanceEvidence = defineCreateObjectAction({
  objectType: objGrievanceVerification,
  apiName: "verify-grievance-evidence",
  displayName: "Verify Grievance Evidence",
  description: "Initiates evidence collection and verification workflow for a filed grievance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    disputeId: reqStr(),
    evidenceCount: reqInt(),
    verificationResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseComplianceFlag = defineCreateObjectAction({
  objectType: objComplianceFlag,
  apiName: "raise-compliance-flag",
  displayName: "Raise Compliance Flag",
  description: "Flags a regulatory or contractual compliance concern arising from verified grievance findings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagType: reqStr(),
    regulatoryBody: reqStr(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorizeStrikeAction = defineCreateObjectAction({
  objectType: objStrikeAuthorization,
  apiName: "authorize-strike-action",
  displayName: "Authorize Strike Action",
  description: "Initiates the strike authorization process including member vote tally and legal clearance check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedStartDate: reqTs(),
    memberVoteCount: reqInt(),
    voteThresholdMet: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeBargainingPosition = defineCreateObjectAction({
  objectType: objBargainingPosition,
  apiName: "finalize-bargaining-position",
  displayName: "Finalize Bargaining Position",
  description: "Locks and publishes a finalized bargaining position after internal consensus review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    positionTitle: reqStr(),
    demandAmount: reqDbl(),
    finalizedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterUnionMember = defineCreateObjectAction({
  objectType: objUnionMember,
  apiName: "register-union-member",
  displayName: "Register Union Member",
  description: "Onboards a new union member with identity verification and dues enrollment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberName: reqStr(),
    duesPaidThrough: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
