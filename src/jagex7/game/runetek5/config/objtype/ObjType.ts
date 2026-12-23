// 858 bootstrap.bov (module 690)
import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Priority } from '../../../../constants/Priority';
import { LocalisedText } from '../../../../core/stringtools/LocalisedText';
import { vec3 } from '../../../../glMatrix/vec3';
import { Model } from '../../../../graphics/runetek5/model/Model';
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import { ModelRT7 } from '../../../../graphics/runetek7/model/ModelRT7';
import type { PlayerModel } from '../../player/PlayerModel';
import { getConfigParam, readIndices, readParams, type ConfigParams } from '../ConfigDecode';
import { Js5Archive } from '../Js5Archive';
import { DerivedObjType } from './DerivedObjType';
import type { ObjTypeCustomisation } from './ObjTypeCustomisation';
import type { ObjTypeList } from './ObjTypeList';
import { ObjWearModels } from './ObjWearModels';

type Appearance = PlayerModel;
const emptyWear = new ObjWearModels();

export class ObjType {
    readonly id: number;
    readonly objTypeList: ObjTypeList;

    private readonly languageId: number;

    groundOps: (string | null)[];
    inventoryOps: (string | null)[];
    minimenuColour?: number;
    name = 'null';
    members = false;
    groundCursors: number[] | null = null;
    inventoryCursors: number[] | null = null;
    quests: number[] | null = null;
    stackable = 0;
    multiStackSize = -1;
    shadowed = true;
    hasRandomPosition = false;
    cost = 1;
    countObj: number[] | null = null;
    countThreshold: number[] | null = null;
    team = 0;
    stockmarket = false;
    dummyItem = 0;
    minimenuColourOverridden = false;
    category = -1;
    params: ConfigParams | null = null;
    model = -1;
    recolourSource: number[] | null = null;
    recolourDest: number[] | null = null;
    recolourPalette: number[] | null = null;
    recolourIndices: number[] | null = null;
    retextureSource: number[] | null = null;
    retextureDest: number[] | null = null;
    retextureIndices: number[] | null = null;
    pickSizeShift = 0;
    ambient = 0;
    contrast = 0;
    resize: Float32Array | null = null;
    zoom2d = 2000;
    angle2d = vec3.create();
    offset2d = vec3.create();
    wearpos = -1;
    wearpos2 = -1;
    wearpos3 = -1;
    maleWear?: ObjWearModels;
    femaleWear?: ObjWearModels;
    certLink = -1;
    certTemplate = -1;
    lentLink = -1;
    lentTemplate = -1;
    boughtLink = -1;
    boughtTemplate = -1;
    shardLink = -1;
    shardTemplate = -1;
    shardCount = 0;
    shardName = 'null';

    constructor(id: number, list: ObjTypeList, groundOps: (string | null)[], inventoryOps: (string | null)[], languageId: number) {
        this.id = id;
        this.objTypeList = list;
        this.groundOps = groundOps;
        this.inventoryOps = inventoryOps;
        this.languageId = languageId;
    }

    getID(): number {
        return this.id;
    }

    getName(): string {
        return this.name;
    }

    isMembers(): boolean {
        return this.members;
    }

    getQuests(): number[] | null {
        return this.quests;
    }

    getCursor(index: number): number {
        return this.groundCursors === null ? -1 : this.groundCursors[index];
    }

    getInventoryCursor(index: number): number {
        return this.inventoryCursors === null ? -1 : this.inventoryCursors[index];
    }

    getStackable(): number {
        return this.stackable;
    }

    getCost(): number {
        return this.cost;
    }

    getTeam(): number {
        return this.team;
    }

    hasMinimenuColourOverride(): boolean {
        return this.minimenuColourOverridden;
    }

    getMinimenuColour(): number | undefined {
        return this.minimenuColour;
    }

    getCategory(): number {
        return this.category;
    }

    castsShadow(): boolean {
        return this.shadowed;
    }

    shouldRandomisePos(): boolean {
        return this.hasRandomPosition;
    }

    getResize(): Float32Array | null {
        return this.resize;
    }

    getParam(id: number, fallback: number): number {
        return getConfigParam(this.params, id, fallback);
    }

    getStringParam(id: number, fallback: string): string {
        return getConfigParam(this.params, id, fallback);
    }

    decode(packet: Packet): void {
        let previous = -1;
        for (;;) {
            const opcode = packet.g1();
            if (opcode === undefined) {
                throw new Error('1285 ' + previous);
            }
            if (opcode === 0) {
                return;
            }
            this.decodeNext(packet, opcode);
            previous = opcode;
        }
    }

