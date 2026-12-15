import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeBargainingPosition {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    demandAmount: {
      displayName: 'DemandAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    finalizedAt: {
      displayName: 'FinalizedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPublic: {
      displayName: 'IsPublic';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    negotiationRound: {
      displayName: 'NegotiationRound';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    positionTitle: {
      displayName: 'PositionTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Locks and publishes a finalized bargaining position after internal consensus review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly demandAmount: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalizedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublic?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly negotiationRound?: ActionParam.PrimitiveType<'integer'> | null;

    readonly positionTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Locks and publishes a finalized bargaining position after internal consensus review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeBargainingPosition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeBargainingPosition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Locks and publishes a finalized bargaining position after internal consensus review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} demandAmount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} finalizedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublic]
 * @param {ActionParam.PrimitiveType<"integer">} [negotiationRound]
 * @param {ActionParam.PrimitiveType<"string">} positionTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeBargainingPosition extends ActionDefinition<finalizeBargainingPosition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeBargainingPosition';
    description: 'Locks and publishes a finalized bargaining position after internal consensus review.';
    displayName: 'Finalize Bargaining Position';
    modifiedEntities: {
      BargainingPosition: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeBargainingPosition.ParamsDefinition;
    rid: 'ri.action.finalize-bargaining-position';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-bargaining-position';

    signatures: finalizeBargainingPosition.Signatures;
  };
  apiName: 'finalizeBargainingPosition';
  type: 'action';
  unsanitizedApiName: 'finalize-bargaining-position';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeBargainingPosition: finalizeBargainingPosition = {
  apiName: 'finalizeBargainingPosition',
  type: 'action',
  unsanitizedApiName: 'finalize-bargaining-position',
  osdkMetadata: $osdkMetadata,
};
