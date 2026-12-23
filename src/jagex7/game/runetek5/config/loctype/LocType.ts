// 858 bootstrap.lt (module 775)
import type { Packet } from '../../../../bytepacking/Packet';
import { MapConstants } from '../../../../constants/MapConstants';
import { vec3 } from '../../../../glMatrix/vec3';
import { HillChange } from '../../../../graphics/runetek7/model/HillChange';
import { AABB } from '../../../../math/primitives/AABB';
import type { AssetBuilder2 } from '../../assetbuilder/AssetBuilder2';
import { AssetJobResult } from '../../assetbuilder/AssetJobResult';
import { BuildModelMain, type BuiltModel } from '../../assetbuilder/jobs/buildmodel/BuildModelMain';
import type { HeightMap } from '../../scene/HeightMap';
import type { LinkMap } from '../../scene/LinkMap';
import { getConfigParam, readIndices, readParams, type ConfigParams } from '../ConfigDecode';
import { VarDomainType } from '../vartype/constants/VarDomainType';
import { LocFindability } from './LocFindability';
import { LocIndoorsOverride } from './LocIndoorsOverride';
import { LocShape } from './LocShape';
import type { LocTypeCustomisation } from './LocTypeCustomisation';
import type { LocTypeList } from './LocTypeList';

const OP_COUNT = 6;
const ANIMATION_WEIGHT_TOTAL = 65535;

export type LocModel = BuiltModel;

export interface ContourHeights {
    floorHeights?: Int32Array[];
    ceilingHeights?: Int32Array[];
}

export class LocType {
    name = 'null';
    members = false;
    hidden = false;
    opCursors: Int32Array | null = null;
    quests: Int32Array | null = null;
    params: ConfigParams | null = null;

    modelShapes: Int32Array | null = null;
    models: Int32Array[] | null = null;
    resize: Int32Array | null = null;
    offset: Int32Array | null = null;
    postOffset: Float32Array | null = null;
    mirror = false;
    recolourSource: Uint32Array | null = null;
    recolourDest: Uint32Array | null = null;
    recolourPalette: Int32Array | null = null;
    recolourIndexMap: Int32Array | null = null;
    retextureSource: Int32Array | null = null;
    retextureDest: Int32Array | null = null;
    retextureIndexMap: Int32Array | null = null;
    tintHue?: number;
    tintSaturation?: number;
    tintLuminance?: number;
    tintWeight = 0;
    antimacro = false;
    hillChangeMode = HillChange.member1852;
    hillChangeValue = -1;
    ambient = 64;
    contrast = 0;
    isTexture = false;
    hardShadow = true;
    shadowed = true;
    minimumLODLevelOverride = -1;
    indoorsOverride = LocIndoorsOverride.NONE;
    clickbox: AABB | null = null;

    randomAnimationIds: Int32Array | null = null;
    animationWeights: Int32Array | null = null;
    randomAnimFrame = true;
    highDetailAnimation = false;

    width = 1;
    length = 1;
    blockwalk = 2;
    blockrange = true;
    active = -1;
    wallWidth = 64;
    blockedSides?: number;
    breakRoutefinding = false;
    raiseObject = -1;
    groundDecorHeight = 0;
    findable = false;
    findability = LocFindability.DEFAULT;
    mapElement = -1;
    mapScene = -1;
    msiRotate = false;
    msiAngle = 0;
    flipMapScene = false;
    multi: Int32Array | null = null;
    multiVarp = -1;
    multiVarbit = -1;

    ambientSound = -1;
    ambientDistance = 0;
    soundDropoffRange = 0;
    ambientVolume = 255;
    soundFlag179 = false;
    soundMinRate = 256;
    soundMaxRate = 256;
    ambientSoundShape = 0;
    // 858 stores the high-pass filter switches as raw bytes when supplied.
    ambientFilterEnabled: number | false = false;
    ambientFilterFarFrequency = 3000;
    ambientFilterNearFrequency = 0;
    ambientFilterQ = 1;
    minDelay = 0;
    maxDelay = 0;
    randomSounds: Int32Array | undefined;
    randomSoundShape = 0;
    randomFilterEnabled: number | false = false;
    randomFilterFarFrequency = 3000;
    randomFilterNearFrequency = 0;
    randomFilterQ = 1;

