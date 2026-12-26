import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import { Capsule } from '../../../../math/primitives/Capsule';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// 858 obf: bootstrap.bdo.b
const field_3628 = 0;
// 858 obf: bootstrap.bdo.a
const field_3629 = 1;
// 858 obf: bootstrap.bdo.d
const field_3630 = 2;
// 858 obf: bootstrap.bdo
export class CombinedLocationSection {
    // 858 obf: bootstrap.bdo._dts
    coord: CoordGrid | undefined;
    // 858 obf: bootstrap.bdo._dtt
    config:
        | {
              method_87: () => number;
              method_1134: (arg0: undefined, arg1: boolean) => boolean;
              getLocWidth: (arg0: number) => number;
              getLocLength: (arg0: number) => number;
              getActive: () => boolean;
          }
        | undefined;
    // 858 obf: bootstrap.bdo._dtu
    shape: unknown;
    // 858 obf: bootstrap.bdo._dtv
    angle: number;
    // 858 obf: bootstrap.bdo._dtw
    field_1114: boolean;
    // 858 obf: bootstrap.bdo._dtx
    field_1115: number;
    // 858 obf: bootstrap.bdo._dtz
    hidden: boolean;
    // 858 obf: bootstrap.bdo._dub
    field_1116: boolean;
    // 858 obf: bootstrap.td._fts
    getNode!: typeof Entity.prototype.getNode;
    // 858 obf: bootstrap.td._ftt
    getParent!: typeof Entity.prototype.getParent;
    // 858 obf: bootstrap.td._ftv
    setParent!: typeof Entity.prototype.setParent;
    // 858 obf: bootstrap.td._ftx
    getEntityType!: typeof Entity.prototype.getEntityType;
    // 858 obf: bootstrap.td._ftz
    getLevel!: typeof Entity.prototype.getLevel;
    // 858 obf: bootstrap.td._fub
    setLevel!: typeof Entity.prototype.setLevel;
    // 858 obf: bootstrap.td._fuc
    method_1094!: typeof Entity.prototype.method_1094;
    // 858 obf: bootstrap.td._fud
    method_1095!: typeof Entity.prototype.method_1095;
    // 858 obf: bootstrap.td._fuf
    getWorld!: typeof Entity.prototype.getWorld;
    // 858 obf: bootstrap.td._fug
    setWorld!: typeof Entity.prototype.setWorld;
    // 858 obf: bootstrap.td._fuh
    method_1096!: typeof Entity.prototype.method_1096;
    // 858 obf: bootstrap.td._fui
    method_1097!: typeof Entity.prototype.method_1097;
    // 858 obf: bootstrap.td._fuj
    getLOD!: typeof Entity.prototype.getLOD;
    // 858 obf: bootstrap.td._fuk
    method_1098!: typeof Entity.prototype.method_1098;
    // 858 obf: bootstrap.td._ful
    method_1099!: typeof Entity.prototype.method_1099;
    // 858 obf: bootstrap.td._fun
    method_1100!: typeof Entity.prototype.method_1100;
    // 858 obf: bootstrap.td._fup
    getAABB!: typeof Entity.prototype.getAABB;
    // 858 obf: bootstrap.td._fuq
    setAABB!: typeof Entity.prototype.setAABB;
    // 858 obf: bootstrap.td._fus
    method_920!: typeof Entity.prototype.method_920;
    // 858 obf: bootstrap.td._fuu
    method_1101!: typeof Entity.prototype.method_1101;
    // 858 obf: bootstrap.td._fuw
    method_1102!: typeof Entity.prototype.method_1102;
    // 858 obf: bootstrap.td._fux
    method_1103!: typeof Entity.prototype.method_1103;
    // 858 obf: bootstrap.td._fuz
    method_1104!: typeof Entity.prototype.method_1104;
    // 858 obf: bootstrap.td._fva
    method_1105!: typeof Entity.prototype.method_1105;
    // 858 obf: bootstrap.td._bdo
    getPosition!: typeof Entity.prototype.getPosition;
    // 858 obf: bootstrap.td.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 858 obf: bootstrap.td._fvc
    getDrawSortMode!: typeof Entity.prototype.getDrawSortMode;
    // 858 obf: bootstrap.td._fve
    method_1106!: typeof Entity.prototype.method_1106;
    // 858 obf: bootstrap.td._it
    method_1107!: typeof Entity.prototype.method_1107;
    // 858 obf: bootstrap.td._fvf
    method_1108!: typeof Entity.prototype.method_1108;
    // 858 obf: bootstrap.td._fvh
    method_1109!: typeof Entity.prototype.method_1109;
    // 858 obf: bootstrap.td._fvj
    method_1110!: typeof Entity.prototype.method_1110;
    // 858 obf: bootstrap.td._fvk
    method_1111!: typeof Entity.prototype.method_1111;
    // 858 obf: bootstrap.td._fvm
    method_1112!: typeof Entity.prototype.method_1112;
    // 858 obf: bootstrap.td._fvo
    method_1113!: typeof Entity.prototype.method_1113;
    // 858 obf: bootstrap.td._fvp
    method_1114!: typeof Entity.prototype.method_1114;
    // 858 obf: bootstrap.td._fvq
    method_1115!: typeof Entity.prototype.method_1115;
    // 858 obf: bootstrap.td._fvr
    method_1116!: typeof Entity.prototype.method_1116;
    // 858 obf: bootstrap.td._fvt
    method_1117!: typeof Entity.prototype.method_1117;
    // 858 obf: bootstrap.td._fvx
    method_1118!: typeof Entity.prototype.method_1118;
    // 858 obf: bootstrap.td._fvy
    method_1119!: typeof Entity.prototype.method_1119;
    // 858 obf: bootstrap.td._fvz
    method_1120!: typeof Entity.prototype.method_1120;
    // 858 obf: bootstrap.td._fwb
    method_1121!: typeof Entity.prototype.method_1121;
    // 858 obf: bootstrap.td._fwc
    getOverlayHeight!: typeof Entity.prototype.getOverlayHeight;
    // 858 obf: bootstrap.td._jf
    method_1122!: typeof Entity.prototype.method_1122;
    // 858 obf: bootstrap.td._fwd
    method_1123!: typeof Entity.prototype.method_1123;
    // 858 obf: bootstrap.td._fwf
    method_1124!: typeof Entity.prototype.method_1124;
    // 858 obf: bootstrap.td._fwh
    method_1093!: typeof Entity.prototype.method_1093;
    // 858 obf: bootstrap.td._fwi
    method_1092!: typeof Entity.prototype.method_1092;
    // 858 obf: bootstrap.td.node
    node!: {
        getAABB: () => { getHeight: () => number };
        setAABB: (arg0: Float32Array<ArrayBufferLike>) => void;
        getTranslation: (arg0: unknown) => void;
        getWorldTranslation: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 858 obf: bootstrap.td.parent
    parent!: { method_1100: unknown } | null;
    // 858 obf: bootstrap.td._fta
    entityType!: number;
    // 858 obf: bootstrap.td._ftb
    field_1099!: number;
    // 858 obf: bootstrap.td._ftd
    field_1100: { field_1101: unknown; field_1102: unknown }[] | undefined;
    // 858 obf: bootstrap.td.level
    level!: number;
    // 858 obf: bootstrap.td._fsd
    field_1103: unknown;
    // 858 obf: bootstrap.td._clq
    world!: {
        method_1125: () => { isLinkBelow: (arg0: number, arg1: number) => boolean };
        getHeightMap: () => { method_1126: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 858 obf: bootstrap.td._fte
    field_1104!: number;
    // 858 obf: bootstrap.td._ftf
    field_1105!: number;
    // 858 obf: bootstrap.td._ftg
    field_1106!: boolean;
    // 858 obf: bootstrap.td._fti
    field_1107: unknown;
    // 858 obf: bootstrap.td._ftk
    field_1108!: boolean;
    // 858 obf: bootstrap.td._ftm
    field_1109!: number;
    // 858 obf: bootstrap.td._fvg
    field_1110: unknown;
    // 858 obf: bootstrap.td._fto
    field_1111!: boolean;
    // 858 obf: bootstrap.td._ftq
    field_1112!: boolean;
    // 858 obf: bootstrap.td._ftr
    field_1113!: boolean;

    // 858 obf: bootstrap.bdo.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: unknown,
        arg5: unknown,
        arg6: unknown,
        arg7: unknown,
        arg8: number,
        arg9: boolean,
        arg10: number,
        arg11: unknown
    );
    // 858 obf: bootstrap.bdo.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: unknown,
        arg5: unknown,
        arg6: typeof CombinedLocationSection.prototype.config,
        arg7: unknown,
        arg8: number,
        arg9: boolean,
        arg10: number,
        arg11?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg11 === undefined) {
            throw new Error('965 ');
        }
        this.coord = undefined;
        this.config = undefined;
        this.shape = undefined;
        this.angle = 0;
        this.field_1114 = false;
        this.field_1115 = 0;
        this.hidden = false;
        this.field_1116 = false;
        BrowserRuntime.method_15(this, Entity, arg0, arg1, arg2, EntityType.COMBINEDLOCATIONSECTION, arg3);
        this.config = arg6;
        this.shape = arg7;
        this.angle = arg8;
        this.field_1114 = arg9;
        this.field_1115 = arg10;
        this.coord = new (CoordGrid as (new (arg0: number, arg1: typeof arg4, arg2: typeof arg5) => CoordGrid) & typeof CoordGrid)(
            arg3,
            arg4,
            arg5
        );
        this.setAABB(arg11);
        this.method_1103(new Capsule({ empty: true }));
    }