    decodeNext(packet: Packet, opcode: number): void {
        if (opcode === 1) {
            this.model = packet.gSmart2or4null();
        } else if (opcode === 2) {
            this.name = packet.gjstr();
        } else if (opcode === 4) {
            this.zoom2d = packet.g2();
        } else if (opcode === 5) {
            this.angle2d[0] = packet.g2();
        } else if (opcode === 6) {
            this.angle2d[1] = packet.g2();
        } else if (opcode === 7 || opcode === 8) {
            this.offset2d[opcode - 7] = packet.g2s();
        } else if (opcode === 11) {
            this.stackable = 1;
        } else if (opcode === 12) {
            this.cost = packet.g4s();
        } else if (opcode === 13) {
            this.wearpos = packet.g1();
        } else if (opcode === 14) {
            this.wearpos2 = packet.g1();
        } else if (opcode === 16) {
            this.members = true;
        } else if (opcode === 18) {
            this.multiStackSize = packet.g2();
        } else if (opcode === 23) {
            this.ensureWear(false).wear1 = packet.gSmart2or4null();
        } else if (opcode === 24) {
            this.ensureWear(false).wear2 = packet.gSmart2or4null();
        } else if (opcode === 25) {
            this.ensureWear(true).wear1 = packet.gSmart2or4null();
        } else if (opcode === 26) {
            this.ensureWear(true).wear2 = packet.gSmart2or4null();
        } else if (opcode === 27) {
            this.wearpos3 = packet.g1();
        } else if (opcode >= 30 && opcode < 35) {
            this.groundOps[opcode - 30] = packet.gjstr();
        } else if (opcode >= 35 && opcode < 40) {
            this.inventoryOps[opcode - 35] = packet.gjstr();
        } else if (opcode === 40) {
            const count = packet.g1();
            this.recolourSource = new Array(count);
            this.recolourDest = new Array(count);
            for (let index = 0; index < count; index++) {
                this.recolourSource[index] = packet.g2();
                this.recolourDest[index] = packet.g2();
            }
        } else if (opcode === 41) {
            const count = packet.g1();
            this.retextureSource = new Array(count);
            this.retextureDest = new Array(count);
            for (let index = 0; index < count; index++) {
                this.retextureSource[index] = packet.g2s();
                this.retextureDest[index] = packet.g2s();
            }
        } else if (opcode === 42) {
            const count = packet.g1();
            this.recolourPalette = new Array(count);
            for (let index = 0; index < count; index++) {
                this.recolourPalette[index] = packet.g1s();
            }
        } else if (opcode === 43) {
            this.minimenuColour = packet.g4s();
            this.minimenuColourOverridden = true;
        } else if (opcode === 44) {
            this.recolourIndices = readIndices(packet.g2());
        } else if (opcode === 45) {
            this.retextureIndices = readIndices(packet.g2());
        } else if (opcode === 65) {
            this.stockmarket = true;
        } else if (opcode === 78) {
            this.ensureWear(false).wear3 = packet.gSmart2or4null();
        } else if (opcode === 79) {
            this.ensureWear(true).wear3 = packet.gSmart2or4null();
        } else if (opcode === 90) {
            this.ensureWear(false).head1 = packet.gSmart2or4null();
        } else if (opcode === 91) {
            this.ensureWear(true).head1 = packet.gSmart2or4null();
        } else if (opcode === 92) {
            this.ensureWear(false).head2 = packet.gSmart2or4null();
        } else if (opcode === 93) {
            this.ensureWear(true).head2 = packet.gSmart2or4null();
        } else if (opcode === 94) {
            this.category = packet.g2();
        } else if (opcode === 95) {
            this.angle2d[2] = packet.g2();
        } else if (opcode === 96) {
            this.dummyItem = packet.g1();
        } else if (opcode === 97) {
            this.certLink = packet.g2();
        } else if (opcode === 98) {
            this.certTemplate = packet.g2();
        } else if (opcode >= 100 && opcode < 110) {
            if (this.countObj === null) {
                this.countObj = new Array(10);
                this.countThreshold = new Array(10);
            }
            this.countObj[opcode - 100] = packet.g2();
            this.countThreshold[opcode - 100] = packet.g2();
        } else if (opcode >= 110 && opcode <= 112) {
            if (this.resize === null) {
                this.resize = new Float32Array([128, 128, 128]);
            }
            this.resize[opcode - 110] = packet.g2();
        } else if (opcode === 113) {
            this.ambient = packet.g1s();
        } else if (opcode === 114) {
            this.contrast = packet.g1s() * 5;
        } else if (opcode === 115) {
            this.team = packet.g1();
        } else if (opcode === 121) {
            this.lentLink = packet.g2();
        } else if (opcode === 122) {
            this.lentTemplate = packet.g2();
        } else if (opcode === 125 || opcode === 126) {
            const wear = this.ensureWear(opcode === 126);
            for (let axis = 0; axis < 3; axis++) {
                wear.offset[axis] = packet.g1s() << MapConstants.TILE_BITS_SCALE;
            }
        } else if (opcode === 132) {
            const count = packet.g1();
            this.quests = new Array(count);
            for (let index = 0; index < count; index++) {
                this.quests[index] = packet.g2();
            }
        } else if (opcode === 134) {
            this.pickSizeShift = packet.g1();
        } else if (opcode === 139) {
            this.boughtLink = packet.g2();
        } else if (opcode === 140) {
            this.boughtTemplate = packet.g2();
        } else if (opcode >= 142 && opcode < 147) {
            this.groundCursors ??= new Array<number>(6).fill(-1);
            this.groundCursors[opcode - 142] = packet.g2();
        } else if (opcode >= 150 && opcode < 155) {
            this.inventoryCursors ??= new Array<number>(5).fill(-1);
            this.inventoryCursors[opcode - 150] = packet.g2();
        } else if (opcode === 156) {
            this.shadowed = false;
        } else if (opcode === 157) {
            this.hasRandomPosition = true;
        } else if (opcode === 161) {
            this.shardLink = packet.g2();
        } else if (opcode === 162) {
            this.shardTemplate = packet.g2();
        } else if (opcode === 163) {
            this.shardCount = packet.g2();
        } else if (opcode === 164) {
            this.shardName = packet.gjstr();
        } else if (opcode === 165) {
            this.stackable = 2;
        } else if (opcode === 249) {
            this.params = readParams(packet, this.params);
        }
    }