    readonly id: number;
    readonly locTypeList: LocTypeList;
    readonly ops: Array<string | null>;

    constructor(id: number, list: LocTypeList, ops: Array<string | null>) {
        this.id = id;
        this.locTypeList = list;
        this.ops = ops;
    }

    getID() {
        return this.id;
    }

    getOps() {
        return !this.locTypeList.getAllowMembers() && this.members ? null : this.ops;
    }

    getName() {
        return this.name;
    }

    isHidden() {
        return this.hidden;
    }

    getCursor(index: number) {
        return this.opCursors === null ? -1 : this.opCursors[index];
    }

    getQuests() {
        return this.quests;
    }

    getModelShapes() {
        return this.modelShapes;
    }

    getModels() {
        return this.models;
    }

    getResize() {
        return this.resize;
    }

    getOffset() {
        return this.offset;
    }

    getMirror() {
        return this.mirror;
    }

    getRecolS() {
        return this.recolourSource;
    }

    getRecolD() {
        return this.recolourDest;
    }

    getRetexS() {
        return this.retextureSource;
    }

    getRetexD() {
        return this.retextureDest;
    }

    getHillChangeMode() {
        return this.hillChangeMode;
    }

    getHillChangeValue() {
        return this.hillChangeValue;
    }

    getAmbient() {
        return this.ambient;
    }

    getMinimumLODLevelOverride() {
        return this.minimumLODLevelOverride;
    }

    getIndoorsOverride() {
        return this.indoorsOverride;
    }

    castsShadow(shape: number): boolean {
        return this.shadowed && (shape !== LocShape.GROUNDDECOR || this.hardShadow);
    }

    getClickbox() {
        return this.clickbox;
    }

    getAnim() {
        return this.randomAnimationIds;
    }

    requiresHighDetailAnimation() {
        return this.highDetailAnimation;
    }

    getLocWidth(angle?: number) {
        return angle === 0 || angle === 2 ? this.width : this.length;
    }

    getLocLength(angle?: number) {
        return angle === 0 || angle === 2 ? this.length : this.width;
    }

    getActive() {
        return this.active === 1;
    }

    getWallWidth() {
        return this.wallWidth;
    }

    getGroundDecorHeight(shape: number) {
        return shape === LocShape.GROUNDDECOR ? this.groundDecorHeight : 0;
    }

    raisesObjects(shape: number, underwater: boolean): boolean {
        if (underwater) {
            return false;
        }
        return (
            (LocShape.isCentrepiece(shape) && this.raiseObject === 1) || (shape === LocShape.GROUNDDECOR && this.groundDecorHeight !== 0)
        );
    }

    isFindable() {
        return this.findable;
    }

    getFindability() {
        return this.findability;
    }

    getMapElement() {
        return this.mapElement;
    }

    getMSI() {
        return this.mapScene;
    }

    getMSIRotate() {
        return this.msiRotate;
    }

    getMSIAngle() {
        return this.msiAngle;
    }

    getMSIMirror() {
        return this.flipMapScene;
    }

    getBackgroundSound() {
        return this.ambientSound;
    }

    getBackgroundSoundRange() {
        return this.ambientDistance;
    }

    getBackgroundSoundSize() {
        return this.soundDropoffRange;
    }

    getBackgroundSoundVolume() {
        return this.ambientVolume;
    }

    getBackgroundSoundFlag() {
        return true;
    }

    getSoundFlag179() {
        return this.soundFlag179;
    }

    getBackgroundSoundMinRate() {
        return this.soundMinRate;
    }

    getBackgroundSoundMaxRate() {
        return this.soundMaxRate;
    }

