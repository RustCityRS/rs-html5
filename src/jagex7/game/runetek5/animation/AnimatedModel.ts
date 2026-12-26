import type { Model } from '../../../graphics/runetek5/model/Model';
import type { ModelRT7 } from '../../../graphics/runetek7/model/ModelRT7';
import { LRUCache } from '../../../datastructure/LRUCache';
import { AnimationConstants } from '../../../graphics/runetek7/animation/AnimationConstants';
import { ParticleSystem } from '../../../graphics/runetek7/particles/ParticleSystem';
import { AssetPriority } from '../assetbuilder/AssetPriority';
import { AnimationBlender } from './AnimationBlender';
import { AnimationWrapper } from './AnimationWrapper';

// Candidate method: _blr = isModifiesAlpha
// Candidate method: _fvw = setAnimation
// Candidate method: _ih = build
// Candidate method: _je = destroy

// 831 obf: bootstrap.biw.g
const field_5465 = 0;
// 831 obf: bootstrap.biw.b
const field_5466 = 1;
// 831 obf: bootstrap.biw.e
const field_5467 = false;
// 831 obf: bootstrap.biw
export class AnimatedModel {
    // 831 obf: bootstrap.biw._il
    readonly field_1946: unknown;
    // 831 obf: bootstrap.biw._clp
    readonly field_1973: unknown;
    // 831 obf: bootstrap.biw._mdo
    private readonly field_1974: LRUCache;
    // 831 obf: bootstrap.biw._fus
    field_1354: AnimationBlender;
    // 831 obf: bootstrap.biw._bkd
    field_1820: boolean;
    // 831 obf: bootstrap.biw._io
    field_1814: number;
    // 831 obf: bootstrap.biw._is
    readonly method_1482: unknown;
    // 831 obf: bootstrap.biw._mdq
    readonly field_1948: unknown;
    // 831 obf: bootstrap.biw._mds
    field_1975: {
        method_1501: () => number;
        method_1504: () => boolean;
        method_815: () => boolean;
        method_1367: (arg0: unknown, arg1: unknown) => void;
        method_1083: () => unknown;
        method_154: (arg0: unknown) => void;
        method_1088: (arg0: AnimationBlender, arg1: boolean) => void;
        method_651: () => boolean;
    } | null;
    // 831 obf: bootstrap.biw._mdt
    private field_1976: number;
    // 831 obf: bootstrap.biw._mdv
    private field_1977: boolean;
    // 831 obf: bootstrap.biw._mdx
    private field_1978: AnimationWrapper | null;
    // 831 obf: bootstrap.biw._mdy
    readonly field_1979: AnimationWrapper | null;
    // 831 obf: bootstrap.biw._mdz
    private field_1980: number;
    // 831 obf: bootstrap.biw._mea
    private field_1981: number;
    // 831 obf: bootstrap.biw._meb
    private field_1982: unknown;
    // 831 obf: bootstrap.biw._mec
    private field_1983: AnimationWrapper | null;
    // 831 obf: bootstrap.biw._jvm
    field_1825: ParticleSystem | null;
    // 831 obf: bootstrap.biw._bkb
    field_1817: boolean;
    // 831 obf: bootstrap.biw._mee
    private field_1984: boolean;
    // 831 obf: bootstrap.biw._mef
    field_1985: ModelRT7 | null;
    // 831 obf: bootstrap.biw._meh
    field_1986: ModelRT7 | null;
    // 831 obf: bootstrap.biw._mej
    private field_1987: ModelRT7 | null;
    // 831 obf: bootstrap.biw._mek
    private field_1988: Model | null;
    // 831 obf: bootstrap.biw._hw
    field_1815: number;

