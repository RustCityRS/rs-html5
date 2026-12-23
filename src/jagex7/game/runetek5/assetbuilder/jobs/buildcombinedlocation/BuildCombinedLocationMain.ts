// 858 bootstrap.cbv (module 376)
import type { LocType } from '../../../config/loctype/LocType';
import type { LightSource } from '../../../scene/entities/LightSource';
import type { LocationContainer, LocationContainerInstance } from '../../../scene/entities/LocationContainer';
import type { AssetTransferBuffer } from '../../AssetTransferBuffer';
import type { RT7Core } from '../../../../../graphics/runetek7/RT7Core';
import { CoordFine } from '../../../../shared/movement/CoordFine';
import { PointLightConstants } from '../../../../../graphics/runetek7/lighting/PointLightConstants';
import { AssetJob2 } from '../../AssetJob2';
import { WorkerJobType2 } from '../../WorkerJobType2';
import { AssetWorkerMessage2 } from '../../AssetWorkerMessage2';
import { MapConstants } from '../../../../../constants/MapConstants';
import { BuildCombinedLocationWorker } from './BuildCombinedLocationWorker';
import { Packet } from '../../../../../bytepacking/Packet';
import { AABB } from '../../../../../math/primitives/AABB';
import { GraphNode } from '../../../../../graphics/runetek7/scenegraph/GraphNode';
import { ModelRT7 } from '../../../../../graphics/runetek7/model/ModelRT7';
import { CombinedLocation } from '../../../scene/entities/CombinedLocation';
import { Location } from '../../../scene/entities/Location';
import { LODLevel } from '../../../lod/LODLevel';

const coordFine = new CoordFine();
const pointLights = new Array<LightSource>(PointLightConstants.MAX_MODEL_POINTLIGHTS);

export interface BuiltLocation {
    config?: LocType;
    member2079?: number;
    level?: number;
    heightLevel?: number;
    roofRemovalLevel?: number;
    aabb?: AABB;
    translation?: Float32Array;
    active?: boolean;
    type?: number;
    tileX$0?: number;
    tileZ$0?: number;
    shape?: number;
    angle?: number;
    underwater?: boolean;
    raiseHeight?: number;
    member2566?: boolean;
}

export interface BuiltLocations {
    combinedLocations: CombinedLocation[];
    singleLocations: Location[];
}

export class BuildCombinedLocationMain extends AssetJob2<BuiltLocations> {
    readonly lod: number;
    readonly rt7Core: typeof RT7Core;
    readonly container: LocationContainer;
    readonly instances: LocationContainerInstance[];
    readonly squareX: number;
    readonly squareZ: number;
    readonly cacheResult: boolean;

    cachePacket: Packet | undefined;

    constructor(
        priority: number,
        lod: number,
        rt7Core: typeof RT7Core,
        container: LocationContainer,
        instances: LocationContainerInstance[],
        squareX: number,
        squareZ: number,
        cacheResult: boolean
    ) {
        super(WorkerJobType2.BUILD_COMBINED_LOCATION, AssetWorkerMessage2.BUILD_COMBINED_LOCATION, priority);
        this.lod = lod;
        this.rt7Core = rt7Core;
        this.container = container;
        this.instances = instances;
        this.squareX = squareX;
        this.squareZ = squareZ;
        this.cacheResult = cacheResult;
    }

    getCachePacket() {
        return this.cachePacket;
    }

    runFirst(_provider?: object, _configs?: object) {
        return true;
    }

