export const REPO_FULL_NAME = "cloud-itonami/app-itonami-resource-provider" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-resource-provider-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.resourceprovidernetwork" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiResourceProvider" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Resource Provider Network" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a marketplace where providers contribute GPU capacity, storage, data, and location signal in exchange for rewards, enforcing a sealed-data boundary between plaintext catalog entries and e" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "resourceProviderNetworkToRepositoryAnchor",
    "fromObject": "ProviderProfile",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "resourceProviderNetworkToCanonicalParent",
    "fromObject": "ProviderProfile",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/resource-provider-network-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProviderProfile": "entityId",
  "ResourceListing": "entityId",
  "ContributionEntry": "entityId",
  "ContributionStat": "entityId",
  "RewardLedgerEntry": "entityId",
  "RewardBalance": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-provider-profile": {
    "objectType": "ProviderProfile",
    "primaryKey": "entityId"
  },
  "publish-resource-listing": {
    "objectType": "ResourceListing",
    "primaryKey": "entityId"
  },
  "submit-contribution-entry": {
    "objectType": "ContributionEntry",
    "primaryKey": "entityId"
  },
  "recompute-contribution-stat": {
    "objectType": "ContributionStat",
    "primaryKey": "entityId"
  },
  "settle-reward-ledger-entry": {
    "objectType": "RewardLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
