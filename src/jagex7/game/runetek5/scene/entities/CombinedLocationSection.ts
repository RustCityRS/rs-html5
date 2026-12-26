import { BrowserRuntime } from '../../../../core/platform/BrowserRuntime';

import { Capsule } from '../../../../math/primitives/Capsule';
import { CoordGrid } from '../../../shared/movement/CoordGrid';
import { Entity } from '../Entity';
import { EntityType } from '../EntityType';

// 780 obf: bootstrap.blz.b
const field_6148 = 0;
// 780 obf: bootstrap.blz.a
const field_6149 = 1;
// 780 obf: bootstrap.blz.d
const field_6150 = 2;
// 780 obf: bootstrap.blz
export class CombinedLocationSection {
    // 780 obf: bootstrap.blz._dtq
    field_3430: CoordGrid | undefined;
    // 780 obf: bootstrap.blz._dts
    field_2585:
        | {
              method_181: () => number;
              method_1939: (arg0: undefined, arg1: boolean) => boolean;
              method_1916: (arg0: number) => number;
              method_1917: (arg0: number) => number;
          }
        | undefined;
    // 780 obf: bootstrap.blz._dtu
    field_1498: unknown;
    // 780 obf: bootstrap.blz._dtv
    angle: number;
    // 780 obf: bootstrap.blz._dtx
    field_3428: boolean;
    // 780 obf: bootstrap.blz._dtz
    field_3712: number;
    // 780 obf: bootstrap.blz._dua
    hidden: boolean;
    // 780 obf: bootstrap.blz._dub
    field_3435: boolean;
    // 780 obf: bootstrap.kf._fqg
    method_1100!: typeof Entity.prototype.method_1100;
    // 780 obf: bootstrap.kf._fqi
    method_1090!: typeof Entity.prototype.method_1090;
    // 780 obf: bootstrap.kf._fqk
    method_1393!: typeof Entity.prototype.method_1393;
    // 780 obf: bootstrap.kf._fql
    method_604!: typeof Entity.prototype.method_604;
    // 780 obf: bootstrap.kf._fqn
    method_1394!: typeof Entity.prototype.method_1394;
    // 780 obf: bootstrap.kf._fqo
    method_1395!: typeof Entity.prototype.method_1395;
    // 780 obf: bootstrap.kf._fqq
    method_1396!: typeof Entity.prototype.method_1396;
    // 780 obf: bootstrap.kf._fqs
    method_1397!: typeof Entity.prototype.method_1397;
    // 780 obf: bootstrap.kf._fqu
    method_1398!: typeof Entity.prototype.method_1398;
    // 780 obf: bootstrap.kf._fqv
    method_1399!: typeof Entity.prototype.method_1399;
    // 780 obf: bootstrap.kf._fqw
    method_1400!: typeof Entity.prototype.method_1400;
    // 780 obf: bootstrap.kf._fqx
    method_1401!: typeof Entity.prototype.method_1401;
    // 780 obf: bootstrap.kf._fqy
    method_1402!: typeof Entity.prototype.method_1402;
    // 780 obf: bootstrap.kf._fqz
    method_1403!: typeof Entity.prototype.method_1403;
    // 780 obf: bootstrap.kf._fra
    method_1404!: typeof Entity.prototype.method_1404;
    // 780 obf: bootstrap.kf._frc
    method_1405!: typeof Entity.prototype.method_1405;
    // 780 obf: bootstrap.kf._frd
    method_1058!: typeof Entity.prototype.method_1058;
    // 780 obf: bootstrap.kf._fre
    method_1406!: typeof Entity.prototype.method_1406;
    // 780 obf: bootstrap.kf._frg
    method_1359!: typeof Entity.prototype.method_1359;
    // 780 obf: bootstrap.kf._frh
    method_1407!: typeof Entity.prototype.method_1407;
    // 780 obf: bootstrap.kf._frj
    method_1408!: typeof Entity.prototype.method_1408;
    // 780 obf: bootstrap.kf._frl
    method_1409!: typeof Entity.prototype.method_1409;
    // 780 obf: bootstrap.kf._frn
    method_1410!: typeof Entity.prototype.method_1410;
    // 780 obf: bootstrap.kf._fro
    method_1411!: typeof Entity.prototype.method_1411;
    // 780 obf: bootstrap.kf._bdj
    method_842!: typeof Entity.prototype.method_842;
    // 780 obf: bootstrap.kf.getWorldPosition
    getWorldPosition!: typeof Entity.prototype.getWorldPosition;
    // 780 obf: bootstrap.kf._frq
    method_1412!: typeof Entity.prototype.method_1412;
    // 780 obf: bootstrap.kf._frs
    method_1413!: typeof Entity.prototype.method_1413;
    // 780 obf: bootstrap.kf._io
    method_1414!: typeof Entity.prototype.method_1414;
    // 780 obf: bootstrap.kf._frt
    method_1415!: typeof Entity.prototype.method_1415;
    // 780 obf: bootstrap.kf._frx
    method_1416!: typeof Entity.prototype.method_1416;
    // 780 obf: bootstrap.kf._frz
    method_1417!: typeof Entity.prototype.method_1417;
    // 780 obf: bootstrap.kf._fsb
    method_1418!: typeof Entity.prototype.method_1418;
    // 780 obf: bootstrap.kf._fsd
    method_1419!: typeof Entity.prototype.method_1419;
    // 780 obf: bootstrap.kf._fsf
    method_1420!: typeof Entity.prototype.method_1420;
    // 780 obf: bootstrap.kf._fsh
    method_1421!: typeof Entity.prototype.method_1421;
    // 780 obf: bootstrap.kf._fsj
    method_1422!: typeof Entity.prototype.method_1422;
    // 780 obf: bootstrap.kf._fsk
    method_1423!: typeof Entity.prototype.method_1423;
    // 780 obf: bootstrap.kf._fsm
    method_1424!: typeof Entity.prototype.method_1424;
    // 780 obf: bootstrap.kf._fsr
    method_1425!: typeof Entity.prototype.method_1425;
    // 780 obf: bootstrap.kf._fst
    method_1426!: typeof Entity.prototype.method_1426;
    // 780 obf: bootstrap.kf._fsv
    method_1427!: typeof Entity.prototype.method_1427;
    // 780 obf: bootstrap.kf._fsw
    method_1428!: typeof Entity.prototype.method_1428;
    // 780 obf: bootstrap.kf._fsx
    method_1429!: typeof Entity.prototype.method_1429;
    // 780 obf: bootstrap.kf._jb
    method_1430!: typeof Entity.prototype.method_1430;
    // 780 obf: bootstrap.kf._fsz
    method_1431!: typeof Entity.prototype.method_1431;
    // 780 obf: bootstrap.kf._ftb
    method_1432!: typeof Entity.prototype.method_1432;
    // 780 obf: bootstrap.kf._fte
    method_1433!: typeof Entity.prototype.method_1433;
    // 780 obf: bootstrap.kf._ftg
    method_1434!: typeof Entity.prototype.method_1434;
    // 780 obf: bootstrap.kf.node
    node!: {
        method_1058: () => { getHeight: () => number };
        method_1406: (arg0: Float32Array<ArrayBufferLike>) => void;
        method_46: (arg0: unknown) => void;
        method_1435: () => Float32Array<ArrayBufferLike>;
    } | null;
    // 780 obf: bootstrap.kf.parent
    parent!: { method_1405: unknown } | null;
    // 780 obf: bootstrap.kf._fpm
    field_855!: number;
    // 780 obf: bootstrap.kf._fpo
    field_1393!: number;
    // 780 obf: bootstrap.kf._fpq
    field_1394: { field_1395: unknown; field_1396: unknown }[] | undefined;
    // 780 obf: bootstrap.kf.level
    level!: number;
    // 780 obf: bootstrap.kf._fon
    field_1397: unknown;
    // 780 obf: bootstrap.kf._csx
    world!: {
        method_1436: () => { method_1437: (arg0: number, arg1: number) => boolean };
        method_1438: () => { method_1439: (arg0: number, arg1: number, arg2: number, arg3: boolean, arg4: unknown) => number };
    } | null;
    // 780 obf: bootstrap.kf._fpt
    field_1398!: number;
    // 780 obf: bootstrap.kf._fpv
    field_1399!: number;
    // 780 obf: bootstrap.kf._fpx
    field_1400!: boolean;
    // 780 obf: bootstrap.kf._fpz
    field_1401: unknown;
    // 780 obf: bootstrap.kf._fqa
    field_1402!: boolean;
    // 780 obf: bootstrap.kf._fqb
    field_1403!: number;
    // 780 obf: bootstrap.kf._frv
    field_1404: unknown;
    // 780 obf: bootstrap.kf._fqd
    field_1405!: boolean;
    // 780 obf: bootstrap.kf._fqe
    field_1406!: boolean;
    // 780 obf: bootstrap.kf._fqf
    field_1407!: boolean;