    serializeForTransfer(packet: Packet | AssetTransferBuffer) {
        packet.p1(this.lod);
        let instanceCount = 0;
        const models: Record<number, ModelRT7> = {};
        let modelCount = 0;
        const pos = packet.getPos();
        packet.setPos(pos + 2);
        const world = this.container.getWorld();
        world.getHeightMap();
        const linkMap = world.getLinkMap();
        for (let index = 0; index < this.instances.length; index++) {
            const instance = this.instances[index];
            const location = instance.location;
            if (instance.locModel === undefined || instance.locModel.renderModel === undefined) {
                continue;
            }
            if (instance.locModel.renderModel.member2107()) {
                continue;
            }
            const width = location.config.getLocWidth(location.angle) * MapConstants.FINE_PER_TILE;
            const length = location.config.getLocLength(location.angle) * MapConstants.FINE_PER_TILE;
            const centreX = this.squareX * MapConstants.FINE_PER_SQUARE + location.x * MapConstants.FINE_PER_TILE + width / 2;
            const centreZ = this.squareZ * MapConstants.FINE_PER_SQUARE + location.z * MapConstants.FINE_PER_TILE + length / 2;
            const tileX = this.squareX * MapConstants.TILES_PER_SQUARE + location.x;
            const tileZ = this.squareZ * MapConstants.TILES_PER_SQUARE + location.z;
            let level = location.level;
            if (linkMap.isLinkBelow(tileX, tileZ)) {
                level++;
            }
            let raiseHeight = 0;
            if (location.config.raisesObjects(location.shape, !location.surface)) {
                const groundDecorHeight = location.config.getGroundDecorHeight(location.shape);
                raiseHeight = groundDecorHeight === 0 ? instance.locModel.renderModel.getAABB().getMaxPoint()[1] : groundDecorHeight;
            }
            packet.p4(location.type);
            packet.p1(location.level);
            packet.p1(level);
            packet.p1(location.x - this.container.getMinTileX());
            packet.p1(location.z - this.container.getMinTileZ());
            const offset = location.config.getOffset();
            packet.p2(
                (location.x - this.container.getMinTileX()) * MapConstants.FINE_PER_TILE + width / 2 + (offset === null ? 0 : offset[0])
            );
            packet.p2(instance.height);
            packet.p2(offset === null ? 0 : offset[1]);
            packet.p2(
                (location.z - this.container.getMinTileZ()) * MapConstants.FINE_PER_TILE + length / 2 + (offset === null ? 0 : offset[2])
            );
            packet.p2(tileX);
            packet.p2(tileZ);

            packet.p2(width);
            packet.p2(length);
            packet.p2(raiseHeight);
            packet.p1(location.shape);
            packet.p1(location.angle);
            packet.p1(location.surface ? 1 : 0);
            const roofRemovalLevel = location.config.getRoofRemovalLevel(linkMap, location.level, tileX, tileZ, location.angle);
            packet.p1(roofRemovalLevel === undefined ? -1 : roofRemovalLevel);
            packet.p1(location.config.getActive() || location.config.isFindable() ? 1 : 0);
            packet.p1(location.config.getAnim() ? 1 : 0);
            packet.p1(location.config.castsShadow(location.shape) ? 1 : 0);
            packet.p1(location.mirror ? 1 : 0);
            packet.p1(location.config.isHidden() ? 1 : 0);
            packet.p1(location.locationLod);
            packet.p1(location.config.getHillChangeMode());
            packet.p2(location.config.getHillChangeValue());
            packet.p1(instance.flatFootprint ? 1 : 0);
            if (instance.contourHeights !== undefined) {
                const contourHeights = instance.contourHeights;
                if (contourHeights.floorHeights !== undefined) {
                    packet.p1(1);
                    packet.p1(contourHeights.floorHeights.length);
                    packet.p1(contourHeights.floorHeights[0].length);
                    for (let x = 0; x < contourHeights.floorHeights.length; x++) {
                        for (let z = 0; z < contourHeights.floorHeights[0].length; z++) {
                            packet.p2(contourHeights.floorHeights[x][z]);
                        }
                    }
                } else {
                    packet.p1(0);
                }
                if (contourHeights.ceilingHeights !== undefined) {
                    packet.p1(1);
                    packet.p1(contourHeights.ceilingHeights.length);
                    packet.p1(contourHeights.ceilingHeights[0].length);
                    for (let x = 0; x < contourHeights.ceilingHeights.length; x++) {
                        for (let z = 0; z < contourHeights.ceilingHeights[0].length; z++) {
                            packet.p2(contourHeights.ceilingHeights[x][z]);
                        }
                    }
                } else {
                    packet.p1(0);
                }
            } else {
                packet.p2(0);
            }
            packet.p2(location.wallWidth);
            packet.p1(location.offsetDiagonal ? 1 : 0);
            coordFine.level = location.level;
            coordFine.position[0] = centreX;
            coordFine.position[1] = instance.height;
            coordFine.position[2] = centreZ;
            let lightCount = world.collectPointLights(coordFine, pointLights, false);
            if (lightCount === -1) {
                lightCount = 0;
            }
            packet.p1(lightCount);
            for (let lightIndex = 0; lightIndex < lightCount; lightIndex++) {
                packet.p2(pointLights[lightIndex].getLightId());
            }
            const modelKey = location.shape | ((location.mirror ? 1 : 0) << 8) | (location.type << 9);
            if (models[modelKey] === undefined) {
                models[modelKey] = instance.locModel.renderModel;
                modelCount++;
            }
            instanceCount++;
        }
        const endPos = packet.getPos();
        packet.setPos(pos);
        packet.p2(instanceCount);
        packet.setPos(endPos);
        packet.p2(modelCount);
        for (const key in models) {
            packet.p4(Number(key));
            models[key].serializeToPacket(packet);
        }
    }

