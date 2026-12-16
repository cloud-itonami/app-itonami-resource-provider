<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-resource-provider — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-resource-provider-v1`
- **Display Name**: Itonami Resource Provider Network
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `resourceProviderNetworkToRepositoryAnchor` -> `gov.RepositoryAnchor`, `resourceProviderNetworkToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ProviderProfile` (PK: `entityId`) — Sealed (E2E) record identifying a resource provider on the Itonami network. Contains PII and is readable only by the owner DID.
- `ResourceListing` (PK: `entityId`) — Plaintext public catalog entry describing a resource offering (GPU capacity, storage, data, or location signal) available on the marketplace.
- `ContributionEntry` (PK: `entityId`) — Sealed (E2E) record of a provider's actual resource contribution to the network. Contains contributed content and is readable only by the owner DID.
- `ContributionStat` (PK: `entityId`) — Plaintext aggregate statistics derived from sealed contribution entries. Contains no PII and is readable by the substrate.
- `RewardLedgerEntry` (PK: `entityId`) — Sealed (E2E) financial record tracking individual reward accruals and settlements for a provider. Contains monetary data readable only by the owner DID.
- `RewardBalance` (PK: `entityId`) — Sealed (E2E) aggregate balance record for a provider's accumulated rewards. Contains monetary data readable only by the owner DID.