    // 780 obf: bootstrap.blz.<init>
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
    // 780 obf: bootstrap.blz.<init>
    constructor(
        arg0: unknown,
        arg1: unknown,
        arg2: unknown,
        arg3: number,
        arg4: number,
        arg5: number,
        arg6:
            | {
                  method_181: () => number;
                  method_1939: (arg0: undefined, arg1: boolean) => boolean;
                  method_1916: (arg0: number) => number;
                  method_1917: (arg0: number) => number;
              }
            | undefined,
        arg7: unknown,
        arg8: number,
        arg9: boolean,
        arg10: number,
        arg11?: unknown
    ) {
        if (arg0 === undefined || arg1 === undefined || arg2 === undefined || arg3 === undefined || arg4 === undefined || arg5 === undefined || arg6 === undefined || arg11 === undefined) {
            throw new Error('727 ');
        }
        this.field_3430 = undefined;
        this.field_2585 = undefined;
        this.field_1498 = undefined;
        this.angle = 0;
        this.field_3428 = false;
        this.field_3712 = 0;
        this.hidden = false;
        this.field_3435 = false;
        BrowserRuntime.method_16(this, Entity, arg0, arg1, arg2, EntityType.field_1448, arg3);
        this.field_2585 = arg6;
        this.field_1498 = arg7;
        this.angle = arg8;
        this.field_3428 = arg9;
        this.field_3712 = arg10;
        this.field_3430 = new CoordGrid(arg3, arg4, arg5);
        this.method_1406(arg11);
        this.method_1409(new Capsule({ empty: true }));
    }

