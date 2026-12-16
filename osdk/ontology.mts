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

export const objProviderProfile = defineObject({
  apiName: "ProviderProfile",
  displayName: "Provider Profile",
  pluralDisplayName: "Provider Profiles",
  description: "Sealed (E2E) record identifying a resource provider on the Itonami network. Contains PII and is readable only by the owner DID.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerAlias: str(),
    registrationTimestamp: ts(),
    verificationStatus: str(),
    sealedDataDigest: str(),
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

export const objResourceListing = defineObject({
  apiName: "ResourceListing",
  displayName: "Resource Listing",
  pluralDisplayName: "Resource Listings",
  description: "Plaintext public catalog entry describing a resource offering (GPU capacity, storage, data, or location signal) available on the marketplace.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    resourceType: str(),
    capacityUnits: int(),
    unitPrice: dbl(),
    listingTimestamp: ts(),
    active: bool(),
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

export const objContributionEntry = defineObject({
  apiName: "ContributionEntry",
  displayName: "Contribution Entry",
  pluralDisplayName: "Contribution Entrys",
  description: "Sealed (E2E) record of a provider's actual resource contribution to the network. Contains contributed content and is readable only by the owner DID.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contributionDigest: str(),
    contributionTimestamp: ts(),
    unitsDelivered: int(),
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

export const objContributionStat = defineObject({
  apiName: "ContributionStat",
  displayName: "Contribution Stat",
  pluralDisplayName: "Contribution Stats",
  description: "Plaintext aggregate statistics derived from sealed contribution entries. Contains no PII and is readable by the substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    totalUnitsDelivered: int(),
    averageQualityScore: dbl(),
    lastUpdated: ts(),
    recomputeCount: int(),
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

export const objRewardLedgerEntry = defineObject({
  apiName: "RewardLedgerEntry",
  displayName: "Reward Ledger Entry",
  pluralDisplayName: "Reward Ledger Entrys",
  description: "Sealed (E2E) financial record tracking individual reward accruals and settlements for a provider. Contains monetary data readable only by the owner DID.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rewardAmount: dbl(),
    settlementTimestamp: ts(),
    settled: bool(),
    ledgerSequence: int(),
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

export const objRewardBalance = defineObject({
  apiName: "RewardBalance",
  displayName: "Reward Balance",
  pluralDisplayName: "Reward Balances",
  description: "Sealed (E2E) aggregate balance record for a provider's accumulated rewards. Contains monetary data readable only by the owner DID.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    availableBalance: dbl(),
    pendingBalance: dbl(),
    lastSettlementTimestamp: ts(),
    withdrawalEnabled: bool(),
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
  manyForeignKeyProperty: "entityId",
});

export const linkProviderSubmittedContribution = defineLink({
  apiName: "providerSubmittedContribution",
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
  manyForeignKeyProperty: "entityId",
});

export const linkContributionAggregatedIntoStat = defineLink({
  apiName: "contributionAggregatedIntoStat",
  one: {
    object: objContributionEntry,
    metadata: {
      apiName: "stats",
      displayName: "stats",
      pluralDisplayName: "stats",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContributionStat,
    metadata: {
      apiName: "contributions",
      displayName: "contributions",
      pluralDisplayName: "contributions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContributionEarnsLedgerEntry = defineLink({
  apiName: "contributionEarnsLedgerEntry",
  one: {
    object: objContributionEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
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
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerEntryUpdatesBalance = defineLink({
  apiName: "ledgerEntryUpdatesBalance",
  one: {
    object: objRewardLedgerEntry,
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
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "resourceProviderNetworkToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "resourceProviderNetworkGovernedRecords",
      displayName: "resourceProviderNetworkGovernedRecords",
      pluralDisplayName: "resourceProviderNetworkGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderProfile,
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
  apiName: "resourceProviderNetworkToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "resourceProviderNetworkDomainItems",
      displayName: "resourceProviderNetworkDomainItems",
      pluralDisplayName: "resourceProviderNetworkDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderProfile,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterProviderProfile = defineCreateObjectAction({
  objectType: objProviderProfile,
  apiName: "register-provider-profile",
  displayName: "Register Provider Profile",
  description: "Creates a new sealed provider profile with E2E encryption, binding the owner DID to the profile for read-cap enforcement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerAlias: reqStr(),
    registrationTimestamp: reqTs(),
    verificationStatus: reqStr(),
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
  description: "Publishes a plaintext resource listing to the public catalog, linking it to the provider's profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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
  description: "Records a sealed contribution entry with validation digest binding, linking the contribution to the provider profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contributionDigest: reqStr(),
    contributionTimestamp: reqTs(),
    unitsDelivered: reqInt(),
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
  displayName: "Recompute Contribution Stat",
  description: "Recalculates plaintext aggregate statistics from sealed contribution entries, updating totals and quality scores.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    totalUnitsDelivered: reqInt(),
    averageQualityScore: reqDbl(),
    lastUpdated: reqTs(),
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
  description: "Marks a pending reward ledger entry as settled and updates the provider's sealed reward balance accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rewardAmount: reqDbl(),
    settlementTimestamp: reqTs(),
    settled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
