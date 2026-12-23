// 858 bootstrap.bko (module 392)
import type { CompositeMap, SquareLoaderOptions } from '../entities/MapSquare';
import type { Js5ResourceProvider } from '../../../../js5/Js5ResourceProvider';
import type { ConfigProvider } from '../../../../client/config/ConfigProvider';
import { MapConstants } from '../../../../constants/MapConstants';
import { RegionRotate } from '../regions/RegionRotate';
import { WaterPatch, type WaterGeometry } from '../../../../graphics/runetek7/water/WaterPatch';
import { Js5ConfigGroup } from '../../config/Js5ConfigGroup';
import { Js5Archive } from '../../config/Js5Archive';
import { MapFileType } from '../../map/MapFileType';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { mat3 } from '../../../../glMatrix/mat3';
import { quat4 } from '../../../../glMatrix/quat4';
import { vec3 } from '../../../../glMatrix/vec3';

interface PendingWaterPatch extends WaterGeometry {
    typeId: number;
}

export class WaterLoader {
    private readonly axis = new Float32Array(3);
    private readonly flow = new Float32Array(3);
    private readonly orientation = new Float32Array(4);
    private readonly squareX: number;
    private readonly squareZ: number;
    private readonly composite: CompositeMap | undefined;
    private readonly squarePatches: (PendingWaterPatch[] | undefined)[] = [];

    private waterPatches: WaterPatch[] | null = null;

    constructor({ squareX, squareZ, member1644: composite }: SquareLoaderOptions) {
        this.squareX = squareX;
        this.squareZ = squareZ;
        this.composite = composite;
    }

    getWaterPatches(): WaterPatch[] | null {
        return this.waterPatches;
    }

    isLoaded(): boolean {
        return this.waterPatches !== null;
    }

    load(resources: typeof Js5ResourceProvider, configs: typeof ConfigProvider): boolean {
        const pending =
            this.composite === undefined
                ? this.loadSquare(resources, this.squareX, this.squareZ)
                : this.loadComposite(resources, this.composite);
        if (pending === null) {
            return false;
        }

        // Request every material on this pass, but publish only a complete set of patches.
        const patches: WaterPatch[] = [];
        for (const patch of pending) {
            const type = configs.getConfigType(Js5ConfigGroup.WATERTYPE.groupId, patch.typeId);
            if (type !== null) {
                patches.push(new WaterPatch(patch, type));
            }
        }
        if (patches.length !== pending.length) {
            return false;
        }
        this.waterPatches = patches;
        return true;
    }

    destroy(): void {
        this.waterPatches = null;
        this.squarePatches.length = 0;
    }

    private loadComposite(resources: typeof Js5ResourceProvider, composite: CompositeMap): PendingWaterPatch[] | null {
        let ready = true;
        for (const [index, square] of composite.squareList.entries()) {
            if (this.squarePatches[index] !== undefined) {
                continue;
            }
            const patches = this.loadSquare(resources, square.squareX, square.squareZ);
            if (patches === null) {
                ready = false;
            } else {
                this.squarePatches[index] = patches;
            }
        }
        if (!ready) {
            return null;
        }

        const patches: PendingWaterPatch[] = [];
        const { LEVELS, ZONES_PER_SQUARE, TILES_PER_ZONE, FINE_PER_TILE } = MapConstants;
        for (let level = 0; level < LEVELS; level++) {
            for (let x = 0; x < ZONES_PER_SQUARE; x++) {
                for (let z = 0; z < ZONES_PER_SQUARE; z++) {
                    const zone = composite.clientCompositeZones[level][x][z];
                    if (zone?.squareIndex === undefined) {
                        continue;
                    }
                    const sourceX = (zone.zoneX % ZONES_PER_SQUARE) * TILES_PER_ZONE;
                    const sourceZ = (zone.zoneZ % ZONES_PER_SQUARE) * TILES_PER_ZONE;
                    for (const patch of this.squarePatches[zone.squareIndex] ?? []) {
                        const localX = Math.floor(patch.origin[0] / FINE_PER_TILE) - sourceX;
                        const localZ = Math.floor(patch.origin[2] / FINE_PER_TILE) - sourceZ;
                        if (localX < 0 || localX >= TILES_PER_ZONE || localZ < 0 || localZ >= TILES_PER_ZONE) {
                            continue;
                        }
                        const tileX = x * TILES_PER_ZONE + RegionRotate.regionRotateLocationX(localX, localZ, zone.zoneAngle, 1, 1, 0);
                        const tileZ = z * TILES_PER_ZONE + RegionRotate.regionRotateLocationZ(localX, localZ, zone.zoneAngle, 1, 1, 0);
                        patches.push({ ...patch, origin: this.tileCentre(tileX, patch.origin[1], tileZ) });
                    }
                }
            }
        }
        return patches;
    }

    private loadSquare(resources: typeof Js5ResourceProvider, squareX: number, squareZ: number): PendingWaterPatch[] | null {
        const group = squareX | (squareZ << 7);
        const ready = resources.fileReady(Js5Archive.JS5_MAPS, group, MapFileType.WATER_PATCHES);
        if (ready === undefined) {
            return [];
        }
        if (!ready) {
            return null;
        }

        const packet = resources.getFile(Js5Archive.JS5_MAPS, group, MapFileType.WATER_PATCHES, Js5FetchPriority.COPY);
        const count = packet.g1();
        const patches = new Array<PendingWaterPatch>(count);
        for (let i = 0; i < count; i++) {
            const tileX = packet.g1s();
            const tileZ = packet.g1s();
            const width = packet.g1s() * MapConstants.FINE_PER_TILE;
            const length = packet.g1s() * MapConstants.FINE_PER_TILE;
            const height = packet.g2s();
            const rotation = new Float32Array(4);
            packet.gFloatArray(this.axis);
            quat4.fromAngleAxis(this.axis, packet.gFloat() * 2 * Math.PI, rotation);
            quat4.normalize(rotation);

            const depth = packet.g2();
            const flowX = packet.g1s() / 50;
            const flowZ = packet.g1s() / 50;
            const typeId = packet.g2();
            patches[i] = {
                typeId,
                origin: this.tileCentre(tileX, height, tileZ),
                width,
                length,
                rotation,
                depth,
                flowX,
                flowZ,
                flowRotation: this.flowRotation(flowX, flowZ)
            };
        }
        return patches;
    }

    private tileCentre(x: number, height: number, z: number): Float32Array {
        return Float32Array.of((x + 0.5) * MapConstants.FINE_PER_TILE, height, (z + 0.5) * MapConstants.FINE_PER_TILE);
    }

    private flowRotation(x: number, z: number): Float32Array {
        const rotation = mat3.create();
        vec3.set([0, 0, 1], this.axis);
        vec3.set([x, 0, z], this.flow);
        vec3.normalize(this.flow);
        const angle = -Math.acos(vec3.dot(this.axis, this.flow));
        vec3.cross(this.axis, this.flow);
        vec3.normalize(this.axis);
        quat4.fromAngleAxis(this.axis, angle, this.orientation);
        quat4.member334(this.orientation, rotation);
        return rotation;
    }
}
