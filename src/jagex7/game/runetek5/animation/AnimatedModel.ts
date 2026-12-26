import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { LRUCache } from '../../../datastructure/LRUCache';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { ParticleSystem } from '../../../graphics/runetek7/particles/ParticleSystem';
import { AssetPriority } from '../assetbuilder/AssetPriority';
import { AnimationBlender } from './AnimationBlender';
import { AnimationWrapper } from './AnimationWrapper';

// Candidate method: _bkw = isModifiesAlpha
// Candidate method: _ftg = setAnimation
// Candidate method: _is = build
// Candidate method: _jl = destroy

// 854 obf: bootstrap.bxl.g
const field_5374 = 0;
// 854 obf: bootstrap.bxl.b
const field_5375 = 1;
// 854 obf: bootstrap.bxl.e
const field_5376 = false;
// 854 obf: bootstrap.bxl
export class AnimatedModel {
    // 854 obf: bootstrap.bxl._iv
    readonly field_1662: unknown;
    // 854 obf: bootstrap.bxl._cli
    readonly field_1679: unknown;
    // 854 obf: bootstrap.bxl._mci
    private readonly field_1680: LRUCache;
    // 854 obf: bootstrap.bxl._fsh
    field_773: AnimationBlender;
    // 854 obf: bootstrap.bxl._bjh
    field_1660: boolean;
    // 854 obf: bootstrap.bxl._ja
    field_1654: number;
    // 854 obf: bootstrap.bxl._jd
    readonly method_1592: unknown;
    // 854 obf: bootstrap.bxl._mck
    readonly field_1664: unknown;
    // 854 obf: bootstrap.bxl._mcm
    field_1681: {
        method_1610: () => number;
        method_1613: () => boolean;
        method_587: () => boolean;
        method_87: (arg0: unknown, arg1: unknown) => void;
        method_789: () => unknown;
        method_64: (arg0: unknown) => void;
        method_794: (arg0: AnimationBlender, arg1: boolean) => void;
        method_729: () => boolean;
    } | null;
    // 854 obf: bootstrap.bxl._mcn
    private field_1682: number;
    // 854 obf: bootstrap.bxl._mco
    private field_1683: boolean;
    // 854 obf: bootstrap.bxl._mcq
    private field_1684: AnimationWrapper | null;
    // 854 obf: bootstrap.bxl._mcr
    readonly field_1685: AnimationWrapper | null;
    // 854 obf: bootstrap.bxl._mct
    private field_1686: number;
    // 854 obf: bootstrap.bxl._mcv
    private field_1687: number;
    // 854 obf: bootstrap.bxl._mcw
    private field_1688: unknown;
    // 854 obf: bootstrap.bxl._mcx
    private field_1689: AnimationWrapper | null;
    // 854 obf: bootstrap.bxl._jsw
    field_1673: ParticleSystem | null;
    // 854 obf: bootstrap.bxl._bjg
    field_1657: boolean;
    // 854 obf: bootstrap.bxl._mcz
    private field_1690: boolean;
    // 854 obf: bootstrap.bxl._mda
    field_1691: ModelRT7 | null;
    // 854 obf: bootstrap.bxl._mdc
    field_1692: ModelRT7 | null;
    // 854 obf: bootstrap.bxl._mdd
    private field_1693: ModelRT7 | null;
    // 854 obf: bootstrap.bxl._mdf
    private field_1694: Model | null;
    // 854 obf: bootstrap.bxl._ia
    field_1655: number;