    getBackgroundSoundShape() {
        return this.ambientSoundShape;
    }

    getBackgroundSoundFilterEnabled() {
        return this.ambientFilterEnabled;
    }

    getBackgroundSoundFilterFarFrequency() {
        return this.ambientFilterFarFrequency;
    }

    getBackgroundSoundFilterNearFrequency() {
        return this.ambientFilterNearFrequency;
    }

    getBackgroundSoundFilterQ() {
        return this.ambientFilterQ;
    }

    getBackgroundSoundMinDelay() {
        return this.minDelay;
    }

    getBackgroundSoundMaxDelay() {
        return this.maxDelay;
    }

    getBackgroundSoundRandom() {
        return this.randomSounds;
    }

    getRandomSoundShape() {
        return this.randomSoundShape;
    }

    getRandomSoundFilterEnabled() {
        return this.randomFilterEnabled;
    }

    getRandomSoundFilterFarFrequency() {
        return this.randomFilterFarFrequency;
    }

    getRandomSoundFilterNearFrequency() {
        return this.randomFilterNearFrequency;
    }

    getRandomSoundFilterQ() {
        return this.randomFilterQ;
    }

    decode(packet: Packet): void {
        let previousOpcode = -1;
        while (true) {
            const opcode = packet.g1();
            if (opcode === undefined) {
                throw new Error('1813 ' + previousOpcode);
            }
            if (opcode === 0) {
                return;
            }
            this.decodeNext(packet, opcode);
            previousOpcode = opcode;
        }
    }