    private ensureWear(female: boolean): ObjWearModels {
        return female ? (this.femaleWear ??= new ObjWearModels()) : (this.maleWear ??= new ObjWearModels());
    }

    getWear(female: boolean, custom?: ObjTypeCustomisation): ObjWearModels {
        if (female) {
            return custom?.femaleWear ?? this.femaleWear ?? emptyWear;
        }
        return custom?.maleWear ?? this.maleWear ?? emptyWear;
    }

    getCountObj(count: number): ObjType | null {
        if (this.countObj === null || count <= 1) {
            return this;
        }
        let id = -1;
        for (let slot = 0; slot < 10; slot++) {
            const threshold = this.countThreshold[slot];
            if (threshold !== 0 && count >= threshold) {
                id = this.countObj[slot];
            }
        }
        return id === -1 ? this : this.objTypeList.list(id);
    }

    private modelsReady(first: number, second: number, third = -1): boolean {
        if (first === -1) {
            return true;
        }
        // Even a failed check queues the model. Request every part in the same tick.
        const resources = this.objTypeList.getResourceProvider();
        let ready = !!resources.groupReady(Js5Archive.JS5_MODELS, first);
        if (second !== -1 && !resources.groupReady(Js5Archive.JS5_MODELS, second)) {
            ready = false;
        }
        if (third !== -1 && !resources.groupReady(Js5Archive.JS5_MODELS, third)) {
            ready = false;
        }
        return ready;
    }

    isBodyModelReady(female: boolean, custom?: ObjTypeCustomisation): boolean {
        const wear = this.getWear(female, custom);
        return this.modelsReady(wear.wear1, wear.wear2, wear.wear3);
    }

    isHeadModelReady(female: boolean, custom?: ObjTypeCustomisation): boolean {
        const wear = this.getWear(female, custom);
        return this.modelsReady(wear.head1, wear.head2);
    }

    private loadModel(id: number): Model | null {
        const file = this.objTypeList.getResourceProvider().getFile(Js5Archive.JS5_MODELS, id, 0, Js5FetchPriority.SHARED, Priority.HIGH);
        if (file == null) {
            return null;
        }
        const model = new Model(file);
        if (model.getModelVersion() < 13) {
            model.scaleByPowerOfTwo(2);
        }
        return model;
    }

    private applyMaterials(model: Model, custom?: ObjTypeCustomisation): void {
        const colours = custom?.recolourDest ?? this.recolourDest;
        const textures = custom?.retextureDest ?? this.retextureDest;
        if (this.recolourSource !== null && colours !== null) {
            model.recolourAll(this.recolourSource, colours);
        }
        if (this.retextureSource !== null && textures !== null) {
            model.retextureAll(this.retextureSource, textures);
        }
    }

    getBodyModel(female: boolean, custom?: ObjTypeCustomisation): Model | null {
        const wear = this.getWear(female, custom);
        if (wear.wear1 === -1) {
            return null;
        }
        let model = this.loadModel(wear.wear1);
        if (model === null) {
            return null;
        }
        if (wear.wear2 !== -1) {
            const second = this.loadModel(wear.wear2);
            if (second === null) {
                return null;
            }
            const parts = [model, second];
            if (wear.wear3 !== -1) {
                const third = this.loadModel(wear.wear3);
                if (third === null) {
                    return null;
                }
                parts.push(third);
            }
            model = new Model(undefined, parts);
        }
        model.translate(wear.offset);
        this.applyMaterials(model, custom);
        return model;
    }

