import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeManifest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    hazmatClasses: {
      displayName: 'HazmatClasses';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalWeightKg: {
      displayName: 'TotalWeightKg';
      multiplicity: false;
      nullable: false;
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
   * Creates a new cargo manifest in draft status and initiates the intake phase of the advisor-governor pipeline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazmatClasses: ActionParam.PrimitiveType<'string'>;

    readonly manifestId: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly totalWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new cargo manifest in draft status and initiates the intake phase of the advisor-governor pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new cargo manifest in draft status and initiates the intake phase of the advisor-governor pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hazmatClasses
 * @param {ActionParam.PrimitiveType<"string">} manifestId
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"double">} totalWeightKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeManifest extends ActionDefinition<proposeManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeManifest';
    description: 'Creates a new cargo manifest in draft status and initiates the intake phase of the advisor-governor pipeline.';
    displayName: 'Propose Manifest';
    modifiedEntities: {
      CargoManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeManifest.ParamsDefinition;
    rid: 'ri.action.propose-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-manifest';

    signatures: proposeManifest.Signatures;
  };
  apiName: 'proposeManifest';
  type: 'action';
  unsanitizedApiName: 'propose-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeManifest: proposeManifest = {
  apiName: 'proposeManifest',
  type: 'action',
  unsanitizedApiName: 'propose-manifest',
  osdkMetadata: $osdkMetadata,
};
