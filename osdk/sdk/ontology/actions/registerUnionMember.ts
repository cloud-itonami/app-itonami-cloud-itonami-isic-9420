import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerUnionMember {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    duesPaidThrough: {
      displayName: 'DuesPaidThrough';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    joinedAt: {
      displayName: 'JoinedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memberName: {
      displayName: 'MemberName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    participationRate: {
      displayName: 'ParticipationRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
  };

  /**
   * Onboards a new union member with identity verification and dues enrollment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly duesPaidThrough: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly joinedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memberName: ActionParam.PrimitiveType<'string'>;

    readonly participationRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Onboards a new union member with identity verification and dues enrollment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerUnionMember.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerUnionMember.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Onboards a new union member with identity verification and dues enrollment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} duesPaidThrough
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [joinedAt]
 * @param {ActionParam.PrimitiveType<"string">} memberName
 * @param {ActionParam.PrimitiveType<"double">} [participationRate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerUnionMember extends ActionDefinition<registerUnionMember.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerUnionMember';
    description: 'Onboards a new union member with identity verification and dues enrollment.';
    displayName: 'Register Union Member';
    modifiedEntities: {
      UnionMember: {
        created: true;
        modified: false;
      };
    };
    parameters: registerUnionMember.ParamsDefinition;
    rid: 'ri.action.register-union-member';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-union-member';

    signatures: registerUnionMember.Signatures;
  };
  apiName: 'registerUnionMember';
  type: 'action';
  unsanitizedApiName: 'register-union-member';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerUnionMember: registerUnionMember = {
  apiName: 'registerUnionMember',
  type: 'action',
  unsanitizedApiName: 'register-union-member',
  osdkMetadata: $osdkMetadata,
};