    decodeNext(packet: Packet, opcode: number): void {
        if (opcode === 1) {
            const shapeCount = packet.g1();
            this.modelShapes = new Int32Array(shapeCount);
            this.models = new Array(shapeCount);
            for (let shape = 0; shape < shapeCount; shape++) {
                this.modelShapes[shape] = packet.g1s();
                const modelCount = packet.g1();
                const models = new Int32Array(modelCount);
                for (let i = 0; i < modelCount; i++) {
                    models[i] = packet.gSmart2or4null();
                }
                this.models[shape] = models;
            }
        } else if (opcode === 2) {
            this.name = packet.gjstr();
        } else if (opcode === 14) {
            this.width = packet.g1();
        } else if (opcode === 15) {
            this.length = packet.g1();
        } else if (opcode === 17) {
            this.blockwalk = 0;
            this.blockrange = false;
        } else if (opcode === 18) {
            this.blockrange = false;
        } else if (opcode === 19) {
            this.active = packet.g1();
        } else if (opcode === 21) {
            this.hillChangeMode = HillChange.FLOOR_SKEW;
        } else if (opcode === 24) {
            const animation = packet.gSmart2or4null();
            if (animation !== -1) {
                this.randomAnimationIds = Int32Array.of(animation);
            }
        } else if (opcode === 27) {
            this.blockwalk = 1;
        } else if (opcode === 28) {
            this.wallWidth = packet.g1() << 2;
        } else if (opcode === 29) {
            this.ambient = packet.g1s() + 64;
        } else if (opcode >= 30 && opcode < 35) {
            this.ops[opcode - 30] = packet.gjstr();
        } else if (opcode === 39) {
            this.contrast = packet.g1s() * 5;
        } else if (opcode === 40) {
            const count = packet.g1();
            this.recolourSource = new Uint32Array(count);
            this.recolourDest = new Uint32Array(count);
            for (let i = 0; i < count; i++) {
                this.recolourSource[i] = packet.g2();
                this.recolourDest[i] = packet.g2();
            }
        } else if (opcode === 41) {
            const count = packet.g1();
            this.retextureSource = new Int32Array(count);
            this.retextureDest = new Int32Array(count);
            for (let i = 0; i < count; i++) {
                this.retextureSource[i] = packet.g2s();
                this.retextureDest[i] = packet.g2s();
            }
        } else if (opcode === 42) {
            const count = packet.g1();
            this.recolourPalette = new Int32Array(count);
            for (let i = 0; i < count; i++) {
                this.recolourPalette[i] = packet.g1s();
            }
        } else if (opcode === 44) {
            this.recolourIndexMap = Int32Array.from(readIndices(packet.g2()));
        } else if (opcode === 45) {
            this.retextureIndexMap = Int32Array.from(readIndices(packet.g2()));
        } else if (opcode === 62) {
            this.mirror = true;
        } else if (opcode >= 65 && opcode <= 67) {
            this.resize ??= Int32Array.of(128, 128, 128);
            this.resize[opcode - 65] = packet.g2();
        } else if (opcode === 69) {
            this.blockedSides = packet.g1();
        } else if (opcode >= 70 && opcode <= 72) {
            this.offset ??= new Int32Array(3);
            const offset = packet.g2s() << 2;
            this.offset[opcode - 70] = opcode === 71 ? -offset : offset;
        } else if (opcode === 74) {
            this.breakRoutefinding = true;
        } else if (opcode === 75) {
            this.raiseObject = packet.g1();
        } else if (opcode === 77 || opcode === 92) {
            this.multiVarbit = packet.g2();
            if (this.multiVarbit === 65535) {
                this.multiVarbit = -1;
            }
            this.multiVarp = packet.g2();
            if (this.multiVarp === 65535) {
                this.multiVarp = -1;
            }
            const fallback = opcode === 92 ? packet.gSmart2or4null() : -1;
            const lastIndex = packet.g1();
            this.multi = new Int32Array(lastIndex + 2);
            for (let i = 0; i <= lastIndex; i++) {
                this.multi[i] = packet.gSmart2or4null();
            }
            this.multi[lastIndex + 1] = fallback;
        } else if (opcode === 78) {
            this.ambientSound = packet.g2();
            this.ambientDistance = packet.g1();
        } else if (opcode === 79) {
            this.minDelay = packet.g2() * 10;
            this.maxDelay = packet.g2() * 10;
            this.ambientDistance = packet.g1();
            const count = packet.g1();
            this.randomSounds = new Int32Array(count);
            for (let i = 0; i < count; i++) {
                this.randomSounds[i] = packet.g2();
            }
        } else if (opcode === 81) {
            this.hillChangeMode = HillChange.TREE_SKEW;
            this.hillChangeValue = packet.g1() * 256;
        } else if (opcode === 82) {
            this.isTexture = true;
        } else if (opcode === 88) {
            this.hardShadow = false;
        } else if (opcode === 89) {
            this.randomAnimFrame = false;
        } else if (opcode === 91) {
            this.members = true;
        } else if (opcode === 93) {
            this.hillChangeMode = HillChange.ROTATE$1;
            this.hillChangeValue = packet.g2();
        } else if (opcode === 94) {
            this.hillChangeMode = HillChange.CEILING_SKEW;
        } else if (opcode === 95) {
            this.hillChangeMode = HillChange.SKEW_TO_FIT;
            this.hillChangeValue = packet.g2s();
        } else if (opcode === 97) {
            this.msiRotate = true;
        } else if (opcode === 101) {
            this.msiAngle = packet.g1();
        } else if (opcode === 102) {
            this.mapScene = packet.g2();
        } else if (opcode === 104) {
            this.ambientVolume = packet.g1();
        } else if (opcode === 105) {
            this.flipMapScene = true;
        } else if (opcode === 106) {
            const count = packet.g1();
            this.randomAnimationIds = new Int32Array(count);
            this.animationWeights = new Int32Array(count);
            let total = 0;
            for (let i = 0; i < count; i++) {
                this.randomAnimationIds[i] = packet.gSmart2or4null();
                this.animationWeights[i] = packet.g1();
                total += this.animationWeights[i];
            }
            for (let i = 0; i < count; i++) {
                this.animationWeights[i] = (this.animationWeights[i] * ANIMATION_WEIGHT_TOTAL) / total;
            }
        } else if (opcode === 107) {
            this.mapElement = packet.g2();
        } else if (opcode >= 150 && opcode < 155) {
            this.ops[opcode - 150] = packet.gjstr();
        } else if (opcode === 160) {
            const count = packet.g1();
            this.quests = new Int32Array(count);
            for (let i = 0; i < count; i++) {
                this.quests[i] = packet.g2();
            }
        } else if (opcode === 162) {
            this.hillChangeMode = HillChange.ROTATE$1;
            this.hillChangeValue = packet.g4s();
        } else if (opcode === 163) {
            this.tintHue = packet.g1s();
            this.tintSaturation = packet.g1s();
            this.tintLuminance = packet.g1s();
            this.tintWeight = packet.g1s();
        } else if (opcode >= 164 && opcode <= 166) {
            this.postOffset ??= vec3.create();
            this.postOffset[opcode - 164] = packet.g2s();
        } else if (opcode === 167) {
            this.groundDecorHeight = packet.g2();
        } else if (opcode === 170 || opcode === 171) {
            // Consume the contour settings even though the 858 renderer ignores them.
            packet.gSmart1or2s();
        } else if (opcode === 173) {
            this.soundMinRate = packet.g2();
            this.soundMaxRate = packet.g2();
        } else if (opcode === 178) {
            this.soundDropoffRange = packet.g1();
        } else if (opcode === 179) {
            this.soundFlag179 = true;
        } else if (opcode === 186) {
            this.findability = packet.g1();
        } else if (opcode === 188) {
            this.findable = true;
        } else if (opcode === 189) {
            this.antimacro = true;
        } else if (opcode >= 190 && opcode < 196) {
            this.opCursors ??= new Int32Array(OP_COUNT).fill(-1);
            this.opCursors[opcode - 190] = packet.g2();
        } else if (opcode === 196) {
            this.minimumLODLevelOverride = packet.g1();
        } else if (opcode === 197) {
            this.indoorsOverride = packet.g1();
        } else if (opcode === 198) {
            this.hidden = true;
        } else if (opcode === 199) {
            this.shadowed = false;
        } else if (opcode === 200) {
            this.highDetailAnimation = true;
        } else if (opcode === 201) {
            this.clickbox = AABB.acquire({ clickboxPacket: packet });
        } else if (opcode === 249) {
            this.params = readParams(packet, this.params);
        } else if (opcode === 250) {
            this.ambientSoundShape = packet.g1();
        } else if (opcode === 251) {
            this.ambientFilterEnabled = packet.g1();
        } else if (opcode === 252) {
            this.ambientFilterFarFrequency = packet.g2();
            this.ambientFilterNearFrequency = packet.g2();
            this.ambientFilterQ = packet.g2() / 1000;
        } else if (opcode === 253) {
            this.randomSoundShape = packet.g1();
        } else if (opcode === 254) {
            this.randomFilterEnabled = packet.g1();
        } else if (opcode === 255) {
            this.randomFilterFarFrequency = packet.g2();
            this.randomFilterNearFrequency = packet.g2();
            this.randomFilterQ = packet.g2() / 1000;
        }
    }

