import { BrowserRuntime } from '../../../core/platform/BrowserRuntime';

import { SoundInstanceState } from '../../../audio/SoundInstanceState';
import { MapConstants } from '../../../constants/MapConstants';
import { SoundSystem } from '../audio/SoundSystem';
import { LODLevel } from '../lod/LODLevel';
import { EntityBase } from './EntityBase';

// 858 obf: bootstrap.td
export interface Entity {
    // 858 obf: bootstrap.td._fts
    getNode(): unknown;

    // 858 obf: bootstrap.td._ftt
    getParent(): unknown;

    // 858 obf: bootstrap.td._ftv
    setParent(arg0: unknown): void;

    // 858 obf: bootstrap.td._ftx
    getEntityType(): number;

    // 858 obf: bootstrap.td._ftz
    getLevel(): number;

    // 858 obf: bootstrap.td._fub
    setLevel(arg0: number): void;

    // 858 obf: bootstrap.td._fuc
    method_1094(): unknown;

    // 858 obf: bootstrap.td._fud
    method_1095(arg0: unknown): void;

    // 858 obf: bootstrap.td._fuf
    getWorld(): unknown;

    // 858 obf: bootstrap.td._fug
    setWorld(arg0: unknown): void;

    // 858 obf: bootstrap.td._fuh
    method_1096(): number;

    // 858 obf: bootstrap.td._fui
    method_1097(arg0: number): void;

    // 858 obf: bootstrap.td._fuj
    getLOD(): number;

    // 858 obf: bootstrap.td._fuk
    method_1098(arg0: number): void;

    // 858 obf: bootstrap.td._ful
    method_1099(): boolean;

    // 858 obf: bootstrap.td._fun
    method_1100(arg0: number): void;

    // 858 obf: bootstrap.td._fup
    getAABB(): { getHeight: () => number };

    // 858 obf: bootstrap.td._fuq
    setAABB(arg0: unknown): void;

    // 858 obf: bootstrap.td._fus
    method_920(): boolean;

    // 858 obf: bootstrap.td._fuu
    method_1101(arg0: boolean): void;

    // 858 obf: bootstrap.td._fuw
    method_1102(): unknown;

    // 858 obf: bootstrap.td._fux
    method_1103(arg0: unknown): void;

    // 858 obf: bootstrap.td._fuz
    method_1104(): boolean;

    // 858 obf: bootstrap.td._fva
    method_1105(arg0: boolean): void;

    // 858 obf: bootstrap.td._bdo
    getPosition(arg0: unknown): void;

    // 858 obf: bootstrap.td.getWorldPosition
    getWorldPosition(): Float32Array | Float64Array | number[];

    // 858 obf: bootstrap.td._fvc
    getDrawSortMode(): number;

    // 858 obf: bootstrap.td._fve
    method_1106(arg0: number): void;

    // 858 obf: bootstrap.td._it
    method_1107(): void;

