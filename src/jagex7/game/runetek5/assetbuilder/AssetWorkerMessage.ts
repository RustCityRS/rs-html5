// 858 f.dsn, bootstrap.ob (module 197)
import type { SerializedAnimation } from '../../../graphics/runetek7/animation/Animation';
import type { SerializedTextureAtlases } from '../../../graphics/runetek7/materials/textures/TextureAtlasesInfo';
import type { BuiltTerrainLevel } from './jobs/buildterrain/BuildTerrainMain';
import type { BuiltSingleLocation } from './jobs/buildsinglelocation/BuildSingleLocationMain';
import type { BuiltWater } from './jobs/buildwater/BuildWaterMain';
import type { BuiltNPC } from './jobs/buildnpc/BuildNPCMain';
import type { Js5ConfigGroup } from '../config/Js5ConfigGroup';

export const AssetWorkerMessage = {
    LOG: 1,
    INITIALISE_WORKER: 2,
    WORKER_ACTIVITY: 3,
    CONFIG_LIST: 4,
    COMPLETE: 5,
    MATERIALS: 6,
    TEXTURE_ATLASES: 7,
    COLLECT_GARBAGE: 8,
    BILLBOARDS: 9,
    LOG_CONSTRUCTION_COUNTS: 10,
    ERROR: 11,
    member2321: 12,
    PARTICLES: 13,
    TEXTURE_ATLAS_SETTINGS: 14,
    member2324: 102,
    member2325: 103,
    BUILD_ANIMATION: 105,
    BUILD_TERRAIN: 106,
    BUILD_WATER: 107,
    BUILD_SINGLE_LOCATION: 108,
    BUILD_NPC_MODEL: 109
} as const;

export type TerrainConfigGroup = typeof Js5ConfigGroup.FLUTYPE.groupId | typeof Js5ConfigGroup.FLOTYPE.groupId;
export interface TerrainMaterial {
    myID: number;
    rgba: number;
    textureID: number;
    textureScale: number;
    hardShadows$0: boolean;
    member1671?: number;
    priority?: number;
    smoothEdges?: boolean;
}

export interface WorkerResources {
    requestConfigList(group: TerrainConfigGroup, configIds: number[], workerId: number, kind: number): void;
    requestMaterials(materials: number[], workerId: number, level?: number): void;
    member1645(): number;
}

export type AssetResult = SerializedAnimation | BuiltTerrainLevel[] | BuiltSingleLocation | BuiltWater[] | BuiltNPC;

export interface ConfigRequest {
    messageType: typeof AssetWorkerMessage.CONFIG_LIST;
    group: TerrainConfigGroup;
    configIds: number[];
    workerId: number;
    threadIndex: number;
    level: number;
}

export interface AtlasReply {
    messageType: typeof AssetWorkerMessage.TEXTURE_ATLASES;
    textureAtlasesInfo: SerializedTextureAtlases | null;
    level: number | null;
    workerId: number | null;
}

export type AssetWorkerReply =
    | ConfigRequest
    | { messageType: typeof AssetWorkerMessage.LOG; logMessage: string | null }
    | { messageType: typeof AssetWorkerMessage.ERROR; stack: string | null; workerId: number }
    | { messageType: typeof AssetWorkerMessage.WORKER_ACTIVITY; threadIndex: number; activity: number; member2385: number }
    | {
          messageType: typeof AssetWorkerMessage.TEXTURE_ATLASES;
          threadIndex: number;
          workerId: number;
          level?: number;
          materialIDList: number[];
      }
    | { messageType: typeof AssetWorkerMessage.COMPLETE; threadIndex: number; workerId: number; result: AssetResult };