    getHeadModel(female: boolean, custom?: ObjTypeCustomisation): Model | null {
        const wear = this.getWear(female, custom);
        if (wear.head1 === -1) {
            return null;
        }
        const first = this.loadModel(wear.head1);
        const model = wear.head2 === -1 ? first : new Model(undefined, [first, this.loadModel(wear.head2)]);
        this.applyMaterials(model, custom);
        return model;
    }

    isModelReady(appearance?: Appearance): boolean | undefined {
        const cached = appearance ? appearance.getCachedObjModel(this.model) : this.objTypeList.modelRT7Cache.find(this.model);
        if (cached !== null || this.objTypeList.modelCache.find(this.model) !== null) {
            return true;
        }
        return this.objTypeList.getResourceProvider().groupReady(Js5Archive.JS5_MODELS, this.model);
    }

    getModel(appearance?: Appearance): Model | null {
        const cache = this.objTypeList.modelCache;
        let model: Model | null = cache.find(this.id);
        if (model === null) {
            model = this.loadModel(this.model);
            if (model === null) {
                return null;
            }
            if (this.resize !== null) {
                model.scale(this.resize[0] / 128, this.resize[1] / 128, this.resize[2] / 128);
            }
            if (this.recolourSource !== null && this.recolourPalette !== null) {
                throw new Error('1286 ' + this.id);
            }
            this.applyMaterials(model);
            cache.put(model, 1, this.id);
        }
        if (appearance === undefined) {
            return model;
        }
        const copy = model.clone();
        appearance.applyRecolours(copy);
        appearance.applyRetextures(copy);
        return copy;
    }

    getModelRT7(renderer: typeof RT7Core, appearance?: Appearance): ModelRT7 | null {
        const cache = this.objTypeList.modelRT7Cache;
        const cached = appearance ? appearance.getCachedObjModel(this.id) : cache.find(this.id);
        if (cached !== null) {
            return cached;
        }
        const model = this.getModel(appearance);
        if (model === null) {
            return null;
        }
        const rendered = new ModelRT7(model, undefined, renderer);
        if (appearance) {
            appearance.cacheObjModel(this.id, rendered);
        } else {
            cache.put(rendered, 1, this.id);
        }
        return rendered;
    }

    isCountModelReady(count: number, appearance?: Appearance): boolean | null | undefined {
        const obj = this.getCountObj(count);
        return obj === null ? null : obj.isModelReady(appearance);
    }

    getCountModelRT7(renderer: typeof RT7Core, count: number, appearance?: Appearance): ModelRT7 | null {
        return this.getCountObj(count)?.getModelRT7(renderer, appearance) ?? null;
    }

    getCountModel(count: number, appearance?: Appearance): Model | null {
        return this.getCountObj(count)?.getModel(appearance) ?? null;
    }

    setupDerivedObject(kind: DerivedObjType, template: ObjType, link: ObjType, action?: string): void {
        this.model = template.model;
        this.zoom2d = template.zoom2d;
        this.angle2d = template.angle2d;
        this.offset2d = template.offset2d;
        this.name = link.name;
        this.members = link.members;
        const appearance = kind === DerivedObjType.CERT ? template : link;
        this.recolourSource = appearance.recolourSource;
        this.recolourDest = appearance.recolourDest;
        this.recolourPalette = appearance.recolourPalette;
        this.retextureSource = appearance.retextureSource;
        this.retextureDest = appearance.retextureDest;
        if (kind === DerivedObjType.CERT) {
            this.cost = link.cost;
            this.stackable = 1;
            return;
        } else if (kind === DerivedObjType.SHARD) {
            this.name = this.shardName;
            this.cost = Math.floor(link.cost / link.shardCount);
            this.stackable = 1;
            this.stockmarket = link.stockmarket;
            this.category = template.category;
            this.groundCursors = template.groundCursors;
            this.inventoryCursors = template.inventoryCursors;
            this.inventoryOps = link.inventoryOps.slice(0);
            this.inventoryOps[0] = LocalisedText.COMBINE[this.languageId];
            this.inventoryOps[4] = action;
            return;
        } else {
            this.cost = 0;
            this.stackable = link.stackable;
        }
        this.wearpos = link.wearpos;
        this.wearpos2 = link.wearpos2;
        this.wearpos3 = link.wearpos3;
        this.maleWear = link.maleWear;
        this.femaleWear = link.femaleWear;
        this.category = link.category;
        this.team = link.team;
        this.groundOps = link.groundOps.slice(0);
        this.inventoryOps = link.inventoryOps.slice(0);
        this.inventoryOps[4] = action;
        this.params = link.params;
    }
}
