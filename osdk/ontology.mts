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
  description: "Common governed interface for cloud-itonami/app-itonami-resource-provider under ADR-2608130100 and ADR-0093.",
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

export const objResourceListing = defineObject({
  apiName: "ResourceListing",
  displayName: "Resource Listing",
  pluralDisplayName: "Resource Listings",
  description: "A public, plaintext catalog entry describing a resource offering on the marketplace.",
  primaryKeyPropertyApiName: "listingId",
  titlePropertyApiName: "listingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    listingId: str(),
    resourceType: str(),
    capacityUnits: int(),
    unitPrice: dbl(),
    availabilityWindow: ts(),
    isPlaintext: bool(),
    providerDid: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProviderProfile = defineObject({
  apiName: "ProviderProfile",
  displayName: "Provider Profile",
  pluralDisplayName: "Provider Profiles",
  description: "Sealed (E2E encrypted) profile containing provider PII, identity, and contribution preferences.",
  primaryKeyPropertyApiName: "providerDid",
  titlePropertyApiName: "providerDid",
  implementsInterfaces: interfaceMapping,
  properties: {
    providerDid: str(),
    encryptedDisplayName: str(),
    encryptedContactInfo: str(),
    registrationTimestamp: ts(),
    trustTier: str(),
    isSealed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContributionEntry = defineObject({
  apiName: "ContributionEntry",
  displayName: "Contribution Entry",
  pluralDisplayName: "Contribution Entrys",
  description: "Sealed record of a single resource contribution made by a provider, including payload references.",
  primaryKeyPropertyApiName: "contributionId",
  titlePropertyApiName: "contributionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contributionId: str(),
    encryptedPayloadRef: str(),
    contributionTimestamp: ts(),
    capacityDelivered: int(),
    verificationStatus: str(),
    providerDid: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRewardLedgerEntry = defineObject({
  apiName: "RewardLedgerEntry",
  displayName: "Reward Ledger Entry",
  pluralDisplayName: "Reward Ledger Entrys",
  description: "Sealed immutable record of a reward transaction issued to a provider.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    encryptedAmount: str(),
    encryptedCurrency: str(),
    settlementTimestamp: ts(),
    isFinalized: bool(),
    contributionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRewardBalance = defineObject({
  apiName: "RewardBalance",
  displayName: "Reward Balance",
  pluralDisplayName: "Reward Balances",
  description: "Sealed aggregate balance for a provider, computed from all finalized ledger entries.",
  primaryKeyPropertyApiName: "providerDid",
  titlePropertyApiName: "providerDid",
  implementsInterfaces: interfaceMapping,
  properties: {
    providerDid: str(),
    encryptedTotalBalance: str(),
    lastUpdatedTimestamp: ts(),
    hasPendingRewards: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContributionStat = defineObject({
  apiName: "ContributionStat",
  displayName: "Contribution Statistic",
  pluralDisplayName: "Contribution Statistics",
  description: "Plaintext aggregate statistic derived from contributions, used for public catalog analytics.",
  primaryKeyPropertyApiName: "statId",
  titlePropertyApiName: "statId",
  implementsInterfaces: interfaceMapping,
  properties: {
    statId: str(),
    resourceType: str(),
    totalCapacityContributed: int(),
    contributionCount: int(),
    aggregationTimestamp: ts(),
    listingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProviderOffersListing = defineLink({
  apiName: "providerOffersListing",
  one: {
    object: objProviderProfile,
    metadata: {
      apiName: "listings",
      displayName: "listings",
      pluralDisplayName: "listings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResourceListing,
    metadata: {
      apiName: "provider",
      displayName: "provider",
      pluralDisplayName: "provider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "providerDid",
});

export const linkProviderMakesContribution = defineLink({
  apiName: "providerMakesContribution",
  one: {
    object: objProviderProfile,
    metadata: {
      apiName: "contributions",
      displayName: "contributions",
      pluralDisplayName: "contributions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContributionEntry,
    metadata: {
      apiName: "provider",
      displayName: "provider",
      pluralDisplayName: "provider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "providerDid",
});

export const linkContributionEarnsReward = defineLink({
  apiName: "contributionEarnsReward",
  one: {
    object: objContributionEntry,
    metadata: {
      apiName: "rewardEntries",
      displayName: "rewardEntries",
      pluralDisplayName: "rewardEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRewardLedgerEntry,
    metadata: {
      apiName: "contribution",
      displayName: "contribution",
      pluralDisplayName: "contribution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contributionId",
});

export const linkProviderHoldsBalance = defineLink({
  apiName: "providerHoldsBalance",
  one: {
    object: objProviderProfile,
    metadata: {
      apiName: "balances",
      displayName: "balances",
      pluralDisplayName: "balances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRewardBalance,
    metadata: {
      apiName: "provider",
      displayName: "provider",
      pluralDisplayName: "provider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "providerDid",
});

export const linkListingAggregatesStats = defineLink({
  apiName: "listingAggregatesStats",
  one: {
    object: objResourceListing,
    metadata: {
      apiName: "statistics",
      displayName: "statistics",
      pluralDisplayName: "statistics",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContributionStat,
    metadata: {
      apiName: "listing",
      displayName: "listing",
      pluralDisplayName: "listing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "listingId",
});

export const actionRegisterProviderProfile = defineCreateObjectAction({
  objectType: objProviderProfile,
  apiName: "register-provider-profile",
  displayName: "Register Provider Profile",
  description: "Create a new sealed provider profile with encrypted PII fields via sdk.encryptedWrite.",
  status: "active",
  parameterConfiguration: {
    providerDid: reqStr(),
    encryptedDisplayName: reqStr(),
    encryptedContactInfo: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishResourceListing = defineCreateObjectAction({
  objectType: objResourceListing,
  apiName: "publish-resource-listing",
  displayName: "Publish Resource Listing",
  description: "Create a new plaintext resource listing entry in the public catalog via sdk.write.",
  status: "active",
  parameterConfiguration: {
    listingId: reqStr(),
    resourceType: reqStr(),
    capacityUnits: reqInt(),
    unitPrice: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitContributionEntry = defineCreateObjectAction({
  objectType: objContributionEntry,
  apiName: "submit-contribution-entry",
  displayName: "Submit Contribution Entry",
  description: "Record a sealed contribution with encrypted payload reference via sdk.encryptedWrite.",
  status: "active",
  parameterConfiguration: {
    contributionId: reqStr(),
    encryptedPayloadRef: reqStr(),
    contributionTimestamp: reqTs(),
    capacityDelivered: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleRewardLedgerEntry = defineCreateObjectAction({
  objectType: objRewardLedgerEntry,
  apiName: "settle-reward-ledger-entry",
  displayName: "Settle Reward Ledger Entry",
  description: "Finalize a reward ledger entry, marking it as irreversible and updating the provider balance.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    encryptedAmount: reqStr(),
    encryptedCurrency: reqStr(),
    settlementTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecomputeContributionStat = defineCreateObjectAction({
  objectType: objContributionStat,
  apiName: "recompute-contribution-stat",
  displayName: "Recompute Contribution Statistic",
  description: "Recalculate the plaintext aggregate statistic from verified contributions.",
  status: "active",
  parameterConfiguration: {
    statId: reqStr(),
    resourceType: reqStr(),
    totalCapacityContributed: reqInt(),
    contributionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
