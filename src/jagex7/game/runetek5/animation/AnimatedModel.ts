import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { LRUCache } from '../../../datastructure/LRUCache';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { ParticleSystem } from '../../../graphics/runetek7/particles/ParticleSystem';
import { AssetPriority } from '../assetbuilder/AssetPriority';
import { AnimationBlender } from './AnimationBlender';
import { AnimationWrapper } from './AnimationWrapper';

// Candidate method: _bky = isModifiesAlpha
// Candidate method: _fux = setAnimation
// Candidate method: _ih = build
// Candidate method: _jk = destroy

// 822 obf: bootstrap.bhy.g
const field_5401 = 0;
// 822 obf: bootstrap.bhy.b
const field_5402 = 1;
// 822 obf: bootstrap.bhy.e
const field_5403 = false;
// 822 obf: bootstrap.bhy
export class AnimatedModel {
    // 822 obf: bootstrap.bhy._ir
    readonly field_1488: unknown;
    // 822 obf: bootstrap.bhy._ckv
    readonly field_1503: unknown;
    // 822 obf: bootstrap.bhy._lxg
    private readonly field_1504: LRUCache;
    // 822 obf: bootstrap.bhy._ftw
    field_702: AnimationBlender;
    // 822 obf: bootstrap.bhy._bjg
    field_1067: boolean;
    // 822 obf: bootstrap.bhy._it
    field_1061: number;
    // 822 obf: bootstrap.bhy._jb
    readonly method_1504: unknown;
    // 822 obf: bootstrap.bhy._lxi
    readonly field_1490: unknown;
    // 822 obf: bootstrap.bhy._lxj
    field_1505: {
        method_1523: () => number;
        method_1526: () => boolean;
        method_570: () => boolean;
        method_1052: (arg0: unknown, arg1: unknown) => void;
        method_1044: () => unknown;
        method_33: (arg0: unknown) => void;
        method_1203: (arg0: AnimationBlender, arg1: boolean) => void;
        method_739: () => boolean;
    } | null;
    // 822 obf: bootstrap.bhy._lxl
    private field_1506: number;
    // 822 obf: bootstrap.bhy._lxn
    private field_1507: boolean;
    // 822 obf: bootstrap.bhy._lxp
    private field_1508: AnimationWrapper | null;
    // 822 obf: bootstrap.bhy._lxq
    readonly field_1509: AnimationWrapper | null;
    // 822 obf: bootstrap.bhy._lxr
    private field_1510: number;
    // 822 obf: bootstrap.bhy._lxt
    private field_1511: number;
    // 822 obf: bootstrap.bhy._lxv
    private field_1512: unknown;
    // 822 obf: bootstrap.bhy._lxw
    private field_1513: AnimationWrapper | null;
    // 822 obf: bootstrap.bhy._jpp
    field_1179: ParticleSystem | null;
    // 822 obf: bootstrap.bhy._bjf
    field_1064: boolean;
    // 822 obf: bootstrap.bhy._lxx
    private field_1514: boolean;
    // 822 obf: bootstrap.bhy._lxy
    field_1515: ModelRT7 | null;
    // 822 obf: bootstrap.bhy._lya
    field_1516: ModelRT7 | null;
    // 822 obf: bootstrap.bhy._lyb
    private field_1517: ModelRT7 | null;
    // 822 obf: bootstrap.bhy._lyd
    private field_1518: Model | null;
    // 822 obf: bootstrap.bhy._hv
    field_1062: number;

