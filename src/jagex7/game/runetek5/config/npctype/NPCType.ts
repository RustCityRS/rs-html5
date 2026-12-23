// 858 bootstrap.bmn (module 528)
import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { ModeGame } from '../../../../constants/ModeGame';
import { vec3 } from '../../../../glMatrix/vec3';
import { Model } from '../../../../graphics/runetek5/model/Model';
import { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import { AABB } from '../../../../math/primitives/AABB';
import type { AssetBuilder } from '../../assetbuilder/AssetBuilder';
import { BuildNPCMain } from '../../assetbuilder/jobs/buildnpc/BuildNPCMain';
import { MoveSpeed } from '../../movement/MoveSpeed';
import { getConfigParam, readIndices, readParams, type ConfigParams } from '../ConfigDecode';
import { Js5Archive } from '../Js5Archive';
import { VarDomainType } from '../vartype/constants/VarDomainType';
import type { NPCTypeCustomisation } from './NPCTypeCustomisation';
import type { NPCTypeList } from './NPCTypeList';

const NPC_OP_COUNT = 6;

export interface NPCBodyModel {
    modelRT7: ModelRT7;
    model?: Model;
}

function readNullableId(packet: Packet): number {
    const id = packet.g2();
    return id === 0xffff ? -1 : id;
}

export class NPCType {
    name = 'null';

    readonly members: boolean = false;

    opCursors: number[] | null = null;
    attackCursor = -1;
    quests: number[] | null = null;
    headIconIDs: number[] | undefined;
    headIconSubIDs: number[] | undefined;
    coverMarker = -1;
    overlayHeight = -1;
    reprioritiseAttackOp = -1;
    visibleCombatLevel = -1;
    params: ConfigParams | null = null;
    shadowed = true;
    spotShadowTexture = -1;
    spotShadowTextureAlpha = 0;
    models: number[] | null = null;
    headModels: number[] | null = null;
    modelOffsets: Float32Array[] | undefined;
    recolourSource: number[] | null = null;
    recolourDest: number[] | null = null;
    recolourPalette: number[] | null = null;
    recolourIndexMap: number[] | null = null;
    retextureSource: number[] | null = null;
    retextureDest: number[] | null = null;
    retextureIndexMap: number[] | null = null;
    tintWeight = 0;
    resize: Float32Array | null = null;
    ambient = 64;
    contrast = 0;
    allowClientTint = true;
    fadeInDurationMs = 0;
    pickSizeShift = 0;
    clickbox: AABB | null = null;
    baseAnimationSet = -1;
    size = 1;
    drawAbove = false;
    drawBelow = false;
    follower = false;
    turnSpeed = 32;
    active = true;
    walkSmoothing = true;
    spotShadow = true;
    movementFlags = 0;
    spawnDirection = Math.PI;
    defaultMoveMode = MoveSpeed.WALK;
    drawMapDot = true;
    mapElement = -1;
    multiNPC: number[] | null = null;
    multiVarp = -1;
    multiVarbit = -1;
    backgroundSoundReady = -1;
    backgroundSoundCrawl = -1;
    backgroundSoundWalk = -1;
    backgroundSoundRun = -1;
    backgroundSoundRange = 0;
    backgroundSoundSize = 0;
    backgroundSoundVolume = 255;
    backgroundSoundFlag = false;
    backgroundSoundMinRate = 256;
    backgroundSoundMaxRate = 256;
    disguisePlayer = false;
    legacyId139?: number;
    tintHue?: number;
    tintSaturation?: number;
    tintLuminance?: number;

    readonly id: number;
    readonly myList: NPCTypeList;
    readonly ops: Array<string | null>;

    constructor(id: number, list: NPCTypeList, ops: Array<string | null>) {
        this.id = id;
        this.myList = list;
        this.ops = ops;
    }

    getID() {
        return this.id;
    }

    getOps() {
        return this.ops;
    }

    getName() {
        return this.name;
    }

    getReprioritiseAttackOp() {
        return this.reprioritiseAttackOp;
    }

    getVisLevel() {
        return this.visibleCombatLevel;
    }

    getQuests() {
        return this.quests;
    }

    getIcon() {
        return this.coverMarker;
    }

    castsShadow() {
        return this.shadowed;
    }

    getSpotShadowTexture() {
        return this.spotShadowTexture;
    }

    getSpotShadowTextureAlpha() {
        return this.spotShadowTextureAlpha;
    }

    getOverlayHeight() {
        return this.overlayHeight;
    }

    getModels() {
        return this.models;
    }

    getHeadModels() {
        return this.headModels;
    }

    getHeadIconIDs() {
        return this.headIconIDs;
    }

    getHeadIconSubIDs() {
        return this.headIconSubIDs;
    }

    getRecolS() {
        return this.recolourSource;
    }

    getRecolD() {
        return this.recolourDest;
    }

    getRecolIndices() {
        return this.recolourIndexMap;
    }

    getRetexS() {
        return this.retextureSource;
    }

    getRetexD() {
        return this.retextureDest;
    }

    getRetexIndices() {
        return this.retextureIndexMap;
    }

    getResize() {
        return this.resize;
    }

    getAmbient() {
        return this.ambient;
    }

    getPickSizeShift() {
        return this.pickSizeShift;
    }

    getClickbox() {
        return this.clickbox;
    }

    getFadeInDurationMs() {
        return this.fadeInDurationMs;
    }

    getBAS() {
        return this.baseAnimationSet;
    }

    getSize() {
        return this.size;
    }

    getTurnSpeed() {
        return this.turnSpeed;
    }

    getActive() {
        return this.active;
    }

    getFollower() {
        return this.follower;
    }

    getDrawAbove() {
        return this.drawAbove;
    }

    getDrawBelow() {
        return this.drawBelow;
    }

    getMinimap() {
        return this.drawMapDot;
    }

    getMapElement() {
        return this.mapElement;
    }

    getBackgroundSoundReady() {
        return this.backgroundSoundReady;
    }

    getBackgroundSoundCrawl() {
        return this.backgroundSoundCrawl;
    }

    getBackgroundSoundWalk() {
        return this.backgroundSoundWalk;
    }

    getBackgroundSoundRun() {
        return this.backgroundSoundRun;
    }

    getBackgroundSoundRange() {
        return this.backgroundSoundRange;
    }

    getBackgroundSoundSize() {
        return this.backgroundSoundSize;
    }

    getBackgroundSoundVolume() {
        return this.backgroundSoundVolume;
    }

    getBackgroundSoundFlag() {
        return this.backgroundSoundFlag;
    }

    getBackgroundSoundMinRate() {
        return this.backgroundSoundMinRate;
    }

    getBackgroundSoundMaxRate() {
        return this.backgroundSoundMaxRate;
    }

    disguisesPlayerAsNPC() {
        return this.disguisePlayer;
    }

    getCursor(index: number): number {
        return this.opCursors === null ? -1 : this.opCursors[index];
    }

    private setCursor(index: number, cursor: number): void {
        this.opCursors ??= new Array<number>(NPC_OP_COUNT).fill(-1);
        this.opCursors[index] = cursor;
    }

    getParam(id: number, fallback: number): number {
        return getConfigParam(this.params, id, fallback);
    }

    getStringParam(id: number, fallback: string): string {
        return getConfigParam(this.params, id, fallback);
    }

    decode(packet: Packet): void {
        let previous = -1;
        while (true) {
            const opcode = packet.g1();
            if (opcode === 0) {
                return;
            }
            this.decodeNext(packet, opcode);
            if (packet.getPos() > packet.getSize()) {
                throw new Error('1666 ' + this.id + '1666 ' + opcode + '1666 ' + previous);
            }
            previous = opcode;
        }
    }

    decodeNext(packet: Packet, opcode: number): void {
        if (opcode >= 30 && opcode < 35) {
            this.ops[opcode - 30] = packet.gjstr();
            return;
        }
        if (opcode >= 150 && opcode < 155) {
            const op = packet.gjstr();
            this.ops[opcode - 150] = this.myList.getAllowMembers() ? op : null;
            return;
        }
        if (opcode >= 170 && opcode < 170 + NPC_OP_COUNT) {
            this.setCursor(opcode - 170, packet.g2());
            return;
        }

        if (opcode === 1) {
            const count = packet.g1();
            this.models = new Array(count);
            for (let i = 0; i < count; i++) {
                this.models[i] = packet.gSmart2or4null();
            }
        } else if (opcode === 2) {
            this.name = packet.gjstr();
        } else if (opcode === 12) {
            this.size = packet.g1();
        } else if (opcode === 39 || opcode === 101) {
            this.contrast = packet.g1s() * 5;
        } else if (opcode === 40) {
            const count = packet.g1();
            this.recolourSource = new Array(count);
            this.recolourDest = new Array(count);
            for (let i = 0; i < count; i++) {
                this.recolourSource[i] = packet.g2();
                this.recolourDest[i] = packet.g2();
            }
        } else if (opcode === 41) {
            const count = packet.g1();
            this.retextureSource = new Array(count);
            this.retextureDest = new Array(count);
            for (let i = 0; i < count; i++) {
                this.retextureSource[i] = packet.g2s();
                this.retextureDest[i] = packet.g2s();
            }
        } else if (opcode === 42) {
            const count = packet.g1();
            this.recolourPalette = new Array(count);
            for (let i = 0; i < count; i++) {
                this.recolourPalette[i] = packet.g1s();
            }
        } else if (opcode === 44) {
            this.recolourIndexMap = readIndices(packet.g2());
        } else if (opcode === 45) {
            this.retextureIndexMap = readIndices(packet.g2());
        } else if (opcode === 60) {
            const count = packet.g1();
            // The 858 decoder leaves an undefined slot when the encoded count is zero.
            this.headModels = count === 0 ? [undefined] : new Array(count);
            for (let i = 0; i < count; i++) {
                this.headModels[i] = packet.gSmart2or4null();
            }
        } else if (opcode === 93) {
            this.drawMapDot = false;
        } else if (opcode === 95) {
            this.visibleCombatLevel = packet.g2();
        } else if (opcode === 97 || opcode === 98) {
            this.resize ??= vec3.create([128, 128, 128]);
            if (opcode === 97) {
                this.resize[0] = this.resize[2] = packet.g2();
            } else {
                this.resize[1] = packet.g2();
            }
        } else if (opcode === 99) {
            this.drawAbove = true;
        } else if (opcode === 100) {
            this.ambient = packet.g1s() + 64;
        } else if (opcode === 102) {
            const mask = packet.g1();
            const count = 32 - Math.clz32(mask);
            this.headIconIDs = new Array(count).fill(-1);
            this.headIconSubIDs = new Array(count).fill(-1);
            for (let slot = 0; slot < count; slot++) {
                if ((mask & (1 << slot)) === 0) {
                    continue;
                }
                this.headIconIDs[slot] = packet.gSmart2or4null();
                this.headIconSubIDs[slot] = packet.gSmart1or2null();
            }
        } else if (opcode === 103) {
            this.turnSpeed = packet.g2();
        } else if (opcode === 106 || opcode === 118) {
            this.multiVarbit = readNullableId(packet);
            this.multiVarp = readNullableId(packet);
            const fallback = opcode === 118 ? readNullableId(packet) : -1;
            const count = packet.g1() + 1;
            this.multiNPC = new Array(count + 1);
            for (let i = 0; i < count; i++) {
                this.multiNPC[i] = readNullableId(packet);
            }
            this.multiNPC[count] = fallback;
        } else if (opcode === 107) {
            this.active = false;
        } else if (opcode === 109) {
            this.walkSmoothing = false;
        } else if (opcode === 111) {
            this.spotShadow = false;
        } else if (opcode === 113) {
            // Legacy shadow colours
            packet.g2();
            packet.g2();
        } else if (opcode === 114) {
            // Legacy shadow modifiers
            packet.g1s();
            packet.g1s();
        } else if (opcode === 119) {
            this.movementFlags = packet.g1();
        } else if (opcode === 121) {
            this.modelOffsets = new Array(this.models.length);
            const count = packet.g1();
            for (let i = 0; i < count; i++) {
                const slot = packet.g1();
                this.modelOffsets[slot] = vec3.create([packet.g1s(), packet.g1s(), packet.g1s()]);
            }
        } else if (opcode === 123) {
            this.overlayHeight = packet.g2();
        } else if (opcode === 125) {
            this.spawnDirection = packet.g1s();
        } else if (opcode === 127) {
            this.baseAnimationSet = packet.g2();
        } else if (opcode === 128) {
            this.defaultMoveMode = packet.g1();
        } else if (opcode === 134) {
            this.backgroundSoundReady = readNullableId(packet);
            this.backgroundSoundCrawl = readNullableId(packet);
            this.backgroundSoundWalk = readNullableId(packet);
            this.backgroundSoundRun = readNullableId(packet);
            this.backgroundSoundRange = packet.g1();
        } else if (opcode === 137) {
            this.attackCursor = packet.g2();
            this.setCursor(1, this.attackCursor);
        } else if (opcode === 138) {
            this.coverMarker = packet.gSmart2or4null();
        } else if (opcode === 139) {
            this.legacyId139 = packet.gSmart2or4null();
        } else if (opcode === 140) {
            this.backgroundSoundVolume = packet.g1();
        } else if (opcode === 141) {
            this.follower = true;
        } else if (opcode === 142) {
            this.mapElement = packet.g2();
        } else if (opcode === 143) {
            this.drawBelow = true;
        } else if (opcode === 155) {
            this.tintHue = packet.g1s();
            this.tintSaturation = packet.g1s();
            this.tintLuminance = packet.g1s();
            this.tintWeight = packet.g1s();
        } else if (opcode === 158 || opcode === 159) {
            this.reprioritiseAttackOp = opcode === 158 ? 1 : 0;
        } else if (opcode === 160) {
            const count = packet.g1();
            this.quests = new Array(count);
            for (let i = 0; i < count; i++) {
                this.quests[i] = packet.g2();
            }
        } else if (opcode === 162) {
            this.backgroundSoundFlag = true;
        } else if (opcode === 163) {
            packet.g1(); // Legacy pick size
        } else if (opcode === 164) {
            this.backgroundSoundMinRate = packet.g2();
            this.backgroundSoundMaxRate = packet.g2();
        } else if (opcode === 165) {
            this.pickSizeShift = packet.g1();
        } else if (opcode === 168) {
            this.backgroundSoundSize = packet.g1();
        } else if (opcode === 169) {
            this.allowClientTint = false;
        } else if (opcode === 178) {
            this.shadowed = false;
        } else if (opcode === 179) {
            this.clickbox = AABB.acquire({ clickboxPacket: packet });
        } else if (opcode === 180) {
            this.fadeInDurationMs = (packet.g1() * 1000) / 50;
        } else if (opcode === 181) {
            this.spotShadowTexture = packet.g2();
            this.spotShadowTextureAlpha = packet.g1();
        } else if (opcode === 182) {
            this.disguisePlayer = true;
        } else if (opcode === 249) {
            this.params = readParams(packet, this.params);
        }
    }

    postDecode(): void {
        this.models ??= [];
        if (this.reprioritiseAttackOp === -1) {
            this.reprioritiseAttackOp = this.myList.getModeGame() === ModeGame.RUNESCAPE ? 1 : 0;
        }
    }

    isMultiNPC(): boolean {
        return this.multiNPC !== null;
    }

    getMultiNPC(): NPCType | null | undefined {
        if (this.multiNPC === null) {
            return this;
        }
        const values = this.myList.getVarValueProvider();
        if (values === null) {
            return this;
        }

        let index = -1;
        if (this.multiVarbit !== -1) {
            const bit = this.myList.getVarTypeProvider().getVarBitType(this.multiVarbit);
            if (bit !== null) {
                index = values.getVarBitValue(bit);
            }
        } else if (this.multiVarp !== -1) {
            const variable = this.myList.getVarTypeProvider().getVarType(VarDomainType.PLAYER, this.multiVarp);
            if (variable !== null) {
                index = Number(values.getVarValue(variable));
            }
        }

        const fallback = this.multiNPC.length - 1;
        const id = this.multiNPC[index < 0 || index >= fallback ? fallback : index];
        return id === -1 ? undefined : this.myList.list(id);
    }

    private modelKey(customisation?: NPCTypeCustomisation): number {
        return customisation === undefined ? this.id : this.id + customisation.getKey() * 0x10000;
    }

    // A pending worker request yields null. A completed request with no model yields undefined.
    private loadBodyModel(
        core: typeof RT7Core,
        builder: typeof AssetBuilder,
        priority: number,
        customisation?: NPCTypeCustomisation
    ): NPCBodyModel | null | undefined {
        const key = this.modelKey(customisation);
        const cache = this.myList.getBodyModelCache();
        const cached: NPCBodyModel | null = cache.find(key);
        if (cached !== null) {
            return cached;
        }

        const jobs = this.myList.getBodyJobCache();
        const job: BuildNPCMain | null = jobs.find(key);
        if (job === null) {
            if (jobs.getRemaining() > 0) {
                const request = new BuildNPCMain(priority, this, customisation);
                if (builder.member2913(request)) {
                    jobs.put(request, 1, key);
                }
            }
            return null;
        }

        const status = job.getStatus();
        if (!status.completed) {
            return null;
        }
        if (!status.successful) {
            jobs.remove(key);
            return null;
        }

        const result = job.getResult();
        let body: NPCBodyModel | undefined;
        if (result !== null) {
            body = { modelRT7: new ModelRT7(undefined, undefined, core, undefined, undefined, undefined, result.member680) };
            if (result.member2603 !== undefined) {
                body.model = new Model(undefined, undefined, result.member2603);
            }
            cache.put(body, 1, key);
        }
        jobs.remove(key);
        job.destroyResources();
        body?.modelRT7.uploadState();
        return body;
    }

    getBodyModel(
        core: typeof RT7Core,
        builder: typeof AssetBuilder,
        priority: number,
        customisation?: NPCTypeCustomisation
    ): Model | null | undefined {
        if (this.multiNPC !== null) {
            const npc = this.getMultiNPC();
            return npc == null ? null : npc.getBodyModel(core, builder, priority, customisation);
        }
        const body = this.loadBodyModel(core, builder, priority, customisation);
        return body === null ? null : body?.model;
    }

    getBodyModelRT7(
        core: typeof RT7Core,
        builder: typeof AssetBuilder,
        priority: number,
        customisation?: NPCTypeCustomisation
    ): ModelRT7 | null | undefined {
        if (this.multiNPC !== null) {
            const npc = this.getMultiNPC();
            return npc == null ? null : npc.getBodyModelRT7(core, builder, priority, customisation);
        }
        const body = this.loadBodyModel(core, builder, priority, customisation);
        return body === null ? null : body?.modelRT7;
    }

    getHeadModel(customisation?: NPCTypeCustomisation): Model | null | undefined {
        if (this.multiNPC !== null) {
            const npc = this.getMultiNPC();
            return npc == null ? null : npc.getHeadModel(customisation);
        }
        if (this.headModels === null && (customisation === undefined || customisation.getModels() === undefined)) {
            return undefined;
        }
        return this.getModel(customisation);
    }

    getHeadModelRT7(core: typeof RT7Core, customisation?: NPCTypeCustomisation): ModelRT7 | null | undefined {
        if (this.multiNPC !== null) {
            const npc = this.getMultiNPC();
            return npc == null ? null : npc.getHeadModelRT7(core, customisation);
        }
        if (this.headModels === null && (customisation === undefined || customisation.getModels() === undefined)) {
            return undefined;
        }
        return this.getModelRT7(core, customisation);
    }

    private getModel(customisation?: NPCTypeCustomisation): Model | null {
        const key = this.modelKey(customisation);
        const cache = this.myList.getHeadModelCache();
        const cached: Model | null = cache.find(key);
        if (cached !== null) {
            return cached;
        }

        const ids = customisation?.getModels() ?? this.headModels;
        const resources = this.myList.getResourceProvider();
        // Request every part before waiting for the first missing model.
        let ready = true;
        for (const id of ids) {
            if (id !== -1 && !resources.fileReady(Js5Archive.JS5_MODELS, id, 0)) {
                ready = false;
            }
        }
        if (!ready) {
            return null;
        }

        const parts = new Array<Model>(ids.length);
        for (let i = 0; i < ids.length; i++) {
            if (ids[i] === -1) {
                continue;
            }
            const file = resources.getFile(Js5Archive.JS5_MODELS, ids[i], 0, Js5FetchPriority.SHARED);
            const part = new Model(file);
            if (part.getModelVersion() < 13) {
                part.scaleByPowerOfTwo(MapConstants.TILE_BITS_SCALE);
            }
            if (this.modelOffsets?.[i] !== undefined) {
                part.translate(this.modelOffsets[i]);
            }
            parts[i] = part;
        }

        const model = parts.length === 1 ? parts[0] : new Model(undefined, parts);
        if (this.recolourSource !== null) {
            const override = customisation?.getRecolD();
            if (override !== undefined) {
                model.recolourAll(this.recolourSource, override);
            } else if (this.recolourPalette !== null) {
                throw new Error('1667 ');
            } else if (this.recolourDest !== null) {
                model.recolourAll(this.recolourSource, this.recolourDest);
            }
        }
        if (this.retextureSource !== null) {
            const override = customisation?.getRetexD();
            if (override !== undefined) {
                model.retextureAll(this.retextureSource, override);
            } else if (this.retextureDest !== null) {
                model.retextureAll(this.retextureSource, this.retextureDest);
            }
        }
        if (this.ambient !== undefined) {
            model.applyAmbient(this.ambient);
        }
        cache.put(model, 1, key);
        return model;
    }

    private getModelRT7(core: typeof RT7Core, customisation?: NPCTypeCustomisation): ModelRT7 | null {
        const key = this.modelKey(customisation);
        const cache = this.myList.getHeadModelRT7Cache();
        const cached: ModelRT7 | null = cache.find(key);
        if (cached !== null) {
            return cached;
        }
        const model = this.getModel(customisation);
        if (model === null) {
            return null;
        }
        const modelRT7 = new ModelRT7(model, undefined, core);
        cache.put(modelRT7, 1, key);
        return modelRT7;
    }
}