    member4214(packet: Packet) {
        this.serializeForTransfer(packet);
        packet.setPos(0);
        return new BuildCombinedLocationWorker(packet);
    }

    private skipCachedSounds(packet: Packet | AssetTransferBuffer): void {
        // Older model caches store a 2-byte id and 29 bytes of spatial/filter data
        // per loop. Random sounds have an id list and two 3-byte delays instead.
        const loops = packet.g2();
        packet.setPos(packet.getPos() + loops * 31);
        const random = packet.g2();
        for (let index = 0; index < random; index++) {
            const ids = packet.g1();
            packet.setPos(packet.getPos() + ids * 2 + 6 + 29);
        }
    }

    member4215(packet: Packet | AssetTransferBuffer, resultSize?: number): BuiltLocations {
        let underwater: boolean;
        let lightCount: number;
        let lightIds: Uint32Array<ArrayBuffer>;
        let tileX: number;
        let tileZ: number;
        let model: ModelRT7;

        if (this.cacheResult) {
            this.cachePacket = new Packet(resultSize);
            packet.gArrayBuffer(this.cachePacket.getData(), 0, resultSize);
            packet = this.cachePacket;
            packet.setPos(0);
        }

        const world = this.container.getWorld();
        const heightMap = world.getHeightMap();
        const combinedLocations = new Array<CombinedLocation>(packet.g2());
        for (let index = 0; index < combinedLocations.length; index++) {
            const hasOpaque = packet.g1() === 1;
            const hasBlended = packet.g1() === 1;
            const castsShadow = packet.g1() === 1;
            underwater = packet.g1() === 1;
            lightCount = packet.g2();
            lightIds = new Uint32Array(lightCount);
            for (let lightIndex = 0; lightIndex < lightCount; lightIndex++) {
                lightIds[lightIndex] = packet.g2();
            }
            this.skipCachedSounds(packet);
            const sectionCount = packet.g2();
            const sections = new Array<BuiltLocation>(sectionCount);
            for (let sectionIndex = 0; sectionIndex < sectionCount; sectionIndex++) {
                const section: BuiltLocation = (sections[sectionIndex] = {});
                section.member2079 = packet.g4();
                section.level = packet.g1s();
                section.heightLevel = packet.g1();
                section.roofRemovalLevel = packet.g1s();
                if (section.roofRemovalLevel === -1) {
                    section.roofRemovalLevel = undefined;
                }
                const raiseHeight = packet.g2();
                tileX = packet.g2();
                tileZ = packet.g2();
                section.aabb = AABB.acquire({
                    serialisedPacket: packet
                });
                const translation = new Float32Array(3);
                translation[0] = packet.g2();
                translation[1] = packet.g2();
                translation[2] = packet.g2();
                section.translation = translation;
                const width = packet.g1();
                const length = packet.g1();
                section.active = packet.g1() === 1;
                if (section.active) {
                    section.type = packet.g4();
                    section.tileX$0 = tileX;
                    section.tileZ$0 = tileZ;
                    section.shape = packet.g1();
                    section.angle = packet.g1();
                    section.underwater = packet.g1() === 1;
                    section.raiseHeight = raiseHeight;
                }
                section.member2566 = packet.g1() === 1;
                if (raiseHeight !== 0) {
                    heightMap.member4133(section.heightLevel, tileX, tileZ, width, length, raiseHeight);
                }
            }
            member4416: for (let sectionIndex = 0; sectionIndex < sections.length; sectionIndex++) {
                const section = sections[sectionIndex];
                if (section.active) {
                    const typeId = section.type;
                    for (let instanceIndex = 0; instanceIndex < this.instances.length; instanceIndex++) {
                        if (this.instances[instanceIndex].location.config.getID() === typeId) {
                            section.config = this.instances[instanceIndex].location.config;
                            continue member4416;
                        }
                    }
                }
            }
            const graphNode = new GraphNode();
            this.container.getNode().addChild(graphNode);
            model = new ModelRT7(
                undefined,
                undefined,
                this.rt7Core,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                packet,
                !this.cacheResult
            );
            combinedLocations[index] = new CombinedLocation(
                this.rt7Core,
                graphNode,
                this.container,
                world,
                hasOpaque,
                hasBlended,
                castsShadow,
                underwater,
                model,
                world.resolveLights(lightIds),
                this.container.getWaterPatchAt(graphNode.getWorldTranslation()),
                sections
            );
            graphNode.setEntity(combinedLocations[index]);
        }
        const locations = new Array<Location>(packet.g2());
        for (let index = 0; index < locations.length; index++) {
            const level = packet.g1s();
            let roofRemovalLevel = packet.g1s();
            if (roofRemovalLevel === -1) {
                roofRemovalLevel = undefined;
            }
            const typeId = packet.g4();
            underwater = packet.g1() === 1;
            const shape = packet.g1();
            const angle = packet.g1();
            const mirror = packet.g1() === 1;
            const wallWidth = packet.g2();
            const offsetDiagonal = packet.g1() === 1;
            tileX = packet.g2();
            tileZ = packet.g2();
            const locationLod = packet.g1();
            lightCount = packet.g1();
            lightIds = new Uint32Array(lightCount);
            for (let lightIndex = 0; lightIndex < lightCount; lightIndex++) {
                lightIds[lightIndex] = packet.g2();
            }
            const node = new GraphNode();
            model = new ModelRT7(
                undefined,
                undefined,
                this.rt7Core,
                undefined,
                undefined,
                undefined,
                undefined,
                undefined,
                packet,
                !this.cacheResult
            );
            const location = (locations[index] = new Location(
                node,
                this.container,
                world,
                level,
                typeId,
                shape,
                angle,
                mirror,
                underwater,
                tileX,
                tileZ,
                tileX - this.squareX * MapConstants.TILES_PER_SQUARE - this.container.getMinTileX(),
                tileZ - this.squareZ * MapConstants.TILES_PER_SQUARE - this.container.getMinTileZ(),
                roofRemovalLevel,
                world.resolveLights(lightIds),
                wallWidth,
                offsetDiagonal,
                model
            ));
            location.setLOD(LODLevel.MAX);
            location.setLocationLOD(locationLod);
            node.setEntity(location);
        }
        return { combinedLocations, singleLocations: locations };
    }
}
