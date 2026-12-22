// 858 f.ede, g.fpq, bootstrap.fp (module 121)
const LODLevelEntries = {
    MAX: 0,
    HIGH: 1,
    MEDIUM: 2,
    LOW: 3,
    MIN: 4,
    WORLDMAP_HIGH: 5,
    WORLDMAP_MEDIUM: 6,
    WORLDMAP_MIN: 7,
    NONE: 8,
    TERRAIN_RESOLUTION: [64, 64, 32, 16, 8, 64, 32, 16, 0]
};
export const LODLevel = LODLevelEntries as typeof LODLevelEntries & { isWorldMapLOD: (lod?: any) => boolean };
LODLevel.isWorldMapLOD = function (lod) {
    if (lod === LODLevel.WORLDMAP_HIGH || lod === LODLevel.WORLDMAP_MEDIUM || lod === LODLevel.WORLDMAP_MIN) {
        return true;
    }
    return false;
};
