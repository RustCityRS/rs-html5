import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { LRUCache } from '../../../datastructure/LRUCache';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { ParticleSystem } from '../../../graphics/runetek7/particles/ParticleSystem';
import { AssetPriority } from '../assetbuilder/AssetPriority';
import { AnimationBlender } from './AnimationBlender';
import { AnimationWrapper } from './AnimationWrapper';

// Candidate method: _bkn = isModifiesAlpha
// Candidate method: _frq = setAnimation
// Candidate method: _ic = build
// Candidate method: _jc = destroy

// 789 obf: bootstrap.cai.f
const field_5282 = 0;
// 789 obf: bootstrap.cai.b
const field_5283 = 1;
// 789 obf: bootstrap.cai.e
const field_5284 = false;
// 789 obf: bootstrap.cai
export class AnimatedModel {
    // 789 obf: bootstrap.cai._ih
    readonly field_1523: unknown;
    // 789 obf: bootstrap.cai._ckn
    readonly field_1585: unknown;
    // 789 obf: bootstrap.cai._lsd
    private readonly field_1683: LRUCache;
    // 789 obf: bootstrap.cai._fqn
    field_890: AnimationBlender;
    // 789 obf: bootstrap.cai._biv
    field_1533: boolean;
    // 789 obf: bootstrap.cai._ik
    field_1527: number;
    // 789 obf: bootstrap.cai._io
    readonly method_1513: unknown;
    // 789 obf: bootstrap.cai._lsf
    readonly field_1546: unknown;
    // 789 obf: bootstrap.cai._lsh
    field_1684: {
        method_1531: () => number;
        method_1534: () => boolean;
        method_856: () => boolean;
        method_1512: (arg0: unknown, arg1: unknown) => void;
        method_1237: () => unknown;
        method_444: (arg0: unknown) => void;
        method_1254: (arg0: AnimationBlender, arg1: boolean) => void;
        method_977: () => boolean;
    } | null;
    // 789 obf: bootstrap.cai._lsj
    private field_1685: number;
    // 789 obf: bootstrap.cai._lsk
    private field_1686: boolean;
    // 789 obf: bootstrap.cai._lsl
    private field_1687: AnimationWrapper | null;
    // 789 obf: bootstrap.cai._lsm
    readonly field_1688: AnimationWrapper | null;
    // 789 obf: bootstrap.cai._lsn
    private field_1689: number;
    // 789 obf: bootstrap.cai._lso
    private field_1690: number;
    // 789 obf: bootstrap.cai._lsq
    private field_1691: unknown;
    // 789 obf: bootstrap.cai._lsr
    private field_1692: AnimationWrapper | null;
    // 789 obf: bootstrap.cai._jkv
    field_1651: ParticleSystem | null;
    // 789 obf: bootstrap.cai._bir
    field_1530: boolean;
    // 789 obf: bootstrap.cai._lss
    private field_1693: boolean;
    // 789 obf: bootstrap.cai._lst
    field_1694: ModelRT7 | null;
    // 789 obf: bootstrap.cai._lsu
    field_1695: ModelRT7 | null;
    // 789 obf: bootstrap.cai._lsw
    private field_1696: ModelRT7 | null;
    // 789 obf: bootstrap.cai._lsx
    private field_1697: Model | null;
    // 789 obf: bootstrap.cai._hs
    field_1528: number;

