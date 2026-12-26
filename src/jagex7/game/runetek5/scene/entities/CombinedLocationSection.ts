import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import { Capsule } from '../../../../math/primitives/Capsule';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// 789 obf: bootstrap.bnj.b
const field_5885 = 0;
// 789 obf: bootstrap.bnj.a
const field_5886 = 1;
// 789 obf: bootstrap.bnj.d
const field_5887 = 2;
// 789 obf: bootstrap.bnj
export class CombinedLocationSection {
    // 789 obf: bootstrap.bnj._duh
    field_2218: CoordGrid | undefined;
    // 789 obf: bootstrap.bnj._dui
    field_2010:
        | {
              method_741: () => number;
              method_2711: (arg0: undefined, arg1: boolean) => boolean;
              method_1940: (arg0: number) => number;
              method_1941: (arg0: number) => number;
          }
        | undefined;
    // 789 obf: bootstrap.bnj._duk
    field_2011: unknown;
    // 789 obf: bootstrap.bnj._dum
    angle: number;
    // 789 obf: bootstrap.bnj._duo
    field_3268: boolean;
    // 789 obf: bootstrap.bnj._dur
    field_3269: number;
    // 789 obf: bootstrap.bnj._dus
    hidden: boolean;
    // 789 obf: bootstrap.bnj._dut
    field_3270: boolean;
    // 789 obf: bootstrap.lc._fsp
    method_1266!: typeof Entity.prototype.method_1266;
    // 789 obf: bootstrap.lc._fsr
    method_435!: typeof Entity.prototype.method_435;
    // 789 obf: bootstrap.lc._fss
    method_1392!: typeof Entity.prototype.method_1392;
    // 789 obf: bootstrap.lc._fsu
    method_165!: typeof Entity.prototype.method_165;
    // 789 obf: bootstrap.lc._fsv
    method_1393!: typeof Entity.prototype.method_1393;
    // 789 obf: bootstrap.lc._fsx
    method_1394!: typeof Entity.prototype.method_1394;
    // 789 obf: bootstrap.lc._fsy
    method_1395!: typeof Entity.prototype.method_1395;
    // 789 obf: bootstrap.lc._fsz
    method_1396!: typeof Entity.prototype.method_1396;
    // 789 obf: bootstrap.lc._ftb
    method_1397!: typeof Entity.prototype.method_1397;
    // 789 obf: bootstrap.lc._ftd
    method_1398!: typeof Entity.prototype.method_1398;
    // 789 obf: bootstrap.lc._ftf
    method_1399!: typeof Entity.prototype.method_1399;
    // 789 obf: bootstrap.lc._fth
    method_1400!: typeof Entity.prototype.method_1400;
    // 789 obf: bootstrap.lc._fti
    method_1401!: typeof Entity.prototype.method_1401;
    // 789 obf: bootstrap.lc._ftk
    method_1402!: typeof Entity.prototype.method_1402;
    // 789 obf: bootstrap.lc._ftm
    method_1403!: typeof Entity.prototype.method_1403;
    // 789 obf: bootstrap.lc._fto
    method_1404!: typeof Entity.prototype.method_1404;
    // 789 obf: bootstrap.lc._ftq
    method_1005!: typeof Entity.prototype.method_1005;
    // 789 obf: bootstrap.lc._fts
    method_1405!: typeof Entity.prototype.method_1405;
    // 789 obf: bootstrap.lc._ftt
    method_1391!: typeof Entity.prototype.method_1391;
    // 789 obf: bootstrap.lc._ftu
    method_1406!: typeof Entity.prototype.method_1406;
    // 789 obf: bootstrap.lc._ftw
    method_1407!: typeof Entity.prototype.method_1407;
    // 789 obf: bootstrap.lc._ftx
    method_1408!: typeof Entity.prototype.method_1408;
    // 789 obf: bootstrap.lc._ftz
    method_1409!: typeof Entity.prototype.method_1409;
    // 789 obf: bootstrap.lc._fua
    method_1410!: typeof Entity.prototype.method_1410;
    // 789 obf: bootstrap.lc._bct
    method_573!: typeof Entity.prototype.method_573;
    // 789 obf: bootstrap.lc.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 789 obf: bootstrap.lc._fuc
    method_1411!: typeof Entity.prototype.method_1411;
    // 789 obf: bootstrap.lc._fue
    method_1412!: typeof Entity.prototype.method_1412;
    // 789 obf: bootstrap.lc._ja
    method_1413!: typeof Entity.prototype.method_1413;
    // 789 obf: bootstrap.lc._fuf
    method_1415!: typeof Entity.prototype.method_1415;
    // 789 obf: bootstrap.lc._fui
    method_1416!: typeof Entity.prototype.method_1416;
    // 789 obf: bootstrap.lc._fuk
    method_1417!: typeof Entity.prototype.method_1417;
    // 789 obf: bootstrap.lc._fum
    method_1418!: typeof Entity.prototype.method_1418;
    // 789 obf: bootstrap.lc._fun
    method_1419!: typeof Entity.prototype.method_1419;
    // 789 obf: bootstrap.lc._fup
    method_1420!: typeof Entity.prototype.method_1420;
    // 789 obf: bootstrap.lc._fut
    method_1421!: typeof Entity.prototype.method_1421;
    // 789 obf: bootstrap.lc._fuu
    method_1422!: typeof Entity.prototype.method_1422;
    // 789 obf: bootstrap.lc._fuw
    method_1423!: typeof Entity.prototype.method_1423;
    // 789 obf: bootstrap.lc._fux
    method_1424!: typeof Entity.prototype.method_1424;
    // 789 obf: bootstrap.lc._fvd
    method_1425!: typeof Entity.prototype.method_1425;
    // 789 obf: bootstrap.lc._fvf
    method_1426!: typeof Entity.prototype.method_1426;
    // 789 obf: bootstrap.lc._fvh
    method_1427!: typeof Entity.prototype.method_1427;
    // 789 obf: bootstrap.lc._fvj
    method_1428!: typeof Entity.prototype.method_1428;
    // 789 obf: bootstrap.lc._fvl
    method_1429!: typeof Entity.prototype.method_1429;
    // 789 obf: bootstrap.lc._jk
    method_1430!: typeof Entity.prototype.method_1430;
    // 789 obf: bootstrap.lc._fvn
    method_1431!: typeof Entity.prototype.method_1431;
    // 789 obf: bootstrap.lc._fvp
    method_1432!: typeof Entity.prototype.method_1432;
    // 789 obf: bootstrap.lc._fvr
    method_1433!: typeof Entity.prototype.method_1433;
    // 789 obf: bootstrap.lc._fvt
    method_1434!: typeof Entity.prototype.method_1434;
    // 789 obf: bootstrap.lc.node
    node!: {
        method_1005: () => { getHeight: () => number };
        method_1405: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_422: (arg0: unknown) => void;
        method_1435: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 789 obf: bootstrap.lc.parent
    parent!: { method_1404: unknown } | null;
    // 789 obf: bootstrap.lc._frx
    field_235!: number;
    // 789 obf: bootstrap.lc._fry
    field_1407!: number;
    // 789 obf: bootstrap.lc._frz
    field_1408: { field_1409: unknown; field_1410: unknown }[] | undefined;
    // 789 obf: bootstrap.lc.level
    level!: number;
    // 789 obf: bootstrap.lc._fqy
    field_1411: unknown;
    // 789 obf: bootstrap.lc._ctl
    world!: {
        method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean };
        method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 789 obf: bootstrap.lc._fsa
    field_1412!: number;
    // 789 obf: bootstrap.lc._fsb
    field_1413!: number;
    // 789 obf: bootstrap.lc._fsd
    field_1414!: boolean;
    // 789 obf: bootstrap.lc._fse
    field_1415: unknown;
    // 789 obf: bootstrap.lc._fsf
    field_1416!: boolean;
    // 789 obf: bootstrap.lc._fsh
    field_1417!: number;
    // 789 obf: bootstrap.lc._fuh
    field_1418: unknown;
    // 789 obf: bootstrap.lc._fsj
    field_1419!: boolean;
    // 789 obf: bootstrap.lc._fsl
    field_1420!: boolean;
    // 789 obf: bootstrap.lc._fsn
    field_1421!: boolean;

    // 789 obf: bootstrap.bnj.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6: unknown,
        arg7: unknown,
        arg8: number,
        arg9: boolean,
        arg10: number,
        arg11: unknown
    );
    // 789 obf: bootstrap.bnj.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6:
            | {
                  method_741: () => number;
                  method_2711: (arg0: undefined, arg1: boolean) => boolean;
                  method_1940: (arg0: number) => number;
                  method_1941: (arg0: number) => number;
              }
            | undefined,
        arg7: unknown,
        arg8: number,
        arg9: boolean,
        arg10: number,
        arg11?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg11 === undefined) {
            throw new Error('541 ');
        }
        this.field_2218 = undefined;
        this.field_2010 = undefined;
        this.field_2011 = undefined;
        this.angle = 0;
        this.field_3268 = false;
        this.field_3269 = 0;
        this.hidden = false;
        this.field_3270 = false;
        BrowserRuntime.method_36(this, Entity, arg0, arg1, arg2, EntityType.field_1673, arg3);
        this.field_2010 = arg6;
        this.field_2011 = arg7;
        this.angle = arg8;
        this.field_3268 = arg9;
        this.field_3269 = arg10;
        this.field_2218 = new CoordGrid(arg3, arg4, arg5);
        this.method_1405(arg11);
        this.method_1408(new Capsule({ empty: true }));
    }

    // 789 obf: bootstrap.bnj._ber
    getID(): number {
        return this.field_2010!.method_741();
    }

    // 789 obf: bootstrap.bnj._duu
    method_2878(): unknown {
        return this.field_2010;
    }

    // 789 obf: bootstrap.bnj._duw
    method_2063(): unknown {
        return this.field_2010;
    }

    // 789 obf: bootstrap.bnj._dux
    method_2879(): CoordGrid | undefined {
        return this.field_2218;
    }

    // 789 obf: bootstrap.bnj.hide
    hide(): void {
        this.hidden = true;
        this.method_2885(field_5887);
    }

    // 789 obf: bootstrap.bnj._duy
    method_2880(): void {
        this.hidden = false;
        this.method_2885(field_5886);
    }

    // 789 obf: bootstrap.bnj._duz
    method_2881(): void {
        this.field_3270 = true;
        this.method_2885(field_5887);
    }

    // 789 obf: bootstrap.bnj._dvb
    method_2882(): void {
        this.field_3270 = false;
        this.method_2885(field_5886);
    }

    // 789 obf: bootstrap.bnj._dvc
    method_2883(): boolean {
        return false;
    }

    // 789 obf: bootstrap.bnj._bzs
    method_2578(): boolean {
        return this.hidden;
    }

    // 789 obf: bootstrap.bnj._dve
    method_2884(): boolean {
        return this.field_3270;
    }

    // 789 obf: bootstrap.bnj._dvf
    method_2885(arg0: number): boolean {
        if (arg0 === field_5885) {
            return true;
        }
        if (!(this.field_2010!.method_2711 as (arg0: unknown, arg1: boolean) => unknown)(this.field_2011, this.field_3268)) {
            return true;
        }
        let var1: ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => void) | undefined = undefined;
        if (arg0 === field_5886) {
            var1 = (
                this.method_1397() as {
                    method_1438: () => {
                        method_2886:
                            | ((arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown)
                            | undefined;
                    };
                }
            ).method_1438().method_2886;
        } else if (arg0 === field_5887) {
            var1 = (
                this.method_1397() as {
                    method_1438: () => {
                        method_2887:
                            | ((arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown)
                            | undefined;
                    };
                }
            ).method_1438().method_2887;
        }

        var1!(
            this.method_1422(),
            this.field_2218!.x,
            this.field_2218!.field_118,
            this.field_2010!.method_1940(this.angle),
            this.field_2010!.method_1941(this.angle),
            this.field_3269
        );
        return true;
    }

    // 789 obf: bootstrap.bnj._iv
    method_1414(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void;
    method_1414(this: CombinedLocationSection, arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        if (this.method_1415(arg0)) {
            if (!this.hidden) {
                const var1 = this.method_1407();
                const var2 = (this.method_1397() as { method_1794: () => unknown }).method_1794();
                const var3 = (
                    this.method_1266() as {
                        method_1795: () => {
                            method_540: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        };
                    }
                )
                    .method_1795()
                    .method_540(arg3, arg2, (var2 as { width: unknown }).width, (var2 as { height: unknown }).height, var1);
                (this.method_1410 as ((arg0: typeof var3) => void) & typeof this.method_1410)(var3);
                if (var3) {
                    (this.method_1397() as { method_1796: (arg0: CombinedLocationSection) => void }).method_1796(this);
                }
            }
        }
    }

    // 789 obf: bootstrap.bnj._it
    mainDraw(): void {}
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
