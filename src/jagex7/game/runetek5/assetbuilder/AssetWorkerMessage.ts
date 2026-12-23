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
    member2313: 2,
    member2314: 3,
    member2315: 4,
    COMPLETE: 5,
    member2316: 6,
    member2317: 7,
    member2318: 8,
    member2319: 9,
    member2320: 10,
    ERROR: 11,
    member2321: 12,
    member2322: 13,
    member2323: 14,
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
    member1654(materials: number[], workerId: number, level?: number): void;
    member1645(): number;
}

export type AssetResult = SerializedAnimation | BuiltTerrainLevel[] | BuiltSingleLocation | BuiltWater[] | BuiltNPC;

export interface ConfigRequest {
    messageType: typeof AssetWorkerMessage.member2315;
    group: TerrainConfigGroup;
    configIds: number[];
    workerId: number;
    member2378: number;
    member2383: number;
}

export interface AtlasReply {
    messageType: typeof AssetWorkerMessage.member2317;
    textureAtlasesInfo: SerializedTextureAtlases | null;
    member2383: number | null;
    workerId: number | null;
}

export type AssetWorkerReply =
    | ConfigRequest
    | { messageType: typeof AssetWorkerMessage.LOG; logMessage: string | null }
    | { messageType: typeof AssetWorkerMessage.ERROR; stack: string | null; workerId: number }
    | { messageType: typeof AssetWorkerMessage.member2314; member2378: number; activity: number; member2385: number }
    | {
          messageType: typeof AssetWorkerMessage.member2317;
          member2378: number;
          workerId: number;
          member2383?: number;
          materialIDList: number[];
      }
    | { messageType: typeof AssetWorkerMessage.COMPLETE; member2378: number; workerId: number; result: AssetResult };