    // 858 obf: bootstrap.bdo._bfv
    getID(): number {
        return this.config!.method_87();
    }

    // 858 obf: bootstrap.bdo._duc
    getConfig(): unknown {
        return this.config;
    }

    // 858 obf: bootstrap.bdo._dud
    method_1129(): unknown {
        return this.config;
    }

    // 858 obf: bootstrap.bdo._due
    getCoord(): CoordGrid | undefined {
        return this.coord;
    }

    // 858 obf: bootstrap.bdo.hide
    hide(): void {
        this.hidden = true;
        this.method_1133(field_3630);
    }

    // 858 obf: bootstrap.bdo._dug
    unhide(): void {
        this.hidden = false;
        this.method_1133(field_3629);
    }

    // 858 obf: bootstrap.bdo._duh
    method_1130(): void {
        this.field_1116 = true;
        this.method_1133(field_3630);
    }

    // 858 obf: bootstrap.bdo._dui
    method_1131(): void {
        this.field_1116 = false;
        this.method_1133(field_3629);
    }

    // 858 obf: bootstrap.bdo._duj
    isDynamic(): boolean {
        return false;
    }

    // 858 obf: bootstrap.bdo._cal
    isHidden(): boolean {
        return this.hidden;
    }

    // 858 obf: bootstrap.bdo._dul
    method_1132(): boolean {
        return this.field_1116;
    }