    // 822 obf: bootstrap.bhy.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: boolean, arg3: number, arg4: unknown, arg5: unknown, arg6?: boolean) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1206 ');
        }
        this.field_1488 = arg0;
        this.field_1503 = arg1;
        this.field_1504 = new LRUCache({ cacheSize: 16 });
        this.field_702 = new AnimationBlender();
        this.field_1067 = arg2 ?? false;
        this.field_1061 = AnimationConstants.field_423;
        if (arg3 !== undefined) {
            this.field_1061 = arg3;
        }
        this.method_1504 = arg4;
        this.field_1490 = arg5;
        this.field_1505 = null;
        this.field_1506 = -1;
        this.field_1507 = false;
        this.field_1508 = null;
        this.field_1509 = null;
        this.field_1510 = -1;
        this.field_1511 = 0;
        this.field_1512 = undefined;
        this.field_1513 = null;
        this.field_1179 = null;
        this.field_1064 = arg6 ?? false;
        this.field_1514 = false;
        this.field_1515 = null;
        this.field_1516 = null;
        this.field_1517 = null;
        this.field_1518 = null;
        this.field_1062 = 0;
    }

    // 822 obf: bootstrap.bhy._lyf
    method_1537(): {
        method_1523: () => number;
        method_1526: () => boolean;
        method_570: () => boolean;
        method_1052: (arg0: unknown, arg1: unknown) => void;
        method_1044: () => unknown;
        method_33: (arg0: unknown) => void;
        method_1203: (arg0: AnimationBlender, arg1: boolean) => void;
        method_739: () => boolean;
    } | null {
        if (this.field_1514) {
            return null;
        }
        return this.field_1505;
    }

    // 822 obf: bootstrap.bhy._lyg
    method_1538(): AnimationWrapper | null {
        return this.field_1508;
    }

    // 822 obf: bootstrap.bhy._lyh
    method_1539(): boolean {
        return this.field_1506 !== -1;
    }

    // 822 obf: bootstrap.bhy._lyj
    method_1540(): number {
        return this.field_1506;
    }

    // 822 obf: bootstrap.bhy._lyk
    method_1541(): {
        method_1523: () => number;
        method_570: () => boolean;
        method_1046: (arg0: number) => void;
        method_1052: (arg0: unknown, arg1: number) => void;
        method_1044: () => boolean;
        method_1203: (arg0: AnimationBlender, arg1: boolean) => void;
        method_1536: () => boolean;
        method_739: () => boolean;
    } | null {
        return this.field_1509;
    }

    // 822 obf: bootstrap.bhy._lym
    method_1542(): AnimationWrapper | null {
        return this.field_1513;
    }

    // 822 obf: bootstrap.bhy._lyn
    method_1543(): boolean {
        return this.field_1510 !== -1;
    }

    // 822 obf: bootstrap.bhy._lyo
    method_1544(): number {
        return this.field_1510;
    }

    // 822 obf: bootstrap.bhy._lyp
    method_1545(): ParticleSystem | null {
        return this.field_1179;
    }

    // 822 obf: bootstrap.bhy._lyr
    method_1546(): void {
        if (this.field_1513 !== null) {
            this.field_1513.method_1528();
            this.field_1513 = null;
        }
    }

    // 822 obf: bootstrap.bhy._lyt
    method_1547(): void {
        this.method_1546();
        this.field_1510 = -1;
        this.field_1511 = 0;
        this.field_1512 = undefined;
    }

    // 822 obf: bootstrap.bhy._lyv
    method_1548():
        | {
              method_1523: () => number;
              method_1526: () => boolean;
              method_570: () => boolean;
              method_1052: (arg0: unknown, arg1: unknown) => void;
              method_1044: () => unknown;
              method_33: (arg0: unknown) => void;
              method_1203: (arg0: AnimationBlender, arg1: boolean) => void;
              method_739: () => boolean;
          }
        | AnimationWrapper
        | null {
        return this.field_1509 ?? this.field_1505;
    }

    // 822 obf: bootstrap.bhy._lyw
    method_1549(): ModelRT7 | null {
        if (this.field_1509 !== null) {
            return this.field_1516;
        }
        return this.field_1515;
    }

    // 822 obf: bootstrap.bhy._fux
    method_1550(arg0: number, arg1: unknown, arg2: unknown): boolean;
    method_1550(this: AnimatedModel, arg0: number, arg1: number, arg2: unknown): boolean {
        if (arg0 === null) {
            this.method_1547();
            method_4657(this, null, null);
            this.field_702.method_292();
            return false;
        }
        if (arg0 === -1) {
            return false;
        }
        if (this.field_1510 === arg0) {
            return true;
        }
        this.method_1547();
        if (this.field_1509 !== null && this.field_1509.method_1523() === arg0) {
            return false;
        }
        this.field_1510 = arg0;
        this.field_1511 = 0;
        this.field_1512 = arg2;
        return true;
    }

    // 822 obf: bootstrap.bhy._lyy
    method_1551(arg0: number, arg1?: boolean): undefined {
        if (arg0 === null) {
            this.field_1508 = null;
            this.field_1506 = -1;
            return;
        }
        if (arg0 === -1) {
            return;
        }
        if (this.field_1506 === arg0) {
            this.field_1507 = arg1 === true;
            return;
        }
        if (this.field_1505 !== null && this.field_1505.method_1523() === arg0) {
            return;
        }
        this.field_1508 = null;
        this.field_1506 = arg0;
        this.field_1507 = arg1 === true;
        return;
    }

    // 822 obf: bootstrap.bhy._gwp
    method_1202(): boolean {
        return (
            this.field_1505 !== null ||
            this.field_1508 !== null ||
            this.field_1506 !== -1 ||
            this.field_1509 !== null ||
            this.field_1513 !== null ||
            this.field_1510 !== -1
        );
    }

    // 822 obf: bootstrap.bhy._lyz
    method_1552(): void;
    method_1552(this: AnimatedModel): void {
        this.field_1514 = true;
        this.field_1508 = null;
        this.field_1506 = -1;
        if (this.field_1509 !== null) {
            this.field_702.method_292();
        }
        method_4657(this, null, null);
        this.method_1547();
    }

    // 822 obf: bootstrap.bhy._lzb
    method_1553(arg0: number, arg1: number): number {
        return arg1 + Math.pow(2, 33) * arg0;
    }

    // 822 obf: bootstrap.bhy._lzd
    method_1554(arg0: number, arg1: number): unknown {
        return this.field_1504.find(this.method_1553(arg0, arg1));
    }

    // 822 obf: bootstrap.bhy._lze
    method_1555(
        arg0: {
            // 822 obf: bootstrap._bjv
            method_1523: () => number;
        } | null,
        arg1: number
    ): void {
        (this.field_1504.put as ((arg0_2: typeof arg0, arg1: number, arg2: number) => void) & typeof this.field_1504.put)(
            arg0,
            1,
            this.method_1553(arg0!.method_1523(), arg1)
        );
    }

    // 822 obf: bootstrap.bhy._lzg
    method_1556(arg0: unknown, arg1: number, arg2: ModelRT7, arg3: Model): void;
    method_1556(this: AnimatedModel, arg0: unknown, arg1: number, arg2: ModelRT7, arg3: Model): void {
        if (this.field_1506 !== -1 && this.field_1508 === null) {
            const var1: unknown = this.method_1554(this.field_1506, arg1);
            if (var1 !== null) {
                (this.field_1508 as AnimationWrapper | {} | null | undefined) = var1;
            } else {
                this.field_1508 = new AnimationWrapper({
                    id: this.field_1506,
                    field_1488: this.field_1488,
                    field_1067: this.field_1067,
                    method_1504: this.method_1504,
                    field_1490: this.field_1490,
                    field_1061: this.field_1061,
                    field_1475: field_5401,
                    field_1064: this.field_1064
                });
            }
            this.field_1508!.method_1525(this.field_1507);
        }
        if (this.field_1508 !== null) {
            if ((this.field_1508.method_1529 as ((arg0_2: unknown, arg1: unknown, arg2: number, arg3_2: number, arg4: typeof arg3, arg5: typeof arg0) => boolean) & typeof this.field_1508.method_1529)(this.field_1488, this.field_1503, AssetPriority.field_135, arg1, arg3, arg0)) {
                if (this.field_1514 && (this.field_1505 === null || this.field_1505.method_1523() !== this.field_1508.method_1523())) {
                    this.field_1514 = false;
                }
                method_4656(this, this.field_1508, arg2);
                this.method_1555(this.field_1505, arg1);
                this.field_1508 = null;
                this.field_1506 = -1;
            }
        }
        if (this.field_1510 !== -1 && this.field_1513 === null) {
            const var2: unknown = this.method_1554(this.field_1510, arg1);
            if (var2 !== null) {
                (this.field_1513 as AnimationWrapper | {} | null | undefined) = var2;
                this.field_1513!.method_1533(arg0, this.field_1511, this.field_1512);
            } else {
                this.field_1513 = new AnimationWrapper({
                    id: this.field_1510,
                    field_1488: this.field_1488,
                    field_1067: this.field_1067,
                    method_1504: this.method_1504,
                    field_1490: this.field_1490,
                    field_1061: this.field_1061,
                    field_1487: this.field_1511,
                    field_1475: field_5402,
                    field_1489: this.field_1512
                });
            }
            this.field_1513!.method_1525(false);
        }
        if (this.field_1513 !== null) {
            if ((this.field_1513.method_1529 as ((arg0_2: unknown, arg1: unknown, arg2: number, arg3_2: number, arg4: typeof arg3, arg5: typeof arg0) => boolean) & typeof this.field_1513.method_1529)(this.field_1488, this.field_1503, AssetPriority.field_135, arg1, arg3, arg0)) {
                (this.field_1513.method_1052 as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof this.field_1513.method_1052)(
                    arg0,
                    false
                );
                if (!this.field_1513.field_1494!.method_1047()) {
                    method_4657(this, this.field_1513, arg2);
                    this.method_1555(this.field_1509, arg1);
                    this.method_1547();
                    this.field_702.method_292();
                }
            }
        }
    }

    // 822 obf: bootstrap.bhy._ih
    method_1529(arg0: unknown, arg1: unknown, arg2: ModelRT7, arg3: Model): boolean;
    method_1529(this: AnimatedModel, arg0: unknown, arg1: unknown, arg2: ModelRT7, arg3: Model): boolean {
        if (arg2 !== this.field_1517 || arg3 !== this.field_1518) {
            this.field_1517 = arg2;
            this.field_1518 = arg3;
            this.field_1508 = null;
            this.method_1546();
            if (!this.method_1543() && this.field_1509 !== null) {
                this.field_1510 = this.field_1509.method_1523();
            }
            if (!this.method_1539() && this.field_1505 !== null) {
                this.field_1506 = this.field_1505.method_1523();
                this.field_1507 = this.field_1505.method_1526();
            } else if (!this.method_1539()) {
                (
                    method_4656 as ((
                        arg0: AnimatedModel,
                        arg1: {
                            method_1523: () => number;
                            method_1526: () => boolean;
                            method_570: () => boolean;
                            method_1052: (arg0: unknown, arg1: unknown) => void;
                            method_1044: () => unknown;
                            method_33: (arg0: unknown) => void;
                            method_1203: (arg0: AnimationBlender, arg1: boolean) => void;
                            method_739: () => boolean;
                        } | null,
                        arg2_2: typeof arg2
                    ) => void) &
                        typeof method_4656
                )(this, this.field_1505, arg2);
            }
        }
        if (arg2 !== null && arg2.method_942() !== undefined) {
            if (this.field_1179 === null) {
                this.field_1179 = new ParticleSystem({ field_236: arg1 });
            }
        } else if (this.field_1179 !== null) {
            this.field_1179.method_150();
            this.field_1179 = null;
        }

        if (arg3 !== null && arg2 !== null && (this.method_1543() || this.method_1539())) {
            this.method_1556(arg0, arg3.method_1094(), arg2, arg3);
            return (this.field_1509 !== null && this.field_1509.method_570()) || (this.field_1505 !== null && this.field_1505.method_570());
        }
        return true;
    }

    // 822 obf: bootstrap.bhy._lzh
    method_1557(arg0: unknown, arg1: unknown): AnimationBlender | null;
    method_1557(this: AnimatedModel, arg0: number, arg1: number): AnimationBlender | null {
        if (this.field_1509 !== null && this.field_1509.method_570()) {
            if (this.field_1062 > 0) {
                this.field_1509.method_1046(this.field_1062);
            }
            this.field_1062 = 0;
            this.field_1509.method_1052(arg0, arg1);
            if (this.field_1509.method_1044()) {
                this.field_702.method_292();
                method_4657(this, null, null);
            }
        }
        if (this.field_1505 !== null && this.field_1505.method_570()) {
            this.field_1505.method_1052(arg0, arg1);
            if (this.field_1505.method_1044()) {
                this.field_1505.method_33(arg0);
            }
        }
        return this.method_1558();
    }

    // 822 obf: bootstrap.bhy._lzj
    method_1558(): AnimationBlender | null {
        let var1 = false;
        if (this.field_1505 !== null && this.field_1505.method_570() && (this.field_1509 === null || !this.field_1505.method_1526())) {
            this.field_1505.method_1203(this.field_702, false);
            var1 = true;
        }
        if (this.field_1509 !== null && this.field_1509.method_570()) {
            const var2 = this.field_1505 !== null && !this.field_1505.method_1526();
            this.field_1509.method_1203(this.field_702, var2);
            var1 = true;
        }
        if (var1) {
            return this.field_702;
        } else {
            return null;
        }
    }

    // 822 obf: bootstrap.bhy._lzk
    method_1559(arg0: unknown, arg1: unknown): void {
        this.method_1560(arg1);
        this.method_1562(arg0);
    }

    // 822 obf: bootstrap.bhy._lzm
    method_1560(arg0: unknown): void;
    method_1560(this: AnimatedModel, arg0: Float32Array | undefined): void {
        if (this.field_1179 !== null && this.method_1549() !== null && this.field_1508 === null && this.field_1513 === null) {
            (
                this.method_1549() as ReturnType<typeof this.method_1549> & {
                    method_966: (arg0: ParticleSystem, arg1: Float32Array | undefined, arg2: AnimationBlender | null) => void;
                }
            ).method_966(this.field_1179, arg0, this.method_1558());
        }
    }

    // 822 obf: bootstrap.bhy._lzo
    method_1561(arg0: unknown, arg1: unknown, arg2: unknown): void {
        if (this.field_1179 !== null && this.method_1549() !== null && this.field_1508 === null && this.field_1513 === null) {
            (
                this.field_1179.method_334 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) &
                    typeof this.field_1179.method_334
            )(arg0, arg1, arg2);
        }
    }

    // 822 obf: bootstrap.bhy._lzq
    method_1562(arg0: unknown): void {
        if (this.field_1179 !== null && this.method_1549() !== null && this.field_1508 === null && this.field_1513 === null) {
            (this.field_1179.mainDraw as ((arg0_2: typeof arg0) => void) & typeof this.field_1179.mainDraw)(arg0);
        }
    }

    // 822 obf: bootstrap.bhy._lzr
    method_1563(): boolean;
    method_1563(this: AnimatedModel): boolean {
        let var1 = false;
        if (this.field_1513 !== null && this.field_1513.method_1536()) {
            this.method_1547();
            var1 = true;
        }
        if (this.field_1509 !== null && this.field_1509.method_1536()) {
            method_4657(this, null, null);
            this.field_702.method_292();
            if (this.field_1513 === null) {
                var1 = true;
            }
        }
        return var1;
    }

    // 822 obf: bootstrap.bhy._bky
    method_739(): boolean {
        if (this.field_1509 !== null) {
            return this.field_1509.method_739();
        }
        if (this.field_1505 !== null) {
            return this.field_1505.method_739();
        }
        return false;
    }

    // 822 obf: bootstrap.bhy._lzs
    method_1564(arg0: number): void {
        this.field_1062 = arg0;
    }

    // 822 obf: bootstrap.bhy._jk
    method_150(): void;
    method_150(this: AnimatedModel): void {
        if (this.field_1179 !== null) {
            this.field_1179.method_150();
            this.field_1179 = null;
        }
        method_4657(this, null, null);
        method_4656(this, null, null);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 822 obf: bootstrap.bhy.a
const method_4656 = (arg0: AnimatedModel, arg1: AnimationWrapper | null, arg2: ModelRT7 | null): void => {
    if (arg0.field_1179 !== null) {
        arg0.field_1179.method_1189();
    }
    const var1 = arg0.field_1515;
    (arg0.field_1505 as
        | {
              method_1523: () => number;
              method_1526: () => boolean;
              method_570: () => boolean;
              method_1052: (arg0: unknown, arg1: unknown) => void;
              method_1044: () => unknown;
              method_33: (arg0: unknown) => void;
              method_1203: (arg0: AnimationBlender, arg1: boolean) => void;
              method_739: () => boolean;
          }
        | AnimationWrapper
        | null) = arg1;
    arg0.field_1515 = arg2;
    if (arg2 !== null) {
        arg2.method_155();
    }
    if (var1 !== null) {
        var1.method_156();
    }
};

// 822 obf: bootstrap.bhy.c
const method_4657 = (arg0: AnimatedModel, arg1: AnimationWrapper | null, arg2: ModelRT7 | null): void => {
    if (arg0.field_1179 !== null) {
        arg0.field_1179.method_1189();
    }
    const var1 = arg0.field_1516;
    (arg0.field_1509 as
        | {
              method_1523: () => number;
              method_570: () => boolean;
              method_1046: (arg0: number) => void;
              method_1052: (arg0: unknown, arg1: unknown) => void;
              method_1044: () => unknown;
              method_1203: (arg0: AnimationBlender, arg1: boolean) => void;
              method_1536: () => boolean;
              method_739: () => boolean;
          }
        | AnimationWrapper
        | null) = arg1;
    arg0.field_1516 = arg2;
    if (arg2 !== null) {
        arg2.method_155();
    }
    if (var1 !== null) {
        var1.method_156();
    }
};