    postDecode(): void {
        if (this.active === -1) {
            this.active = this.modelShapes?.length === 1 && this.modelShapes[0] === LocShape.CENTREPIECE_STRAIGHT ? 1 : 0;
            // Examine occupies the last slot and does not make a location interactive.
            for (let i = 0; i < OP_COUNT - 1; i++) {
                if (this.ops[i] !== null) {
                    this.active = 1;
                    break;
                }
            }
        }
        if (this.active > 0 || this.findability === LocFindability.ALWAYS) {
            this.findable = true;
        }
        if (this.raiseObject === -1) {
            this.raiseObject = this.blockwalk !== 0 ? 1 : 0;
        }
    }

    hasFlatFootprint(
        footprint: LocType,
        height: number,
        heightMap: HeightMap,
        level: number,
        x: number,
        z: number,
        angle: number,
        surface: boolean
    ): boolean {
        const endX = x + footprint.getLocWidth(angle);
        const endZ = z + footprint.getLocLength(angle);
        const first = heightMap.member4646(level, x, z, surface);
        if (first === -1 || height !== first) {
            return false;
        }
        return (
            height === heightMap.member4646(level, endX, z, surface) &&
            height === heightMap.member4646(level, endX, endZ, surface) &&
            height === heightMap.member4646(level, x, endZ, surface)
        );
    }