    // 858 obf: bootstrap.bdo._dum
    method_1133(arg0: number): boolean {
        if (arg0 === field_3628) {
            return true;
        }
        if (!(this.config!.method_1134 as (arg0: unknown, arg1: boolean) => unknown)(this.shape, this.field_1114)) {
            return true;
        }
        let var1: ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => void) | undefined = undefined;
        if (arg0 === field_3629) {
            var1 = (
                this.getWorld() as {
                    getHeightMap: () => {
                        method_1135:
                            | ((arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown)
                            | undefined;
                    };
                }
            ).getHeightMap().method_1135;
        } else if (arg0 === field_3630) {
            var1 = (
                this.getWorld() as {
                    getHeightMap: () => {
                        method_1136:
                            | ((arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown)
                            | undefined;
                    };
                }
            ).getHeightMap().method_1136;
        }

        var1!(
            this.method_1115(),
            this.coord!.x,
            this.coord!.z,
            this.config!.getLocWidth(this.angle),
            this.config!.getLocLength(this.angle),
            this.field_1115
        );
        return true;
    }

    // 858 obf: bootstrap.bdo._ir
    method_806(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void;
    method_806(this: CombinedLocationSection, arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        if (this.method_1108(arg0)) {
            if (!this.hidden && this.config!.getActive()) {
                const var1 = this.method_1102();
                const var2 = (this.getWorld() as { method_1137: () => unknown }).method_1137();
                const var3 = (
                    this.getNode() as {
                        getWorldBoundingBox: () => {
                            testVisibility: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        };
                    }
                )
                    .getWorldBoundingBox()
                    .testVisibility(arg3, arg2, (var2 as { width: unknown }).width, (var2 as { height: unknown }).height, var1);
                (this.method_1105 as ((arg0: typeof var3) => void) & typeof this.method_1105)(var3);
                if (var3) {
                    (this.getWorld() as { method_1138: (arg0: CombinedLocationSection) => void }).method_1138(this);
                }
            }
        }
    }

    // 858 obf: bootstrap.bdo._il
    mainDraw(): void {}
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_9', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