    // 831 obf: bootstrap.biw.<init>
    constructor(arg0: unknown, arg1: unknown, arg2: boolean, arg3: number, arg4: unknown, arg5: unknown, arg6?: boolean) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('469 ');
        }
        this.field_1946 = arg0;
        this.field_1973 = arg1;
        this.field_1974 = new LRUCache({ cacheSize: 16 });
        this.field_1354 = new AnimationBlender();
        this.field_1820 = arg2 ?? false;
        this.field_1814 = AnimationConstants.field_953;
        if (arg3 !== undefined) {
            this.field_1814 = arg3;
        }
        this.method_1482 = arg4;
        this.field_1948 = arg5;
        this.field_1975 = null;
        this.field_1976 = -1;
        this.field_1977 = false;
        this.field_1978 = null;
        this.field_1979 = null;
        this.field_1980 = -1;
        this.field_1981 = 0;
        this.field_1982 = undefined;
        this.field_1983 = null;
        this.field_1825 = null;
        this.field_1817 = arg6 ?? false;
        this.field_1984 = false;
        this.field_1985 = null;
        this.field_1986 = null;
        this.field_1987 = null;
        this.field_1988 = null;
        this.field_1815 = 0;
    }

    // 831 obf: bootstrap.biw._meo
    method_1516(): {
        method_1501: () => number;
        method_1504: () => boolean;
        method_815: () => boolean;
        method_1367: (arg0: unknown, arg1: unknown) => void;
        method_1083: () => unknown;
        method_154: (arg0: unknown) => void;
        method_1088: (arg0: AnimationBlender, arg1: boolean) => void;
        method_651: () => boolean;
    } | null {
        if (this.field_1984) {
            return null;
        }
        return this.field_1975;
    }

    // 831 obf: bootstrap.biw._mep
    method_1517(): AnimationWrapper | null {
        return this.field_1978;
    }

    // 831 obf: bootstrap.biw._mer
    method_1518(): boolean {
        return this.field_1976 !== -1;
    }

    // 831 obf: bootstrap.biw._met
    method_1519(): number {
        return this.field_1976;
    }

    // 831 obf: bootstrap.biw._meu
    method_1520(): {
        method_1501: () => number;
        method_815: () => boolean;
        method_1364: (arg0: number) => void;
        method_1367: (arg0: unknown, arg1: number) => void;
        method_1083: () => boolean;
        method_1088: (arg0: AnimationBlender, arg1: boolean) => void;
        method_1514: () => boolean;
        method_651: () => boolean;
    } | null {
        return this.field_1979;
    }

    // 831 obf: bootstrap.biw._mew
    method_1521(): AnimationWrapper | null {
        return this.field_1983;
    }

    // 831 obf: bootstrap.biw._mey
    method_1522(): boolean {
        return this.field_1980 !== -1;
    }

    // 831 obf: bootstrap.biw._mez
    method_1523(): number {
        return this.field_1980;
    }

    // 831 obf: bootstrap.biw._mfb
    method_1524(): ParticleSystem | null {
        return this.field_1825;
    }

    // 831 obf: bootstrap.biw._mfd
    method_1525(): void {
        if (this.field_1983 !== null) {
            this.field_1983.method_1506();
            this.field_1983 = null;
        }
    }

    // 831 obf: bootstrap.biw._mfe
    method_1526(): void {
        this.method_1525();
        this.field_1980 = -1;
        this.field_1981 = 0;
        this.field_1982 = undefined;
    }

    // 831 obf: bootstrap.biw._mfg
    method_1527():
        | {
              method_1501: () => number;
              method_1504: () => boolean;
              method_815: () => boolean;
              method_1367: (arg0: unknown, arg1: unknown) => void;
              method_1083: () => unknown;
              method_154: (arg0: unknown) => void;
              method_1088: (arg0: AnimationBlender, arg1: boolean) => void;
              method_651: () => boolean;
          }
        | AnimationWrapper
        | null {
        return this.field_1979 ?? this.field_1975;
    }

    // 831 obf: bootstrap.biw._mfh
    method_1528(): ModelRT7 | null {
        if (this.field_1979 !== null) {
            return this.field_1986;
        }
        return this.field_1985;
    }

    // 831 obf: bootstrap.biw._fvw
    method_1529(arg0: number, arg1: unknown, arg2: unknown): boolean;
    method_1529(this: AnimatedModel, arg0: number, arg1: number, arg2: unknown): boolean {
        if (arg0 === null) {
            this.method_1526();
            method_4631(this, null, null);
            this.field_1354.method_363();
            return false;
        }
        if (arg0 === -1) {
            return false;
        }
        if (this.field_1980 === arg0) {
            return true;
        }
        this.method_1526();
        if (this.field_1979 !== null && this.field_1979.method_1501() === arg0) {
            return false;
        }
        this.field_1980 = arg0;
        this.field_1981 = 0;
        this.field_1982 = arg2;
        return true;
    }

    // 831 obf: bootstrap.biw._mfj
    method_1530(arg0: number, arg1?: boolean): undefined {
        if (arg0 === null) {
            this.field_1978 = null;
            this.field_1976 = -1;
            return;
        }
        if (arg0 === -1) {
            return;
        }
        if (this.field_1976 === arg0) {
            this.field_1977 = arg1 === true;
            return;
        }
        if (this.field_1975 !== null && this.field_1975.method_1501() === arg0) {
            return;
        }
        this.field_1978 = null;
        this.field_1976 = arg0;
        this.field_1977 = arg1 === true;
        return;
    }

    // 831 obf: bootstrap.biw._gyk
    method_1209(): boolean {
        return (
            this.field_1975 !== null ||
            this.field_1978 !== null ||
            this.field_1976 !== -1 ||
            this.field_1979 !== null ||
            this.field_1983 !== null ||
            this.field_1980 !== -1
        );
    }

    // 831 obf: bootstrap.biw._mfk
    method_1531(): void;
    method_1531(this: AnimatedModel): void {
        this.field_1984 = true;
        this.field_1978 = null;
        this.field_1976 = -1;
        if (this.field_1979 !== null) {
            this.field_1354.method_363();
        }
        method_4631(this, null, null);
        this.method_1526();
    }

    // 831 obf: bootstrap.biw._mfm
    method_1532(arg0: number, arg1: number): number {
        return arg1 + Math.pow(2, 33) * arg0;
    }

    // 831 obf: bootstrap.biw._mfn
    method_1533(arg0: number, arg1: number): unknown {
        return this.field_1974.find(this.method_1532(arg0, arg1));
    }

    // 831 obf: bootstrap.biw._mfp
    method_1534(
        arg0: {
            // 831 obf: bootstrap._bks
            method_1501: () => number;
        } | null,
        arg1: number
    ): void {
        (this.field_1974.put as ((arg0_2: typeof arg0, arg1: number, arg2: number) => void) & typeof this.field_1974.put)(
            arg0,
            1,
            this.method_1532(arg0!.method_1501(), arg1)
        );
    }

    // 831 obf: bootstrap.biw._mfr
    method_1535(arg0: unknown, arg1: number, arg2: ModelRT7, arg3: Model): void;
    method_1535(this: AnimatedModel, arg0: unknown, arg1: number, arg2: ModelRT7, arg3: Model): void {
        if (this.field_1976 !== -1 && this.field_1978 === null) {
            const var1: unknown = this.method_1533(this.field_1976, arg1);
            if (var1 !== null) {
                (this.field_1978 as AnimationWrapper | {} | null | undefined) = var1;
            } else {
                this.field_1978 = new AnimationWrapper({
                    id: this.field_1976,
                    field_1946: this.field_1946,
                    field_1820: this.field_1820,
                    method_1482: this.method_1482,
                    field_1948: this.field_1948,
                    field_1814: this.field_1814,
                    field_1617: field_5465,
                    field_1817: this.field_1817
                });
            }
            this.field_1978!.method_1503(this.field_1977);
        }
        if (this.field_1978 !== null) {
            if ((this.field_1978.method_1507 as ((arg0_2: unknown, arg1: unknown, arg2: number, arg3_2: number, arg4: typeof arg3, arg5: typeof arg0) => boolean) & typeof this.field_1978.method_1507)(this.field_1946, this.field_1973, AssetPriority.field_675, arg1, arg3, arg0)) {
                if (this.field_1984 && (this.field_1975 === null || this.field_1975.method_1501() !== this.field_1978.method_1501())) {
                    this.field_1984 = false;
                }
                method_4630(this, this.field_1978, arg2);
                this.method_1534(this.field_1975, arg1);
                this.field_1978 = null;
                this.field_1976 = -1;
            }
        }
        if (this.field_1980 !== -1 && this.field_1983 === null) {
            const var2: unknown = this.method_1533(this.field_1980, arg1);
            if (var2 !== null) {
                (this.field_1983 as AnimationWrapper | {} | null | undefined) = var2;
                this.field_1983!.method_1511(arg0, this.field_1981, this.field_1982);
            } else {
                this.field_1983 = new AnimationWrapper({
                    id: this.field_1980,
                    field_1946: this.field_1946,
                    field_1820: this.field_1820,
                    method_1482: this.method_1482,
                    field_1948: this.field_1948,
                    field_1814: this.field_1814,
                    field_1945: this.field_1981,
                    field_1617: field_5466,
                    field_1947: this.field_1982
                });
            }
            this.field_1983!.method_1503(false);
        }
        if (this.field_1983 !== null) {
            if ((this.field_1983.method_1507 as ((arg0_2: unknown, arg1: unknown, arg2: number, arg3_2: number, arg4: typeof arg3, arg5: typeof arg0) => boolean) & typeof this.field_1983.method_1507)(this.field_1946, this.field_1973, AssetPriority.field_675, arg1, arg3, arg0)) {
                (this.field_1983.method_1367 as ((arg0_2: typeof arg0, arg1: boolean) => void) & typeof this.field_1983.method_1367)(
                    arg0,
                    false
                );
                if (!this.field_1983.field_1952!.method_1084()) {
                    method_4631(this, this.field_1983, arg2);
                    this.method_1534(this.field_1979, arg1);
                    this.method_1526();
                    this.field_1354.method_363();
                }
            }
        }
    }

    // 831 obf: bootstrap.biw._ih
    method_1507(arg0: unknown, arg1: unknown, arg2: ModelRT7, arg3: Model): boolean;
    method_1507(this: AnimatedModel, arg0: unknown, arg1: unknown, arg2: ModelRT7, arg3: Model): boolean {
        if (arg2 !== this.field_1987 || arg3 !== this.field_1988) {
            this.field_1987 = arg2;
            this.field_1988 = arg3;
            this.field_1978 = null;
            this.method_1525();
            if (!this.method_1522() && this.field_1979 !== null) {
                this.field_1980 = this.field_1979.method_1501();
            }
            if (!this.method_1518() && this.field_1975 !== null) {
                this.field_1976 = this.field_1975.method_1501();
                this.field_1977 = this.field_1975.method_1504();
            } else if (!this.method_1518()) {
                (
                    method_4630 as ((
                        arg0: AnimatedModel,
                        arg1: {
                            method_1501: () => number;
                            method_1504: () => boolean;
                            method_815: () => boolean;
                            method_1367: (arg0: unknown, arg1: unknown) => void;
                            method_1083: () => unknown;
                            method_154: (arg0: unknown) => void;
                            method_1088: (arg0: AnimationBlender, arg1: boolean) => void;
                            method_651: () => boolean;
                        } | null,
                        arg2_2: typeof arg2
                    ) => void) &
                        typeof method_4630
                )(this, this.field_1975, arg2);
            }
        }
        if (arg2 !== null && arg2.method_1027() !== undefined) {
            if (this.field_1825 === null) {
                this.field_1825 = new ParticleSystem({ field_936: arg1 });
            }
        } else if (this.field_1825 !== null) {
            this.field_1825.method_420();
            this.field_1825 = null;
        }

        if (arg3 !== null && arg2 !== null && (this.method_1522() || this.method_1518())) {
            this.method_1535(arg0, arg3.method_1515(), arg2, arg3);
            return (this.field_1979 !== null && this.field_1979.method_815()) || (this.field_1975 !== null && this.field_1975.method_815());
        }
        return true;
    }

    // 831 obf: bootstrap.biw._mfs
    method_1536(arg0: unknown, arg1: unknown): AnimationBlender | null;
    method_1536(this: AnimatedModel, arg0: number, arg1: number): AnimationBlender | null {
        if (this.field_1979 !== null && this.field_1979.method_815()) {
            if (this.field_1815 > 0) {
                this.field_1979.method_1364(this.field_1815);
            }
            this.field_1815 = 0;
            this.field_1979.method_1367(arg0, arg1);
            if (this.field_1979.method_1083()) {
                this.field_1354.method_363();
                method_4631(this, null, null);
            }
        }
        if (this.field_1975 !== null && this.field_1975.method_815()) {
            this.field_1975.method_1367(arg0, arg1);
            if (this.field_1975.method_1083()) {
                this.field_1975.method_154(arg0);
            }
        }
        return this.method_1537();
    }

    // 831 obf: bootstrap.biw._mft
    method_1537(): AnimationBlender | null {
        let var1 = false;
        if (this.field_1975 !== null && this.field_1975.method_815() && (this.field_1979 === null || !this.field_1975.method_1504())) {
            this.field_1975.method_1088(this.field_1354, false);
            var1 = true;
        }
        if (this.field_1979 !== null && this.field_1979.method_815()) {
            const var2 = this.field_1975 !== null && !this.field_1975.method_1504();
            this.field_1979.method_1088(this.field_1354, var2);
            var1 = true;
        }
        if (var1) {
            return this.field_1354;
        } else {
            return null;
        }
    }

    // 831 obf: bootstrap.biw._mfv
    method_1538(arg0: unknown, arg1: unknown): void {
        this.method_1539(arg1);
        this.method_1541(arg0);
    }

    // 831 obf: bootstrap.biw._mfx
    method_1539(arg0: unknown): void;
    method_1539(this: AnimatedModel, arg0: Float32Array | undefined): void {
        if (this.field_1825 !== null && this.method_1528() !== null && this.field_1978 === null && this.field_1983 === null) {
            (
                this.method_1528() as ReturnType<typeof this.method_1528> & {
                    method_1051: (arg0: ParticleSystem, arg1: Float32Array | undefined, arg2: AnimationBlender | null) => void;
                }
            ).method_1051(this.field_1825, arg0, this.method_1537());
        }
    }

    // 831 obf: bootstrap.biw._mfz
    method_1540(arg0: unknown, arg1: unknown, arg2: unknown): void {
        if (this.field_1825 !== null && this.method_1528() !== null && this.field_1978 === null && this.field_1983 === null) {
            (
                this.field_1825.method_569 as ((arg0_2: typeof arg0, arg1_2: typeof arg1, arg2_2: typeof arg2) => void) &
                    typeof this.field_1825.method_569
            )(arg0, arg1, arg2);
        }
    }

    // 831 obf: bootstrap.biw._mga
    method_1541(arg0: unknown): void {
        if (this.field_1825 !== null && this.method_1528() !== null && this.field_1978 === null && this.field_1983 === null) {
            (this.field_1825.mainDraw as ((arg0_2: typeof arg0) => void) & typeof this.field_1825.mainDraw)(arg0);
        }
    }

    // 831 obf: bootstrap.biw._mgc
    method_1542(): boolean;
    method_1542(this: AnimatedModel): boolean {
        let var1 = false;
        if (this.field_1983 !== null && this.field_1983.method_1514()) {
            this.method_1526();
            var1 = true;
        }
        if (this.field_1979 !== null && this.field_1979.method_1514()) {
            method_4631(this, null, null);
            this.field_1354.method_363();
            if (this.field_1983 === null) {
                var1 = true;
            }
        }
        return var1;
    }

    // 831 obf: bootstrap.biw._blr
    method_651(): boolean {
        if (this.field_1979 !== null) {
            return this.field_1979.method_651();
        }
        if (this.field_1975 !== null) {
            return this.field_1975.method_651();
        }
        return false;
    }

    // 831 obf: bootstrap.biw._mgd
    method_1543(arg0: number): void {
        this.field_1815 = arg0;
    }

    // 831 obf: bootstrap.biw._je
    method_420(): void;
    method_420(this: AnimatedModel): void {
        if (this.field_1825 !== null) {
            this.field_1825.method_420();
            this.field_1825 = null;
        }
        method_4631(this, null, null);
        method_4630(this, null, null);
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.biw.a
const method_4630 = (arg0: AnimatedModel, arg1: AnimationWrapper | null, arg2: ModelRT7 | null): void => {
    if (arg0.field_1825 !== null) {
        arg0.field_1825.method_1380();
    }
    const var1 = arg0.field_1985;
    (arg0.field_1975 as
        | {
              method_1501: () => number;
              method_1504: () => boolean;
              method_815: () => boolean;
              method_1367: (arg0: unknown, arg1: unknown) => void;
              method_1083: () => unknown;
              method_154: (arg0: unknown) => void;
              method_1088: (arg0: AnimationBlender, arg1: boolean) => void;
              method_651: () => boolean;
          }
        | AnimationWrapper
        | null) = arg1;
    arg0.field_1985 = arg2;
    if (arg2 !== null) {
        arg2.method_417();
    }
    if (var1 !== null) {
        var1.method_418();
    }
};

// 831 obf: bootstrap.biw.c
const method_4631 = (arg0: AnimatedModel, arg1: AnimationWrapper | null, arg2: ModelRT7 | null): void => {
    if (arg0.field_1825 !== null) {
        arg0.field_1825.method_1380();
    }
    const var1 = arg0.field_1986;
    (arg0.field_1979 as
        | {
              method_1501: () => number;
              method_815: () => boolean;
              method_1364: (arg0: number) => void;
              method_1367: (arg0: unknown, arg1: unknown) => void;
              method_1083: () => unknown;
              method_1088: (arg0: AnimationBlender, arg1: boolean) => void;
              method_1514: () => boolean;
              method_651: () => boolean;
          }
        | AnimationWrapper
        | null) = arg1;
    arg0.field_1986 = arg2;
    if (arg2 !== null) {
        arg2.method_417();
    }
    if (var1 !== null) {
        var1.method_418();
    }
};