    // 780 obf: bootstrap.blz._bfj
    getID(): number {
        return this.field_2585!.method_181();
    }

    // 780 obf: bootstrap.blz._duc
    method_3093(): unknown {
        return this.field_2585;
    }

    // 780 obf: bootstrap.blz._dud
    method_3094(): unknown {
        return this.field_2585;
    }

    // 780 obf: bootstrap.blz._duf
    method_3095(): CoordGrid | undefined {
        return this.field_3430;
    }

    // 780 obf: bootstrap.blz.hide
    hide(): void {
        this.hidden = true;
        this.method_3106(field_6150);
    }

    // 780 obf: bootstrap.blz._dug
    method_3101(): void {
        this.hidden = false;
        this.method_3106(field_6149);
    }

    // 780 obf: bootstrap.blz._dui
    method_3102(): void {
        this.field_3435 = true;
        this.method_3106(field_6150);
    }

    // 780 obf: bootstrap.blz._duj
    method_3103(): void {
        this.field_3435 = false;
        this.method_3106(field_6149);
    }

    // 780 obf: bootstrap.blz._duk
    method_3096(): boolean {
        return false;
    }

    // 780 obf: bootstrap.blz._bzj
    method_1707(): boolean {
        return this.hidden;
    }

    // 780 obf: bootstrap.blz._dul
    method_3097(): boolean {
        return this.field_3435;
    }

    // 780 obf: bootstrap.blz._dun
    method_3106(arg0: number): boolean {
        if (arg0 === field_6148) {
            return true;
        }
        if (!(this.field_2585!.method_1939 as (arg0: unknown, arg1: boolean) => unknown)(this.field_1498, this.field_3428)) {
            return true;
        }
        let var1: ((arg0: number, arg1: number, arg2: number, arg3: unknown, arg4: unknown, arg5: number) => void) | undefined = undefined;
        if (arg0 === field_6149) {
            var1 = (
                this.method_1398() as {
                    method_1438: () => {
                        method_3109:
                            | ((arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown)
                            | undefined;
                    };
                }
            ).method_1438().method_3109;
        } else if (arg0 === field_6150) {
            var1 = (
                this.method_1398() as {
                    method_1438: () => {
                        method_3110:
                            | ((arg0: number, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown, arg5: number) => unknown)
                            | undefined;
                    };
                }
            ).method_1438().method_3110;
        }

        var1!(
            this.method_1422(),
            this.field_3430!.x,
            this.field_3430!.field_954,
            this.field_2585!.method_1916(this.angle),
            this.field_2585!.method_1917(this.angle),
            this.field_3712
        );
        return true;
    }

    // 780 obf: bootstrap.blz._il
    method_1348(arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void;
    method_1348(this: CombinedLocationSection, arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4?: unknown): void {
        if (this.method_1415(arg0)) {
            if (!this.hidden) {
                const var1 = this.method_1408();
                const var2 = (this.method_1398() as { method_3049: () => unknown }).method_3049();
                const var3 = (
                    this.method_1100() as {
                        method_1535: () => {
                            method_1037: (arg0: unknown, arg1: unknown, arg2: unknown, arg3: unknown, arg4: unknown) => unknown;
                        };
                    }
                )
                    .method_1535()
                    .method_1037(arg3, arg2, (var2 as { width: unknown }).width, (var2 as { height: unknown }).height, var1);
                (this.method_1411 as ((arg0: typeof var3) => void) & typeof this.method_1411)(var3);
                if (var3) {
                    (this.method_1398() as { method_3050: (arg0: CombinedLocationSection) => void }).method_3050(this);
                }
            }
        }
    }

    // 780 obf: bootstrap.blz._ij
    mainDraw(): void {}
    static {
        Object.setPrototypeOf(this.prototype, Entity.prototype);
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_10', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