    // 858 obf: bootstrap.td._ir
    method_806(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void;

    // 858 obf: bootstrap.td._fvf
    method_1108(arg0: unknown): boolean;

    // 858 obf: bootstrap.td._fvh
    method_1109(): boolean;

    // 858 obf: bootstrap.td._fvj
    method_1110(arg0: boolean): void;

    // 858 obf: bootstrap.td._fvk
    method_1111(): boolean;

    // 858 obf: bootstrap.td._fvm
    method_1112(arg0: boolean): void;

    // 858 obf: bootstrap.td._fvo
    method_1113(): boolean;

    // 858 obf: bootstrap.td._fvp
    method_1114(arg0: boolean): void;

    // 858 obf: bootstrap.td._fvq
    method_1115(arg0?: number, arg1?: number): number;

    // 858 obf: bootstrap.td._fvr
    method_1116(arg0: Float32Array, arg1: unknown): number;

    // 858 obf: bootstrap.td._fvt
    method_1117(arg0: number, arg1: number, arg2: unknown): number;

    // 858 obf: bootstrap.td._fvx
    method_1118(arg0: number, arg1: number, arg2: unknown): number;

    // 858 obf: bootstrap.td._fvy
    method_1119(arg0: Float32Array): number;

    // 858 obf: bootstrap.td._fvz
    method_1120(arg0: number, arg1: number): number;

    // 858 obf: bootstrap.td._fwb
    method_1121(arg0: number, arg1: number): number;

    // 858 obf: bootstrap.td._fwc
    getOverlayHeight(): number;

    // 858 obf: bootstrap.td._jf
    method_1122(): undefined;

    // 858 obf: bootstrap.td._fwd
    method_1123(): undefined;

    // 858 obf: bootstrap.td._fwf
    method_1124(): undefined;

    // 858 obf: bootstrap.td._fwh
    method_1093(arg0: unknown): boolean;

    // 858 obf: bootstrap.td._fwi
    method_1092(arg0: unknown, arg1: unknown): undefined;
    // 858 obf: bootstrap.td.node
    node: {
        getAABB: () => { getHeight: () => number };
        setAABB: (arg0: Float32Array<ArrayBufferLike>) => void;
        getTranslation: (arg0: unknown) => void;
        getWorldTranslation: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 858 obf: bootstrap.td.parent
    parent: { method_1100: unknown } | null;
    // 858 obf: bootstrap.td._fta
    entityType: number;
    // 858 obf: bootstrap.td._ftb
    field_1099: number;
    // 858 obf: bootstrap.td._ftd
    field_1100: { field_1101: unknown; field_1102: unknown }[] | undefined;
    // 858 obf: bootstrap.td.level
    level: number;
    // 858 obf: bootstrap.td._fsd
    field_1103: unknown;
    // 858 obf: bootstrap.td._clq
    world: {
        method_1125: () => { isLinkBelow: (arg0: number, arg1: number) => boolean };
        getHeightMap: () => { method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 858 obf: bootstrap.td._fte
    field_1104: number;
    // 858 obf: bootstrap.td._ftf
    field_1105: number;
    // 858 obf: bootstrap.td._ftg
    field_1106: boolean;
    // 858 obf: bootstrap.td._fti
    field_1107: unknown;
    // 858 obf: bootstrap.td._ftk
    field_1108: boolean;
    // 858 obf: bootstrap.td._ftm
    field_1109: number;
    // 858 obf: bootstrap.td._fvg
    field_1110: unknown;
    // 858 obf: bootstrap.td._fto
    field_1111: boolean;
    // 858 obf: bootstrap.td._ftq
    field_1112: boolean;
    // 858 obf: bootstrap.td._ftr
    field_1113: boolean;
}

// 858 obf: bootstrap.td

// 858 obf: bootstrap.td.a
const field_3627 = new Float32Array(3);

// 858 obf: bootstrap.td.<init>
// 858 obf: bootstrap.td
export const Entity = function EntityInitializer(
    this: Entity,
    arg0: unknown,
    arg1: unknown,
    arg2: unknown,
    arg3: number,
    arg4: number
): void {
    this.node = null;
    this.parent = null;
    this.entityType = -1;
    this.field_1099 = 0;
    this.field_1100 = undefined;
    this.level = -1;
    this.field_1103;
    this.world = null;
    this.field_1104 = LODLevel.NONE;
    this.field_1105 = LODLevel.NONE;
    this.field_1106 = false;
    this.field_1107 = undefined;
    this.field_1108 = false;
    this.field_1109 = 0;
    this.field_1110;
    this.field_1111 = false;
    this.field_1112 = false;
    this.field_1113 = true;
    if (arg0 !== undefined && arg1 !== undefined && arg2 !== undefined && arg3 !== undefined) {
        this.node = arg0 as {
            getAABB: () => { getHeight: () => number };
            setAABB: (arg0: unknown) => void;
            getTranslation: (arg0: unknown) => void;
            getWorldTranslation: () => Float32Array<ArrayBufferLike>;
        } | null;
        this.parent = arg1 as { method_1100: unknown } | null;
        this.world = arg2 as {
            method_1125: () => { isLinkBelow: (arg0: number, arg1: number) => boolean };
            getHeightMap: () => { method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
        } | null;
        this.entityType = arg3;
        this.level = arg4;
    } else {
        throw new Error('1052 ');
    }
    BrowserRuntime.method_15(this, EntityBase);
} as {
    // 858 obf: bootstrap.td.<init>
    new (arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number): Entity;

    // 858 obf: bootstrap.td.<init>
    (this: Entity, arg0: unknown, arg1: unknown, arg2: unknown, arg3: number, arg4: number): void;
    // 858 obf: bootstrap.td.prototype
    prototype: Pick<
        Entity,
        | 'getNode'
        | 'getParent'
        | 'setParent'
        | 'getEntityType'
        | 'getLevel'
        | 'setLevel'
        | 'method_1094'
        | 'method_1095'
        | 'getWorld'
        | 'setWorld'
        | 'method_1096'
        | 'method_1097'
        | 'getLOD'
        | 'method_1098'
        | 'method_1099'
        | 'method_1100'
        | 'getAABB'
        | 'setAABB'
        | 'method_920'
        | 'method_1101'
        | 'method_1102'
        | 'method_1103'
        | 'method_1104'
        | 'method_1105'
        | 'getPosition'
        | 'getWorldPosition'
        | 'getDrawSortMode'
        | 'method_1106'
        | 'method_1107'
        | 'method_806'
        | 'method_1108'
        | 'method_1109'
        | 'method_1110'
        | 'method_1111'
        | 'method_1112'
        | 'method_1113'
        | 'method_1114'
        | 'method_1115'
        | 'method_1116'
        | 'method_1117'
        | 'method_1118'
        | 'method_1119'
        | 'method_1120'
        | 'method_1121'
        | 'getOverlayHeight'
        | 'method_1122'
        | 'method_1123'
        | 'method_1124'
        | 'method_1093'
        | 'method_1092'
    >;
};
BrowserRuntime.method_14(EntityBase, Entity);
// 858 obf: bootstrap.td
class EntityMethods {
    // 858 obf: bootstrap.td._fts
    getNode(this: Entity): unknown {
        return this.node;
    }

    // 858 obf: bootstrap.td._ftt
    getParent(this: Entity): unknown {
        return this.parent;
    }

    // 858 obf: bootstrap.td._ftv
    setParent(this: Entity, arg0: unknown): void {
        this.parent = arg0 as { method_1100: unknown } | null;
    }

    // 858 obf: bootstrap.td._ftx
    getEntityType(this: Entity): number {
        return this.entityType;
    }

    // 858 obf: bootstrap.td._ftz
    getLevel(this: Entity): number {
        return this.level;
    }

    // 858 obf: bootstrap.td._fub
    setLevel(this: Entity, arg0: number): void {
        this.level = arg0;
    }

    // 858 obf: bootstrap.td._fuc
    method_1094(this: Entity): unknown {
        return this.field_1103;
    }

    // 858 obf: bootstrap.td._fud
    method_1095(this: Entity, arg0: number | null | undefined): void {
        this.field_1103 = arg0;
    }

    // 858 obf: bootstrap.td._fuf
    getWorld(this: Entity): unknown {
        return this.world;
    }

    // 858 obf: bootstrap.td._fug
    setWorld(this: Entity, arg0: unknown): void {
        this.world = arg0 as {
            method_1125: () => { isLinkBelow: (arg0: number, arg1: number) => boolean };
            getHeightMap: () => { method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
        } | null;
    }

    // 858 obf: bootstrap.td._fuh
    method_1096(this: Entity): number {
        return this.field_1104;
    }

    // 858 obf: bootstrap.td._fui
    method_1097(this: Entity, arg0: number): void {
        this.field_1104 = arg0;
    }

    // 858 obf: bootstrap.td._fuj
    getLOD(this: Entity): number {
        return this.field_1105;
    }

    // 858 obf: bootstrap.td._fuk
    method_1098(this: Entity, arg0: number): void {
        this.field_1105 = arg0;
    }

    // 858 obf: bootstrap.td._ful
    method_1099(this: Entity): boolean {
        return this.field_1105 === this.field_1104;
    }

    // 858 obf: bootstrap.td._fun
    method_1100(this: Entity, arg0: number): void {
        this.field_1104 += arg0;
        if (this.field_1104 > LODLevel.NONE) {
            this.field_1104 = LODLevel.NONE;
        }
        if (this.parent !== null && this.parent.method_1100 !== undefined) {
            (this.parent.method_1100 as ((arg0: number) => void) & typeof this.parent.method_1100)(arg0);
        }
    }

    // 858 obf: bootstrap.td._fup
    getAABB(this: Entity): { getHeight: () => number } {
        return this.node!.getAABB();
    }

    // 858 obf: bootstrap.td._fuq
    setAABB(this: Entity, arg0: Float32Array): void {
        this.node!.setAABB(arg0);
    }

    // 858 obf: bootstrap.td._fus
    method_920(this: Entity): boolean {
        return this.field_1106;
    }

    // 858 obf: bootstrap.td._fuu
    method_1101(this: Entity, arg0: boolean): void {
        this.field_1106 = arg0;
    }

    // 858 obf: bootstrap.td._fuw
    method_1102(this: Entity): unknown {
        return this.field_1107;
    }

    // 858 obf: bootstrap.td._fux
    method_1103(this: Entity, arg0: unknown): void {
        this.field_1107 = arg0;
    }

    // 858 obf: bootstrap.td._fuz
    method_1104(this: Entity): boolean {
        return this.field_1108;
    }

    // 858 obf: bootstrap.td._fva
    method_1105(this: Entity, arg0: boolean): void {
        this.field_1108 = arg0;
    }

    // 858 obf: bootstrap.td._bdo
    getPosition(this: Entity, arg0: Float32Array): void {
        this.node!.getTranslation(arg0);
    }

    // 858 obf: bootstrap.td.getWorldPosition
    getWorldPosition(this: Entity): unknown {
        return this.node!.getWorldTranslation();
    }

    // 858 obf: bootstrap.td._fvc
    getDrawSortMode(this: Entity): number {
        return this.field_1109;
    }

    // 858 obf: bootstrap.td._fve
    method_1106(this: Entity, arg0: number): void {
        this.field_1109 = arg0;
    }

    // 858 obf: bootstrap.td._it
    method_1107(): void {}

    // 858 obf: bootstrap.td._ir
    method_806(arg0?: unknown, arg1?: unknown, arg2?: unknown, arg3?: unknown, arg4?: unknown): void {}

    // 858 obf: bootstrap.td._fvf
    method_1108(this: Entity, arg0: unknown): boolean {
        if (this.field_1110 === arg0) {
            return false;
        }
        this.field_1110 = arg0;
        return true;
    }

    // 858 obf: bootstrap.td._fvh
    method_1109(this: Entity): boolean {
        return this.field_1111;
    }

    // 858 obf: bootstrap.td._fvj
    method_1110(this: Entity, arg0: boolean): void {
        this.field_1111 = arg0;
    }

    // 858 obf: bootstrap.td._fvk
    method_1111(this: Entity): boolean {
        return this.field_1112;
    }

    // 858 obf: bootstrap.td._fvm
    method_1112(this: Entity, arg0: boolean): void {
        this.field_1112 = arg0;
    }

    // 858 obf: bootstrap.td._fvo
    method_1113(this: Entity): boolean {
        return this.field_1113;
    }

    // 858 obf: bootstrap.td._fvp
    method_1114(this: Entity, arg0: boolean): void {
        this.field_1113 = arg0;
    }

    // 858 obf: bootstrap.td._fvq
    method_1115(this: Entity, arg0?: number, arg1?: number): number {
        if (arg0 === undefined && arg1 === undefined) {
            const var1 = this.node!.getWorldTranslation();
            arg0 = var1[0];
            arg1 = var1[2];
        }
        let var2 = this.level;
        if (this.world !== null && this.world.method_1125().isLinkBelow(Math.floor(arg0! / MapConstants.FINE_PER_TILE), Math.floor(arg1! / MapConstants.FINE_PER_TILE))) {
            var2++;
        }
        return var2;
    }

    // 858 obf: bootstrap.td._fvr
    method_1116(this: Entity, arg0: Float32Array, arg1: boolean): number {
        const var1 = this.method_1115(arg0[0], arg0[2]);
        if (this.world === null) {
            return -1;
        } else {
            return this.world.getHeightMap().method_1126(var1, arg0[0], arg0[2], true, arg1);
        }
    }

    // 858 obf: bootstrap.td._fvt
    method_1117(this: Entity, arg0: number, arg1: number, arg2: boolean): number {
        const var1 = this.node!.getWorldTranslation();
        field_3627[0] = var1[0] + arg0;
        field_3627[1] = var1[1];
        field_3627[2] = var1[2] + arg1;
        return this.method_1116(field_3627, arg2) - field_3627[1];
    }

    // 858 obf: bootstrap.td._fvx
    method_1118(this: Entity, arg0: number, arg1: number, arg2: boolean): number {
        const var1 = this.node!.getWorldTranslation();
        field_3627[0] = var1[0] + arg0;
        field_3627[2] = var1[2] + arg1;
        return this.method_1116(field_3627, arg2);
    }

    // 858 obf: bootstrap.td._fvy
    method_1119(this: Entity, arg0: Float32Array): number {
        const var1 = this.method_1115(arg0[0], arg0[2]);
        if (var1 + 1 < MapConstants.LEVELS) {
            if (this.world === null) {
                return -1;
            } else {
                return (this.world.getHeightMap().method_1126 as (arg0: number, arg1: number, arg2: number, arg3: boolean) => number)(
                    var1,
                    arg0[0],
                    arg0[2],
                    true
                );
            }
        } else {
            return -1;
        }
    }

    // 858 obf: bootstrap.td._fvz
    method_1120(this: Entity, arg0: number, arg1: number): number {
        const var1 = this.node!.getWorldTranslation();
        field_3627[0] = var1[0] + arg0;
        field_3627[1] = var1[1];
        field_3627[2] = var1[2] + arg1;
        let var2 = this.method_1119(field_3627);
        if (var2 !== -1) {
            var2 -= field_3627[1];
        }
        return var2;
    }

    // 858 obf: bootstrap.td._fwb
    method_1121(this: Entity, arg0: number, arg1: number): number {
        const var1 = this.node!.getWorldTranslation();
        field_3627[0] = var1[0] + arg0;
        field_3627[2] = var1[2] + arg1;
        return this.method_1119(field_3627);
    }

    // 858 obf: bootstrap.td._fwc
    getOverlayHeight(this: Entity): number {
        const var1 = this.getAABB();
        if (var1 !== undefined) {
            return var1.getHeight();
        } else {
            return 0;
        }
    }

    // 858 obf: bootstrap.td._jf
    method_1122(): undefined {
        return undefined;
    }

    // 858 obf: bootstrap.td._fwd
    method_1123(this: Entity): undefined {
        if (this.field_1099 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_1100!.length; var1++) {
            const var2 = this.field_1100![var1];
            if (var2.field_1101 !== undefined) {
                (var2.field_1101 as { method_741: () => void }).method_741();
                (SoundSystem.method_1080 as ((arg0: {} | null) => void) & typeof SoundSystem.method_1080)(var2.field_1101);
            }
        }
        this.field_1100 = undefined;
        this.field_1099 = 0;
    }

    // 858 obf: bootstrap.td._fwf
    method_1124(this: Entity): undefined {
        if (this.field_1099 === 0) {
            return;
        }
        for (let var1 = 0; var1 < this.field_1100!.length; var1++) {
            let var2 = true;
            const var3 = this.field_1100![var1];
            if (var3.field_1101 !== undefined) {
                var2 = false;
                (var3.field_1101 as { updateData: () => void }).updateData();
                const var4 = (var3.field_1101 as { method_921: () => number }).method_921();
                if (var4 === SoundInstanceState.field_803) {
                    var2 = true;
                    (SoundSystem.method_1080 as ((arg0: {} | null) => void) & typeof SoundSystem.method_1080)(var3.field_1101);
                } else if (var4 === SoundInstanceState.READY) {
                    (
                        SoundSystem.method_1074 as ((arg0: {} | null) => ReturnType<typeof SoundSystem.method_1074>) &
                            typeof SoundSystem.method_1074
                    )(var3.field_1101);
                }

                if (var2) {
                    this.field_1100![var1].field_1101 = undefined;
                    this.field_1099--;
                }
            }
        }
    }

    // 858 obf: bootstrap.td._fwh
    method_1093(this: Entity, arg0: unknown): boolean {
        if (this.field_1099 === 0) {
            return false;
        }
        for (let var1 = 0; var1 < this.field_1100!.length; var1++) {
            if (this.field_1100![var1].field_1101 !== undefined && this.field_1100![var1].field_1102 === arg0) {
                return true;
            }
        }
        return false;
    }

    // 858 obf: bootstrap.td._fwi
    method_1092(this: Entity, arg0: unknown, arg1: unknown): undefined {
        if (this.field_1100 === undefined) {
            this.field_1100 = [
                {
                    field_1101: arg0,
                    field_1102: arg1
                }
            ];
            this.field_1099 = 1;
            return;
        }
        for (let var1 = 0; var1 < this.field_1100.length; var1++) {
            const var2 = this.field_1100[var1];
            if (var2.field_1101 === undefined) {
                var2.field_1101 = arg0;
                var2.field_1102 = arg1;
                this.field_1099++;
                return;
            }
        }
        this.field_1100.push({
            field_1101: arg0,
            field_1102: arg1
        });
        this.field_1099++;
    }
    static {
        for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(this.prototype))) {
            if (key !== 'constructor') Object.defineProperty(Entity.prototype, key, { ...descriptor, enumerable: true });
        }
    }
}