    // 854 obf: bootstrap.bxl.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: boolean, arg3: number, arg4: unknown, arg5: unknown, arg6?: boolean) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1470 ');
        }
        this.field_1662 = arg0;
        this.field_1679 = arg1;
        this.field_1680 = new LRUCache({ cacheSize: 16 });
        this.field_773 = new AnimationBlender();
        this.field_1660 = arg2 ?? false;
        this.field_1654 = AnimationConstants.field_353;
        if (arg3 !== undefined) {
            this.field_1654 = arg3;
        }
        this.method_1592 = arg4;
        this.field_1664 = arg5;
        this.field_1681 = null;
        this.field_1682 = -1;
        this.field_1683 = false;
        this.field_1684 = null;
        this.field_1685 = null;
        this.field_1686 = -1;
        this.field_1687 = 0;
        this.field_1688 = undefined;
        this.field_1689 = null;
        this.field_1673 = null;
        this.field_1657 = arg6 ?? false;
        this.field_1690 = false;
        this.field_1691 = null;
        this.field_1692 = null;
        this.field_1693 = null;
        this.field_1694 = null;
        this.field_1655 = 0;
    }

    // 854 obf: bootstrap.bxl._mdh
    method_1637(): {
        method_1610: () => number;
        method_1613: () => boolean;
        method_587: () => boolean;
        method_87: (arg0: unknown, arg1: unknown) => void;
        method_789: () => unknown;
        method_64: (arg0: unknown) => void;
        method_794: (arg0: AnimationBlender, arg1: boolean) => void;
        method_729: () => boolean;
    } | null {
        if (this.field_1690) {
            return null;
        }
        return this.field_1681;
    }

    // 854 obf: bootstrap.bxl._mdi
    method_1638(): AnimationWrapper | null {
        return this.field_1684;
    }

    // 854 obf: bootstrap.bxl._mdj
    method_1639(): boolean {
        return this.field_1682 !== -1;
    }

    // 854 obf: bootstrap.bxl._mdl
    method_1640(): number {
        return this.field_1682;
    }

    // 854 obf: bootstrap.bxl._mdn
    method_1641(): {
        method_1610: () => number;
        method_587: () => boolean;
        method_1589: (arg0: number) => void;
        method_87: (arg0: unknown, arg1: number) => void;
        method_789: () => boolean;
        method_794: (arg0: AnimationBlender, arg1: boolean) => void;
        method_1623: () => boolean;
        method_729: () => boolean;
    } | null {
        return this.field_1685;
    }

    // 854 obf: bootstrap.bxl._mdo
    method_1642(): AnimationWrapper | null {
        return this.field_1689;
    }

    // 854 obf: bootstrap.bxl._mdp
    method_1643(): boolean {
        return this.field_1686 !== -1;
    }

    // 854 obf: bootstrap.bxl._mdr
    method_1644(): number {
        return this.field_1686;
    }

    // 854 obf: bootstrap.bxl._mdt
    method_1645(): ParticleSystem | null {
        return this.field_1673;
    }

    // 854 obf: bootstrap.bxl._mdv
    method_1646(): void {
        if (this.field_1689 !== null) {
            this.field_1689.method_1615();
            this.field_1689 = null;
        }
    }

    // 854 obf: bootstrap.bxl._mdw
    method_1647(): void {
        this.method_1646();
        this.field_1686 = -1;
        this.field_1687 = 0;
        this.field_1688 = undefined;
    }

    // 854 obf: bootstrap.bxl._mdx
    method_1648():
        | {
              method_1610: () => number;
              method_1613: () => boolean;
              method_587: () => boolean;
              method_87: (arg0: unknown, arg1: unknown) => void;
              method_789: () => unknown;
              method_64: (arg0: unknown) => void;
              method_794: (arg0: AnimationBlender, arg1: boolean) => void;
              method_729: () => boolean;
          }
        | AnimationWrapper
        | null {
        return this.field_1685 ?? this.field_1681;
    }

    // 854 obf: bootstrap.bxl._mdy
    method_1649(): ModelRT7 | null {
        if (this.field_1685 !== null) {
            return this.field_1692;
        }
        return this.field_1691;
    }

    // 854 obf: bootstrap.bxl._ftg
    method_1650(arg0: number, arg1: unknown, arg2: unknown): boolean;
    method_1650(this: AnimatedModel, arg0: number, arg1: number, arg2: unknown): boolean {
        if (arg0 === null) {
            this.method_1647();
            method_4629(this, null, null);
            this.field_773.method_131();
            return false;
        }
        if (arg0 === -1) {
            return false;
        }
        if (this.field_1686 === arg0) {
            return true;
        }
        this.method_1647();
        if (this.field_1685 !== null && this.field_1685.method_1610() === arg0) {
            return false;
        }
        this.field_1686 = arg0;
        this.field_1687 = 0;
        this.field_1688 = arg2;
        return true;
    }

    // 854 obf: bootstrap.bxl._mdz
    method_1651(arg0: number, arg1?: boolean): undefined {
        if (arg0 === null) {
            this.field_1684 = null;
            this.field_1682 = -1;
            return;
        }
        if (arg0 === -1) {
            return;
        }
        if (this.field_1682 === arg0) {
            this.field_1683 = arg1 === true;
            return;
        }
        if (this.field_1681 !== null && this.field_1681.method_1610() === arg0) {
            return;
        }
        this.field_1684 = null;
        this.field_1682 = arg0;
        this.field_1683 = arg1 === true;
        return;
    }

    // 854 obf: bootstrap.bxl._gwr
    method_134(): boolean {
        return (
            this.field_1681 !== null ||
            this.field_1684 !== null ||
            this.field_1682 !== -1 ||
            this.field_1685 !== null ||
            this.field_1689 !== null ||
            this.field_1686 !== -1
        );
    }

    // 854 obf: bootstrap.bxl._meb
    method_1652(): void;
    method_1652(this: AnimatedModel): void {
        this.field_1690 = true;
        this.field_1684 = null;
        this.field_1682 = -1;
        if (this.field_1685 !== null) {
            this.field_773.method_131();
        }
        method_4629(this, null, null);
        this.method_1647();
    }

    // 854 obf: bootstrap.bxl._med
    method_1653(arg0: number, arg1: number): number {
        return arg1 + Math.pow(2, 33) * arg0;
    }

    // 854 obf: bootstrap.bxl._mee
    method_1654(arg0: number, arg1: number): unknown {
        return this.field_1680.find(this.method_1653(arg0, arg1));
    }

    // 854 obf: bootstrap.bxl._meg
    method_1655(
        arg0: {
            // 854 obf: bootstrap._bjt
            method_1610: () => number;
        } | null,
        arg1: number
    ): void {
        (this.field_1680.put as ((arg0_2: typeof arg0, arg1: number, arg2: number) => void) & typeof this.field_1680.put)(
            arg0,
            1,
            this.method_1653(arg0!.method_1610(), arg1)
        );
    }

    // 854 obf: bootstrap.bxl._mei
    method_1656(arg0: unknown, arg1: number, arg2: ModelRT7, arg3: Model): void;
    method_1656(this: AnimatedModel, arg0: unknown, arg1: number, arg2: ModelRT7, arg3: Model): void {
        if (this.field_1682 !== -1 && this.field_1684 === null) {
            const var1: unknown = this.method_1654(this.field_1682, arg1);
            if (var1 !== null) {
                (this.field_1684 as AnimationWrapper | {} | null | undefined) = var1;
            } else {
                this.field_1684 = new AnimationWrapper({
                    id: this.field_1682,
                    field_1662: this.field_1662,
                    field_1660: this.field_1660,
                    method_1592: this.method_1592,
                    field_1664: this.field_1664,
                    field_1654: this.field_1654,
                    field_1651: field_5374,
                    field_1657: this.field_1657
                });
            }
            this.field_1684!.method_1612(this.field_1683);
        }
        if (this.field_1684 !== null) {
            if ((this.field_1684.method_1616 as ((arg0_2: unknown, arg1: unknown, arg2: number, arg3_2: number, arg4: typeof arg3, arg5: typeof arg0) => boolean) & typeof this.field_1684.method_1616)(this.field_1662, this.field_1679, AssetPriority.field_317, arg1, arg3, arg0)) {
                if (this.field_1690 && (this.field_1681 === null || this.field_1681.method_1610() !== this.field_1684.method_1610())) {
                    this.field_1690 = false;
                }
                method_4628(this, this.field_1684, arg2);
                this.method_1655(this.field_1681, arg1);
                this.field_1684 = null;
                this.field_1682 = -1;
            }
        }
        if (this.field_1686 !== -1 && this.field_1689 === null) {
            const var2: unknown = this.method_1654(this.field_1686, arg1);
            if (var2 !== null) {
                (this.field_1689 as AnimationWrapper | {} | null | undefined) = var2;
                this.field_1689!.method_1620(arg0, this.field_1687, this.field_1688);
            } else {
                this.field_1689 = new AnimationWrapper({
                    id: this.field_1686,
                    field_1662: this.field_1662,
                    field_1660: this.field_1660,
                    method_1592: this.method_1592,
                    field_1664: this.field_1664,
                    field_1654: this.field_1654,
                    field_1661: this.field_1687,
                    field_1651: field_5375,
                    field_1663: this.field_1688
                });
            }
            this.field_1689!.method_1612(false);
        }
        if (this.field_1689 !== null) {
            if ((this.field_1689.method_1616 as ((arg0_2: unknown, arg1: unknown, arg2: number, arg3_2: number, arg4: typeof arg3, arg5: typeof arg0) => boolean) & typeof this.field_1689.method_1616)(this.field_1662, this.field_1679, AssetPriority.field_317, arg1, arg3, arg0)) {
                (this.field_1689.method_87 as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof this.field_1689.method_87)(
                    arg0,
                    false
                );
                if (!this.field_1689.field_1668!.method_790()) {
                    method_4629(this, this.field_1689, arg2);
                    this.method_1655(this.field_1685, arg1);
                    this.method_1647();
                    this.field_773.method_131();
                }
            }
        }
    }

    // 854 obf: bootstrap.bxl._is
    method_1616(arg0: unknown, arg1: unknown, arg2: ModelRT7, arg3: Model): boolean;
    method_1616(this: AnimatedModel, arg0: unknown, arg1: unknown, arg2: ModelRT7, arg3: Model): boolean {
        if (arg2 !== this.field_1693 || arg3 !== this.field_1694) {
            this.field_1693 = arg2;
            this.field_1694 = arg3;
            this.field_1684 = null;
            this.method_1646();
            if (!this.method_1643() && this.field_1685 !== null) {
                this.field_1686 = this.field_1685.method_1610();
            }
            if (!this.method_1639() && this.field_1681 !== null) {
                this.field_1682 = this.field_1681.method_1610();
                this.field_1683 = this.field_1681.method_1613();
            } else if (!this.method_1639()) {
                (
                    method_4628 as ((
                        arg0: AnimatedModel,
                        arg1: {
                            method_1610: () => number;
                            method_1613: () => boolean;
                            method_587: () => boolean;
                            method_87: (arg0: unknown, arg1: unknown) => void;
                            method_789: () => unknown;
                            method_64: (arg0: unknown) => void;
                            method_794: (arg0: AnimationBlender, arg1: boolean) => void;
                            method_729: () => boolean;
                        } | null,
                        arg2_2: typeof arg2
                    ) => void) &
                        typeof method_4628
                )(this, this.field_1681, arg2);
            }
        }
        if (arg2 !== null && arg2.method_910() !== undefined) {
            if (this.field_1673 === null) {
                this.field_1673 = new ParticleSystem({ field_261: arg1 });
            }
        } else if (this.field_1673 !== null) {
            this.field_1673.method_302();
            this.field_1673 = null;
        }

        if (arg3 !== null && arg2 !== null && (this.method_1643() || this.method_1639())) {
            this.method_1656(arg0, arg3.method_1636(), arg2, arg3);
            return (this.field_1685 !== null && this.field_1685.method_587()) || (this.field_1681 !== null && this.field_1681.method_587());
        }
        return true;
    }

    // 854 obf: bootstrap.bxl._mek
    method_1657(arg0: unknown, arg1: unknown): AnimationBlender | null;
    method_1657(this: AnimatedModel, arg0: number, arg1: number): AnimationBlender | null {
        if (this.field_1685 !== null && this.field_1685.method_587()) {
            if (this.field_1655 > 0) {
                this.field_1685.method_1589(this.field_1655);
            }
            this.field_1655 = 0;
            this.field_1685.method_87(arg0, arg1);
            if (this.field_1685.method_789()) {
                this.field_773.method_131();
                method_4629(this, null, null);
            }
        }
        if (this.field_1681 !== null && this.field_1681.method_587()) {
            this.field_1681.method_87(arg0, arg1);
            if (this.field_1681.method_789()) {
                this.field_1681.method_64(arg0);
            }
        }
        return this.method_1658();
    }

    // 854 obf: bootstrap.bxl._mel
    method_1658(): AnimationBlender | null {
        let var1 = false;
        if (this.field_1681 !== null && this.field_1681.method_587() && (this.field_1685 === null || !this.field_1681.method_1613())) {
            this.field_1681.method_794(this.field_773, false);
            var1 = true;
        }
        if (this.field_1685 !== null && this.field_1685.method_587()) {
            const var2 = this.field_1681 !== null && !this.field_1681.method_1613();
            this.field_1685.method_794(this.field_773, var2);
            var1 = true;
        }
        if (var1) {
            return this.field_773;
        } else {
            return null;
        }
    }

    // 854 obf: bootstrap.bxl._men
    method_1659(arg0: unknown, arg1: unknown): void {
        this.method_1660(arg1);
        this.method_1662(arg0);
    }

    // 854 obf: bootstrap.bxl._mep
    method_1660(arg0: unknown): void;
    method_1660(this: AnimatedModel, arg0: Float32Array | undefined): void {
        if (this.field_1673 !== null && this.method_1649() !== null && this.field_1684 === null && this.field_1689 === null) {
            (
                this.method_1649() as ReturnType<typeof this.method_1649> & {
                    method_934: (arg0: ParticleSystem, arg1: Float32Array | undefined, arg2: AnimationBlender | null) => void;
                }
            ).method_934(this.field_1673, arg0, this.method_1658());
        }
    }

    // 854 obf: bootstrap.bxl._meq
    method_1661(arg0: unknown, arg1: unknown, arg2: unknown): void {
        if (this.field_1673 !== null && this.method_1649() !== null && this.field_1684 === null && this.field_1689 === null) {
            (
                this.field_1673.method_612 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) &
                    typeof this.field_1673.method_612
            )(arg0, arg1, arg2);
        }
    }

    // 854 obf: bootstrap.bxl._mer
    method_1662(arg0: unknown): void {
        if (this.field_1673 !== null && this.method_1649() !== null && this.field_1684 === null && this.field_1689 === null) {
            (this.field_1673.mainDraw as ((arg0_2: typeof arg0) => void) & typeof this.field_1673.mainDraw)(arg0);
        }
    }

    // 854 obf: bootstrap.bxl._meu
    method_1663(): boolean;
    method_1663(this: AnimatedModel): boolean {
        let var1 = false;
        if (this.field_1689 !== null && this.field_1689.method_1623()) {
            this.method_1647();
            var1 = true;
        }
        if (this.field_1685 !== null && this.field_1685.method_1623()) {
            method_4629(this, null, null);
            this.field_773.method_131();
            if (this.field_1689 === null) {
                var1 = true;
            }
        }
        return var1;
    }

    // 854 obf: bootstrap.bxl._bkw
    method_729(): boolean {
        if (this.field_1685 !== null) {
            return this.field_1685.method_729();
        }
        if (this.field_1681 !== null) {
            return this.field_1681.method_729();
        }
        return false;
    }

    // 854 obf: bootstrap.bxl._mev
    method_1664(arg0: number): void {
        this.field_1655 = arg0;
    }

    // 854 obf: bootstrap.bxl._jl
    method_302(): void;
    method_302(this: AnimatedModel): void {
        if (this.field_1673 !== null) {
            this.field_1673.method_302();
            this.field_1673 = null;
        }
        method_4629(this, null, null);
        method_4628(this, null, null);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.bxl.a
const method_4628 = (arg0: AnimatedModel, arg1: AnimationWrapper | null, arg2: ModelRT7 | null): void => {
    if (arg0.field_1673 !== null) {
        arg0.field_1673.method_1635();
    }
    const var1 = arg0.field_1691;
    (arg0.field_1681 as
        | {
              method_1610: () => number;
              method_1613: () => boolean;
              method_587: () => boolean;
              method_87: (arg0: unknown, arg1: unknown) => void;
              method_789: () => unknown;
              method_64: (arg0: unknown) => void;
              method_794: (arg0: AnimationBlender, arg1: boolean) => void;
              method_729: () => boolean;
          }
        | AnimationWrapper
        | null) = arg1;
    arg0.field_1691 = arg2;
    if (arg2 !== null) {
        arg2.method_129();
    }
    if (var1 !== null) {
        var1.method_128();
    }
};

// 854 obf: bootstrap.bxl.c
const method_4629 = (arg0: AnimatedModel, arg1: AnimationWrapper | null, arg2: ModelRT7 | null): void => {
    if (arg0.field_1673 !== null) {
        arg0.field_1673.method_1635();
    }
    const var1 = arg0.field_1692;
    (arg0.field_1685 as
        | {
              method_1610: () => number;
              method_587: () => boolean;
              method_1589: (arg0: number) => void;
              method_87: (arg0: unknown, arg1: unknown) => void;
              method_789: () => unknown;
              method_794: (arg0: AnimationBlender, arg1: boolean) => void;
              method_1623: () => boolean;
              method_729: () => boolean;
          }
        | AnimationWrapper
        | null) = arg1;
    arg0.field_1692 = arg2;
    if (arg2 !== null) {
        arg2.method_129();
    }
    if (var1 !== null) {
        var1.method_128();
    }
};
