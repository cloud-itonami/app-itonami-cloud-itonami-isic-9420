import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceFlag } from './ComplianceFlag.js';
import type { BargainingPosition } from './BargainingPosition.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace StrikeAuthorization {
  export type PropertyKeys =
    | 'authorizedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'legalClearance'
    | 'memberVoteCount'
    | 'proposedStartDate'
    | 'updatedAt'
    | 'validationDigest'
    | 'voteThresholdMet';

  export interface Links {
    readonly bargainingPositions: BargainingPosition.ObjectSet;
    readonly complianceFlag: $SingleLinkAccessor<ComplianceFlag>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuthorizedAt'
     */
    readonly authorizedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LegalClearance'
     */
    readonly legalClearance: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberVoteCount'
     */
    readonly memberVoteCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposedStartDate'
     */
    readonly proposedStartDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VoteThresholdMet'
     */
    readonly voteThresholdMet: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<StrikeAuthorization, StrikeAuthorization.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StrikeAuthorization.Props = keyof StrikeAuthorization.Props,
  > = $Osdk.Instance<StrikeAuthorization, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StrikeAuthorization.Props = keyof StrikeAuthorization.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StrikeAuthorization extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StrikeAuthorization';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StrikeAuthorization.ObjectSet;
    props: StrikeAuthorization.Props;
    linksType: StrikeAuthorization.Links;
    strictProps: StrikeAuthorization.StrictProps;
    requiredProps: 'entityId';
    apiName: 'StrikeAuthorization';
    description: 'Authorization record for a proposed strike action, including member vote results and legal clearance.';
    displayName: 'Strike Authorization';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      bargainingPositions: $ObjectMetadata.Link<BargainingPosition, true>;
      complianceFlag: $ObjectMetadata.Link<ComplianceFlag, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuthorizedAt'
       */
      authorizedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LegalClearance'
       */
      legalClearance: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberVoteCount'
       */
      memberVoteCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposedStartDate'
       */
      proposedStartDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VoteThresholdMet'
       */
      voteThresholdMet: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.StrikeAuthorization';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const StrikeAuthorization = {
  type: 'object',
  apiName: 'StrikeAuthorization',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StrikeAuthorization',
  },
} satisfies StrikeAuthorization & { internalDoNotUseMetadata: { rid: string } } as StrikeAuthorization;
