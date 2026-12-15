export const REPO_FULL_NAME = "cloud-itonami/app-itonami-resource-provider" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-resource-provider-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.resourceprovidernetwork" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiResourceProvider" as const;
export const ONTOLOGY_DISPLAY_NAME = "Etzhayyim Resource Provider Network" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a decentralized marketplace where providers contribute GPU capacity, storage, data, and location signal in exchange for sealed rewards, enforcing the plaintext/sealed boundary between pub" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/resource-provider-network-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResourceListing": "listingId",
  "ProviderProfile": "providerDid",
  "ContributionEntry": "contributionId",
  "RewardLedgerEntry": "ledgerEntryId",
  "RewardBalance": "providerDid",
  "ContributionStat": "statId"
} as const;
export const ACTION_BINDINGS = {
  "register-provider-profile": {
    "objectType": "ProviderProfile",
    "primaryKey": "providerDid"
  },
  "publish-resource-listing": {
    "objectType": "ResourceListing",
    "primaryKey": "listingId"
  },
  "submit-contribution-entry": {
    "objectType": "ContributionEntry",
    "primaryKey": "contributionId"
  },
  "settle-reward-ledger-entry": {
    "objectType": "RewardLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "recompute-contribution-stat": {
    "objectType": "ContributionStat",
    "primaryKey": "statId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
