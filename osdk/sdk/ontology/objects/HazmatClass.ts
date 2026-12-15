import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CargoManifest } from './CargoManifest.js';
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

export namespace HazmatClass {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hazmatCode'
    | 'hazmatLabel'
    | 'isApprovedGlobally'
    | 'manifestId'
    | 'riskLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly manifest: $SingleLinkAccessor<CargoManifest>;
  }

  export interface Props {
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
     *   display name: 'HazmatCode'
     */
    readonly hazmatCode: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'HazmatLabel'
     */
    readonly hazmatLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsApprovedGlobally'
     */
    readonly isApprovedGlobally: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManifestId'
     */
    readonly manifestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiskLevel'
     */
    readonly riskLevel: $PropType['integer'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<HazmatClass, HazmatClass.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HazmatClass.Props = keyof HazmatClass.Props,
  > = $Osdk.Instance<HazmatClass, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HazmatClass.Props = keyof HazmatClass.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HazmatClass extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HazmatClass';
  primaryKeyApiName: 'hazmatCode';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HazmatClass.ObjectSet;
    props: HazmatClass.Props;
    linksType: HazmatClass.Links;
    strictProps: HazmatClass.StrictProps;
    requiredProps: 'hazmatCode';
    apiName: 'HazmatClass';
    description: 'A reference entry for a hazardous-materials classification code used in manifest validation.';
    displayName: 'Hazmat Class';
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
      manifest: $ObjectMetadata.Link<CargoManifest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'hazmatCode';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'HazmatCode'
       */
      hazmatCode: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HazmatLabel'
       */
      hazmatLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsApprovedGlobally'
       */
      isApprovedGlobally: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManifestId'
       */
      manifestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiskLevel'
       */
      riskLevel: $PropertyDef<'integer', 'nullable', 'single'>;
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
    };
    rid: 'ri.HazmatClass';
    status: 'ACTIVE';
    titleProperty: 'hazmatCode';
    type: 'object';
    visibility: undefined;
  };
}

export const HazmatClass = {
  type: 'object',
  apiName: 'HazmatClass',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'hazmatCode',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HazmatClass',
  },
} satisfies HazmatClass & { internalDoNotUseMetadata: { rid: string } } as HazmatClass;
