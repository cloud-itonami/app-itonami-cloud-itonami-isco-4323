import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TransportRun } from './TransportRun.js';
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

export namespace Vehicle {
  export type PropertyKeys =
    | 'approvedHazmatClasses'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastInspectedAt'
    | 'maxPayloadKg'
    | 'runId'
    | 'updatedAt'
    | 'validationDigest'
    | 'vehicleId';

  export interface Links {
    readonly transportRun: $SingleLinkAccessor<TransportRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApprovedHazmatClasses'
     */
    readonly approvedHazmatClasses: $PropType['string'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspectedAt'
     */
    readonly lastInspectedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxPayloadKg'
     */
    readonly maxPayloadKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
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
     *   display name: 'VehicleId'
     */
    readonly vehicleId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Vehicle, Vehicle.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Vehicle.Props = keyof Vehicle.Props,
  > = $Osdk.Instance<Vehicle, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Vehicle.Props = keyof Vehicle.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Vehicle extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Vehicle';
  primaryKeyApiName: 'vehicleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Vehicle.ObjectSet;
    props: Vehicle.Props;
    linksType: Vehicle.Links;
    strictProps: Vehicle.StrictProps;
    requiredProps: 'vehicleId';
    apiName: 'Vehicle';
    description: 'A registered transport vehicle with payload capacity and approved hazmat class set.';
    displayName: 'Vehicle';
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
      transportRun: $ObjectMetadata.Link<TransportRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'vehicleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApprovedHazmatClasses'
       */
      approvedHazmatClasses: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspectedAt'
       */
      lastInspectedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxPayloadKg'
       */
      maxPayloadKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'VehicleId'
       */
      vehicleId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.Vehicle';
    status: 'ACTIVE';
    titleProperty: 'vehicleId';
    type: 'object';
    visibility: undefined;
  };
}

export const Vehicle = {
  type: 'object',
  apiName: 'Vehicle',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'vehicleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Vehicle',
  },
} satisfies Vehicle & { internalDoNotUseMetadata: { rid: string } } as Vehicle;