    getCentreHeight(
        footprint: LocType,
        heightMap: HeightMap,
        level: number,
        x: number,
        z: number,
        angle: number,
        surface: boolean
    ): number {
        const centreX = x + footprint.getLocWidth(angle) / 2;
        const centreZ = z + footprint.getLocLength(angle) / 2;
        const minX = Math.floor(centreX),
            maxX = Math.ceil(centreX);
        const minZ = Math.floor(centreZ),
            maxZ = Math.ceil(centreZ);
        const southWest = heightMap.member4646(level, minX, minZ, surface);
        if (southWest === -1) {
            return -1;
        }
        const southEast = heightMap.member4646(level, maxX, minZ, surface);
        if (southEast === -1) {
            return -1;
        }
        const northEast = heightMap.member4646(level, maxX, maxZ, surface);
        if (northEast === -1) {
            return -1;
        }
        const northWest = heightMap.member4646(level, minX, maxZ, surface);
        if (northWest === -1) {
            return -1;
        }
        return (southWest + southEast + northEast + northWest) / 4;
    }

    getContourHeights(
        footprint: LocType,
        heightMap: HeightMap,
        level: number,
        x: number,
        z: number,
        angle: number,
        surface: boolean
    ): ContourHeights | undefined {
        const width = footprint.getLocWidth(angle);
        const length = footprint.getLocLength(angle);
        const heights: ContourHeights = {};
        const mode = this.hillChangeMode;
        if (
            mode === HillChange.ROTATE$1 ||
            mode === HillChange.FLOOR_SKEW ||
            mode === HillChange.TREE_SKEW ||
            mode === HillChange.SKEW_TO_FIT
        ) {
            heights.floorHeights = sampleHeights(heightMap, level, x, z, width, length, surface);
            if (heights.floorHeights === undefined) {
                return undefined;
            }
        }
        if (level < MapConstants.LEVELS - 1 && (mode === HillChange.CEILING_SKEW || mode === HillChange.SKEW_TO_FIT)) {
            // Underwater locations use the surface at their own level as the ceiling.
            heights.ceilingHeights = sampleHeights(heightMap, surface ? level + 1 : level, x, z, width, length, true);
            if (heights.ceilingHeights === undefined) {
                return undefined;
            }
        }
        return heights;
    }

    getRoofRemovalLevel(linkMap: LinkMap, level: number, x: number, z: number, angle: number): number | undefined {
        for (let below = level - 1; below >= 0; below--) {
            const width = this.getLocWidth(angle);
            const length = this.getLocLength(angle);
            for (let tileX = x - 1; tileX <= x + width; tileX++) {
                for (let tileZ = z - 1; tileZ <= z + length; tileZ++) {
                    if (linkMap.isRemoveRoofs(below, tileX, tileZ)) {
                        return linkMap.isLinkBelow(tileX, tileZ) ? below + 1 : below;
                    }
                }
            }
        }
        return undefined;
    }

    hasMultiLoc(): boolean {
        return this.multi !== null;
    }

    getMultiLoc(): LocType | null | undefined {
        if (this.multi === null) {
            return this;
        }
        const values = this.locTypeList.getVarValueProvider();
        if (values === null) {
            return this;
        }
        let index = -1;
        if (this.multiVarbit !== -1) {
            const varbit = this.locTypeList.getVarTypeProvider().getVarBitType(this.multiVarbit);
            if (varbit !== null) {
                index = values.getVarBitValue(varbit);
            }
        } else if (this.multiVarp !== -1) {
            const varp = this.locTypeList.getVarTypeProvider().getVarType(VarDomainType.PLAYER, this.multiVarp);
            if (varp !== null) {
                index = Number(values.getVarValue(varp));
            }
        }
        const fallback = this.multi.length - 1;
        const id = this.multi[index < 0 || index >= fallback ? fallback : index];
        return id === -1 ? undefined : this.locTypeList.list(id);
    }