    // 789 obf: bootstrap.cai.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: boolean, arg3: number, arg4: unknown, arg5: unknown, arg6?: boolean) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('898 ');
        }
        this.field_1523 = arg0;
        this.field_1585 = arg1;
        this.field_1683 = new LRUCache({ cacheSize: 16 });
        this.field_890 = new AnimationBlender();
        this.field_1533 = arg2 ?? false;
        this.field_1527 = AnimationConstants.field_644;
        if (arg3 !== undefined) {
            this.field_1527 = arg3;
        }
        this.method_1513 = arg4;
        this.field_1546 = arg5;
        this.field_1684 = null;
        this.field_1685 = -1;
        this.field_1686 = false;
        this.field_1687 = null;
        this.field_1688 = null;
        this.field_1689 = -1;
        this.field_1690 = 0;
        this.field_1691 = undefined;
        this.field_1692 = null;
        this.field_1651 = null;
        this.field_1530 = arg6 ?? false;
        this.field_1693 = false;
        this.field_1694 = null;
        this.field_1695 = null;
        this.field_1696 = null;
        this.field_1697 = null;
        this.field_1528 = 0;
    }

    // 789 obf: bootstrap.cai._lsz
    method_1649(): {
        method_1531: () => number;
        method_1534: () => boolean;
        method_856: () => boolean;
        method_1512: (arg0: unknown, arg1: unknown) => void;
        method_1237: () => unknown;
        method_444: (arg0: unknown) => void;
        method_1254: (arg0: AnimationBlender, arg1: boolean) => void;
        method_977: () => boolean;
    } | null {
        if (this.field_1693) {
            return null;
        }
        return this.field_1684;
    }

    // 789 obf: bootstrap.cai._lta
    method_1650(): AnimationWrapper | null {
        return this.field_1687;
    }

    // 789 obf: bootstrap.cai._ltc
    method_1651(): boolean {
        return this.field_1685 !== -1;
    }

    // 789 obf: bootstrap.cai._ltd
    method_1652(): number {
        return this.field_1685;
    }

    // 789 obf: bootstrap.cai._lte
    method_1653(): {
        method_1531: () => number;
        method_856: () => boolean;
        method_1509: (arg0: number) => void;
        method_1512: (arg0: unknown, arg1: number) => void;
        method_1237: () => boolean;
        method_1254: (arg0: AnimationBlender, arg1: boolean) => void;
        method_1544: () => boolean;
        method_977: () => boolean;
    } | null {
        return this.field_1688;
    }

    // 789 obf: bootstrap.cai._ltg
    method_1654(): AnimationWrapper | null {
        return this.field_1692;
    }

    // 789 obf: bootstrap.cai._lti
    method_1655(): boolean {
        return this.field_1689 !== -1;
    }

    // 789 obf: bootstrap.cai._ltk
    method_1656(): number {
        return this.field_1689;
    }

    // 789 obf: bootstrap.cai._ltm
    method_1657(): ParticleSystem | null {
        return this.field_1651;
    }

    // 789 obf: bootstrap.cai._ltn
    method_1658(): void {
        if (this.field_1692 !== null) {
            this.field_1692.method_1536();
            this.field_1692 = null;
        }
    }

    // 789 obf: bootstrap.cai._ltp
    method_1659(): void {
        this.method_1658();
        this.field_1689 = -1;
        this.field_1690 = 0;
        this.field_1691 = undefined;
    }

    // 789 obf: bootstrap.cai._ltr
    method_1660():
        | {
              method_1531: () => number;
              method_1534: () => boolean;
              method_856: () => boolean;
              method_1512: (arg0: unknown, arg1: unknown) => void;
              method_1237: () => unknown;
              method_444: (arg0: unknown) => void;
              method_1254: (arg0: AnimationBlender, arg1: boolean) => void;
              method_977: () => boolean;
          }
        | AnimationWrapper
        | null {
        return this.field_1688 ?? this.field_1684;
    }

    // 789 obf: bootstrap.cai._lts
    method_1661(): ModelRT7 | null {
        if (this.field_1688 !== null) {
            return this.field_1695;
        }
        return this.field_1694;
    }

    // 789 obf: bootstrap.cai._frq
    method_1662(arg0: number, arg1: unknown, arg2: unknown): boolean;
    method_1662(this: AnimatedModel, arg0: number, arg1: number, arg2: unknown): boolean {
        if (arg0 === null) {
            this.method_1659();
            method_4543(this, null, null);
            this.field_890.method_515();
            return false;
        }
        if (arg0 === -1) {
            return false;
        }
        if (this.field_1689 === arg0) {
            return true;
        }
        this.method_1659();
        if (this.field_1688 !== null && this.field_1688.method_1531() === arg0) {
            return false;
        }
        this.field_1689 = arg0;
        this.field_1690 = 0;
        this.field_1691 = arg2;
        return true;
    }

    // 789 obf: bootstrap.cai._ltt
    method_1663(arg0: number, arg1?: boolean): undefined {
        if (arg0 === null) {
            this.field_1687 = null;
            this.field_1685 = -1;
            return;
        }
        if (arg0 === -1) {
            return;
        }
        if (this.field_1685 === arg0) {
            this.field_1686 = arg1 === true;
            return;
        }
        if (this.field_1684 !== null && this.field_1684.method_1531() === arg0) {
            return;
        }
        this.field_1687 = null;
        this.field_1685 = arg0;
        this.field_1686 = arg1 === true;
        return;
    }

    // 789 obf: bootstrap.cai._gsi
    method_1664(): boolean {
        return (
            this.field_1684 !== null ||
            this.field_1687 !== null ||
            this.field_1685 !== -1 ||
            this.field_1688 !== null ||
            this.field_1692 !== null ||
            this.field_1689 !== -1
        );
    }

    // 789 obf: bootstrap.cai._ltu
    method_1665(): void;
    method_1665(this: AnimatedModel): void {
        this.field_1693 = true;
        this.field_1687 = null;
        this.field_1685 = -1;
        if (this.field_1688 !== null) {
            this.field_890.method_515();
        }
        method_4543(this, null, null);
        this.method_1659();
    }

    // 789 obf: bootstrap.cai._ltv
    method_1666(arg0: number, arg1: number): number {
        return arg1 + Math.pow(2, 33) * arg0;
    }

    // 789 obf: bootstrap.cai._ltw
    method_1667(arg0: number, arg1: number): unknown {
        return this.field_1683.find(this.method_1666(arg0, arg1));
    }

    // 789 obf: bootstrap.cai._ltx
    method_1668(
        arg0: {
            // 789 obf: bootstrap._bjj
            method_1531: () => number;
        } | null,
        arg1: number
    ): void {
        (this.field_1683.put as ((arg0_2: typeof arg0, arg1: number, arg2: number) => void) & typeof this.field_1683.put)(
            arg0,
            1,
            this.method_1666(arg0!.method_1531(), arg1)
        );
    }

    // 789 obf: bootstrap.cai._lty
    method_1669(arg0: unknown, arg1: number, arg2: ModelRT7, arg3: Model): void;
    method_1669(this: AnimatedModel, arg0: unknown, arg1: number, arg2: ModelRT7, arg3: Model): void {
        if (this.field_1685 !== -1 && this.field_1687 === null) {
            const var1: unknown = this.method_1667(this.field_1685, arg1);
            if (var1 !== null) {
                (this.field_1687 as AnimationWrapper | {} | null | undefined) = var1;
            } else {
                this.field_1687 = new AnimationWrapper({
                    id: this.field_1685,
                    field_1523: this.field_1523,
                    field_1533: this.field_1533,
                    method_1513: this.method_1513,
                    field_1546: this.field_1546,
                    field_1527: this.field_1527,
                    field_589: field_5282,
                    field_1530: this.field_1530
                });
            }
            this.field_1687!.method_1533(this.field_1686);
        }
        if (this.field_1687 !== null) {
            if ((this.field_1687.method_1537 as ((arg0_2: unknown, arg1: unknown, arg2: number, arg3_2: number, arg4: typeof arg3, arg5: typeof arg0) => boolean) & typeof this.field_1687.method_1537)(this.field_1523, this.field_1585, AssetPriority.field_605, arg1, arg3, arg0)) {
                if (this.field_1693 && (this.field_1684 === null || this.field_1684.method_1531() !== this.field_1687.method_1531())) {
                    this.field_1693 = false;
                }
                method_4542(this, this.field_1687, arg2);
                this.method_1668(this.field_1684, arg1);
                this.field_1687 = null;
                this.field_1685 = -1;
            }
        }
        if (this.field_1689 !== -1 && this.field_1692 === null) {
            const var2: unknown = this.method_1667(this.field_1689, arg1);
            if (var2 !== null) {
                (this.field_1692 as AnimationWrapper | {} | null | undefined) = var2;
                this.field_1692!.method_1541(arg0, this.field_1690, this.field_1691);
            } else {
                this.field_1692 = new AnimationWrapper({
                    id: this.field_1689,
                    field_1523: this.field_1523,
                    field_1533: this.field_1533,
                    method_1513: this.method_1513,
                    field_1546: this.field_1546,
                    field_1527: this.field_1527,
                    field_1544: this.field_1690,
                    field_589: field_5283,
                    field_1545: this.field_1691
                });
            }
            this.field_1692!.method_1533(false);
        }
        if (this.field_1692 !== null) {
            if ((this.field_1692.method_1537 as ((arg0_2: unknown, arg1: unknown, arg2: number, arg3_2: number, arg4: typeof arg3, arg5: typeof arg0) => boolean) & typeof this.field_1692.method_1537)(this.field_1523, this.field_1585, AssetPriority.field_605, arg1, arg3, arg0)) {
                (this.field_1692.method_1512 as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof this.field_1692.method_1512)(
                    arg0,
                    false
                );
                if (!this.field_1692.field_1550!.method_1250()) {
                    method_4543(this, this.field_1692, arg2);
                    this.method_1668(this.field_1688, arg1);
                    this.method_1659();
                    this.field_890.method_515();
                }
            }
        }
    }

    // 789 obf: bootstrap.cai._ic
    method_1537(arg0: unknown, arg1: unknown, arg2: ModelRT7, arg3: Model): boolean;
    method_1537(this: AnimatedModel, arg0: unknown, arg1: unknown, arg2: ModelRT7, arg3: Model): boolean {
        if (arg2 !== this.field_1696 || arg3 !== this.field_1697) {
            this.field_1696 = arg2;
            this.field_1697 = arg3;
            this.field_1687 = null;
            this.method_1658();
            if (!this.method_1655() && this.field_1688 !== null) {
                this.field_1689 = this.field_1688.method_1531();
            }
            if (!this.method_1651() && this.field_1684 !== null) {
                this.field_1685 = this.field_1684.method_1531();
                this.field_1686 = this.field_1684.method_1534();
            } else if (!this.method_1651()) {
                (
                    method_4542 as ((
                        arg0: AnimatedModel,
                        arg1: {
                            method_1531: () => number;
                            method_1534: () => boolean;
                            method_856: () => boolean;
                            method_1512: (arg0: unknown, arg1: unknown) => void;
                            method_1237: () => unknown;
                            method_444: (arg0: unknown) => void;
                            method_1254: (arg0: AnimationBlender, arg1: boolean) => void;
                            method_977: () => boolean;
                        } | null,
                        arg2_2: typeof arg2
                    ) => void) &
                        typeof method_4542
                )(this, this.field_1684, arg2);
            }
        }
        if (arg2 !== null && arg2.method_1008() !== undefined) {
            if (this.field_1651 === null) {
                this.field_1651 = new ParticleSystem({ field_259: arg1 });
            }
        } else if (this.field_1651 !== null) {
            this.field_1651.method_135();
            this.field_1651 = null;
        }

        if (arg3 !== null && arg2 !== null && (this.method_1655() || this.method_1651())) {
            this.method_1669(arg0, arg3.method_1471(), arg2, arg3);
            return (this.field_1688 !== null && this.field_1688.method_856()) || (this.field_1684 !== null && this.field_1684.method_856());
        }
        return true;
    }

    // 789 obf: bootstrap.cai._lua
    method_1670(arg0: unknown, arg1: unknown): AnimationBlender | null;
    method_1670(this: AnimatedModel, arg0: number, arg1: number): AnimationBlender | null {
        if (this.field_1688 !== null && this.field_1688.method_856()) {
            if (this.field_1528 > 0) {
                this.field_1688.method_1509(this.field_1528);
            }
            this.field_1528 = 0;
            this.field_1688.method_1512(arg0, arg1);
            if (this.field_1688.method_1237()) {
                this.field_890.method_515();
                method_4543(this, null, null);
            }
        }
        if (this.field_1684 !== null && this.field_1684.method_856()) {
            this.field_1684.method_1512(arg0, arg1);
            if (this.field_1684.method_1237()) {
                this.field_1684.method_444(arg0);
            }
        }
        return this.method_1671();
    }

    // 789 obf: bootstrap.cai._lub
    method_1671(): AnimationBlender | null {
        let var1 = false;
        if (this.field_1684 !== null && this.field_1684.method_856() && (this.field_1688 === null || !this.field_1684.method_1534())) {
            this.field_1684.method_1254(this.field_890, false);
            var1 = true;
        }
        if (this.field_1688 !== null && this.field_1688.method_856()) {
            const var2 = this.field_1684 !== null && !this.field_1684.method_1534();
            this.field_1688.method_1254(this.field_890, var2);
            var1 = true;
        }
        if (var1) {
            return this.field_890;
        } else {
            return null;
        }
    }

    // 789 obf: bootstrap.cai._luc
    method_1672(arg0: unknown, arg1: unknown): void {
        this.method_1673(arg1);
        this.method_1675(arg0);
    }

    // 789 obf: bootstrap.cai._lue
    method_1673(arg0: unknown): void;
    method_1673(this: AnimatedModel, arg0: Float32Array | undefined): void {
        if (this.field_1651 !== null && this.method_1661() !== null && this.field_1687 === null && this.field_1692 === null) {
            (
                this.method_1661() as ReturnType<typeof this.method_1661> & {
                    method_1032: (arg0: ParticleSystem, arg1: Float32Array | undefined, arg2: AnimationBlender | null) => void;
                }
            ).method_1032(this.field_1651, arg0, this.method_1671());
        }
    }

    // 789 obf: bootstrap.cai._lug
    method_1674(arg0: unknown, arg1: unknown, arg2: unknown): void {
        if (this.field_1651 !== null && this.method_1661() !== null && this.field_1687 === null && this.field_1692 === null) {
            (
                this.field_1651.method_647 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) &
                    typeof this.field_1651.method_647
            )(arg0, arg1, arg2);
        }
    }

    // 789 obf: bootstrap.cai._lui
    method_1675(arg0: unknown): void {
        if (this.field_1651 !== null && this.method_1661() !== null && this.field_1687 === null && this.field_1692 === null) {
            (this.field_1651.mainDraw as ((arg0_2: typeof arg0) => void) & typeof this.field_1651.mainDraw)(arg0);
        }
    }

    // 789 obf: bootstrap.cai._luj
    method_1676(): boolean;
    method_1676(this: AnimatedModel): boolean {
        let var1 = false;
        if (this.field_1692 !== null && this.field_1692.method_1544()) {
            this.method_1659();
            var1 = true;
        }
        if (this.field_1688 !== null && this.field_1688.method_1544()) {
            method_4543(this, null, null);
            this.field_890.method_515();
            if (this.field_1692 === null) {
                var1 = true;
            }
        }
        return var1;
    }

    // 789 obf: bootstrap.cai._bkn
    method_977(): boolean {
        if (this.field_1688 !== null) {
            return this.field_1688.method_977();
        }
        if (this.field_1684 !== null) {
            return this.field_1684.method_977();
        }
        return false;
    }

    // 789 obf: bootstrap.cai._luk
    method_1677(arg0: number): void {
        this.field_1528 = arg0;
    }

    // 789 obf: bootstrap.cai._jc
    method_135(): void;
    method_135(this: AnimatedModel): void {
        if (this.field_1651 !== null) {
            this.field_1651.method_135();
            this.field_1651 = null;
        }
        method_4543(this, null, null);
        method_4542(this, null, null);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 789 obf: bootstrap.cai.a
const method_4542 = (arg0: AnimatedModel, arg1: AnimationWrapper | null, arg2: ModelRT7 | null): void => {
    if (arg0.field_1651 !== null) {
        arg0.field_1651.method_1622();
    }
    const var1 = arg0.field_1694;
    (arg0.field_1684 as
        | {
              method_1531: () => number;
              method_1534: () => boolean;
              method_856: () => boolean;
              method_1512: (arg0: unknown, arg1: unknown) => void;
              method_1237: () => unknown;
              method_444: (arg0: unknown) => void;
              method_1254: (arg0: AnimationBlender, arg1: boolean) => void;
              method_977: () => boolean;
          }
        | AnimationWrapper
        | null) = arg1;
    arg0.field_1694 = arg2;
    if (arg2 !== null) {
        arg2.method_166();
    }
    if (var1 !== null) {
        var1.method_167();
    }
};

// 789 obf: bootstrap.cai.c
const method_4543 = (arg0: AnimatedModel, arg1: AnimationWrapper | null, arg2: ModelRT7 | null): void => {
    if (arg0.field_1651 !== null) {
        arg0.field_1651.method_1622();
    }
    const var1 = arg0.field_1695;
    (arg0.field_1688 as
        | {
              method_1531: () => number;
              method_856: () => boolean;
              method_1509: (arg0: number) => void;
              method_1512: (arg0: unknown, arg1: unknown) => void;
              method_1237: () => unknown;
              method_1254: (arg0: AnimationBlender, arg1: boolean) => void;
              method_1544: () => boolean;
              method_977: () => boolean;
          }
        | AnimationWrapper
        | null) = arg1;
    arg0.field_1695 = arg2;
    if (arg2 !== null) {
        arg2.method_166();
    }
    if (var1 !== null) {
        var1.method_167();
    }
};
