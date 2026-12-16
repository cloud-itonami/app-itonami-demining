<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-demining — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-demining-v1`
- **Display Name**: Humanitarian Mine Action Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `deminingHmaToRepositoryAnchor` -> `gov.RepositoryAnchor`, `deminingHmaToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SurveyArea` (PK: `entityId`) — A geographically bounded area designated for non-technical or technical survey under IMAS 08.10/08.20.
- `ClearanceTeam` (PK: `entityId`) — A deployed team of personnel authorized to conduct manual, dog, or mechanical clearance under IMAS 09.10.
- `LandReleaseRecord` (PK: `entityId`) — A formal decision record documenting the release of an area from suspected explosive hazard under IMAS 07.11.
- `EoreCampaign` (PK: `entityId`) — An Explosive Ordnance Risk Education campaign targeting communities in hazard-affected areas under IMAS 12.10.
- `VictimAssistanceReferral` (PK: `entityId`) — A referral record for an individual affected by explosive ordnance, routed to medical, psychosocial, or rehabilitation services.
- `EquipmentInventory` (PK: `entityId`) — An inventory record tracking demining equipment such as detectors, PPE, MDDs, and flails.