    /** A pending build returns null. A missing model returns undefined. */
    getModel(
        builder: AssetBuilder2,
        priority: number,
        shape: number,
        angle: number,
        mirror: boolean,
        customisation: LocTypeCustomisation | undefined,
        keepSourceModel: boolean
    ): LocModel | null | undefined {
        if (this.modelShapes === null) {
            return undefined;
        }
        shape = LocShape.getModelShape(shape);
        // Addition preserves the high bits of the customisation key beyond 32 bits.
        let key = this.id + (mirror ? 2 ** 20 : 0) + shape * 2 ** 21 + angle * 2 ** 26;
        if (customisation !== undefined) {
            key += customisation.getCustomisationKey() * 2 ** 29;
        }

        const modelCache = this.locTypeList.getModelCache();
        const cached: LocModel | null = modelCache.find(key);
        if (cached !== null && (!keepSourceModel || cached.member2603 !== undefined)) {
            return cached;
        }

        const pending = this.locTypeList.getPendingModels();
        const jobKey = key + (keepSourceModel ? 2 ** 28 : 0);
        const job: BuildModelMain | null = pending.find(jobKey);
        if (job === null) {
            if (builder.canAddJob(priority) && pending.getRemaining() > 0) {
                const request = new BuildModelMain(priority, this, shape, angle, mirror, customisation, keepSourceModel);
                builder.addJob(request);
                if (!request.member1999()) {
                    pending.put(request, 1, jobKey);
                }
            }
            return null;
        }
        if (!job.member1999()) {
            return null;
        }
        if (!job.member4213()) {
            pending.remove(jobKey);
            return job.getResult() === AssetJobResult.member4203 ? undefined : null;
        }
        const model: LocModel = job.member4212();
        modelCache.put(model, 1, key);
        pending.remove(jobKey);
        job.destroyResources();
        return model;
    }

    getModelKey(shape: number): number {
        const index = this.modelShapes.indexOf(LocShape.getModelShape(shape));
        if (index === -1) {
            return -1;
        }
        const models = this.models[index];
        let key = 0;
        for (let i = 0; i < models.length; i++) {
            key += models[i] * 2 ** (i * 20);
        }
        return key;
    }

    randomAnimId(): number {
        const ids = this.randomAnimationIds;
        if (ids === null) {
            return -1;
        }
        if (ids.length <= 1) {
            return ids[0];
        }
        let roll = Math.floor(Math.random() * ANIMATION_WEIGHT_TOTAL);
        for (let i = 0; i < ids.length; i++) {
            if (roll <= this.animationWeights[i]) {
                return ids[i];
            }
            roll -= this.animationWeights[i];
        }
        return -1;
    }

    getSingleAnimId(): number {
        return this.randomAnimationIds?.length === 1 ? this.randomAnimationIds[0] : -1;
    }

    getParam(id: number, fallback: number): number {
        return getConfigParam(this.params, id, fallback);
    }

    getStringParam(id: number, fallback: string): string {
        return getConfigParam(this.params, id, fallback);
    }
}

function sampleHeights(
    heightMap: HeightMap,
    level: number,
    x: number,
    z: number,
    width: number,
    length: number,
    surface: boolean
): Int32Array[] | undefined {
    const heights = new Array<Int32Array>(width + 1);
    for (let dx = 0; dx <= width; dx++) {
        const row = new Int32Array(length + 1);
        for (let dz = 0; dz <= length; dz++) {
            row[dz] = heightMap.member4646(level, x + dx, z + dz, surface);
            if (row[dz] === -1) {
                return undefined;
            }
        }
        heights[dx] = row;
    }
    return heights;
}
