import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authorizeStrikeAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorizedAt: {
      displayName: 'AuthorizedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    legalClearance: {
      displayName: 'LegalClearance';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    memberVoteCount: {
      displayName: 'MemberVoteCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    proposedStartDate: {
      displayName: 'ProposedStartDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    voteThresholdMet: {
      displayName: 'VoteThresholdMet';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
  };

  /**
   * Initiates the strike authorization process including member vote tally and legal clearance check.
   */
  export interface Params {
    readonly authorizedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly legalClearance?: ActionParam.PrimitiveType<'string'> | null;

    readonly memberVoteCount: ActionParam.PrimitiveType<'integer'>;

    readonly proposedStartDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voteThresholdMet: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates the strike authorization process including member vote tally and legal clearance check.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authorizeStrikeAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authorizeStrikeAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates the strike authorization process including member vote tally and legal clearance check.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [authorizedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [legalClearance]
 * @param {ActionParam.PrimitiveType<"integer">} memberVoteCount
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedStartDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} voteThresholdMet
 */
export interface authorizeStrikeAction extends ActionDefinition<authorizeStrikeAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorizeStrikeAction';
    description: 'Initiates the strike authorization process including member vote tally and legal clearance check.';
    displayName: 'Authorize Strike Action';
    modifiedEntities: {
      StrikeAuthorization: {
        created: true;
        modified: false;
      };
    };
    parameters: authorizeStrikeAction.ParamsDefinition;
    rid: 'ri.action.authorize-strike-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authorize-strike-action';

    signatures: authorizeStrikeAction.Signatures;
  };
  apiName: 'authorizeStrikeAction';
  type: 'action';
  unsanitizedApiName: 'authorize-strike-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const authorizeStrikeAction: authorizeStrikeAction = {
  apiName: 'authorizeStrikeAction',
  type: 'action',
  unsanitizedApiName: 'authorize-strike-action',
  osdkMetadata: $osdkMetadata,
};
