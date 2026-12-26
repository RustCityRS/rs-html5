import type { Packet } from '../../../../bytepacking/Packet';
import { Js5FetchPriority } from '../../../../constants/Js5FetchPriority';
import { MapConstants } from '../../../../constants/MapConstants';
import { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { RAWDecoder } from '../../../../image/RAWDecoder';
import { Js5Archive } from '../Js5Archive';
import { VarDomainType } from '../vartype/constants/VarDomainType';
import { Triangulate } from './Triangulate';

// 789 obf: bootstrap.pk.b
const field_5312 = false;

// 789 obf: bootstrap.pk
export class MapElementType {
    // 789 obf: bootstrap.pk._he
    readonly field_1624: {
        method_1866: (arg0: number) => unknown;
        method_1591: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
        method_1867: (arg0: Texture2D, arg1: number) => void;
        method_1868: () => unknown;
        method_1869: () => { method_1829: (arg0: unknown, arg1: number) => unknown };
    };
    // 789 obf: bootstrap.pk._hc
    readonly myID: unknown;
    // 789 obf: bootstrap.pk._jtd
    graphic: number;
    // 789 obf: bootstrap.pk._stp
    private field_1900: number;
    // 789 obf: bootstrap.pk.text
    text: unknown;
    // 789 obf: bootstrap.pk._svl
    field_1901!: number;
    // 789 obf: bootstrap.pk._sts
    private field_1902: number;
    // 789 obf: bootstrap.pk._stt
    private field_1903: number;
    // 789 obf: bootstrap.pk._stu
    private field_1904: number;
    // 789 obf: bootstrap.pk._stv
    private field_1905: number;
    // 789 obf: bootstrap.pk._stw
    private field_1906: boolean;
    // 789 obf: bootstrap.pk._sty
    private field_1907: boolean;
    // 789 obf: bootstrap.pk._sua
    field_1908: boolean;
    // 789 obf: bootstrap.pk._suc
    private field_1909: string[] | undefined;
    // 789 obf: bootstrap.pk._svv
    private field_1910: unknown;
    // 789 obf: bootstrap.pk._sue
    field_1911: number;
    // 789 obf: bootstrap.pk._svn
    field_1912!: number;
    // 789 obf: bootstrap.pk._svo
    field_1913!: number;
    // 789 obf: bootstrap.pk._sug
    private field_1914: number;
    // 789 obf: bootstrap.pk._sui
    private field_1915: number;
    // 789 obf: bootstrap.pk._svw
    field_1916!: number;
    // 789 obf: bootstrap.pk._svx
    field_1917!: number;
    // 789 obf: bootstrap.pk._suk
    private field_1918: number;
    // 789 obf: bootstrap.pk._sul
    private field_1919: number;
    // 789 obf: bootstrap.pk._sun
    private readonly field_1920:
        | {
              field_1921: Int32Array;
              field_1922: number;
              field_1923: Uint32Array | undefined;
              field_1924: Int32Array | undefined;
              field_1925: unknown;
              field_1926: number;
              field_1927: number;
              field_1928: number;
              field_1929: number;
              field_1930: number;
              field_1931: number;
              field_1932: number;
          }
        | undefined;
    // 789 obf: bootstrap.pk._suo
    private field_1933: number;
    // 789 obf: bootstrap.pk._sup
    private field_1934: number;
    // 789 obf: bootstrap.pk._qdm
    field_1935: boolean;
    // 789 obf: bootstrap.pk._krq
    field_1936: number;
    // 789 obf: bootstrap.pk.params
    params: Record<number, string | number> | null;

    // 789 obf: bootstrap.pk.<init>
    constructor(arg0: {
        // 789 obf: bootstrap._hc
        myID: unknown;
        // 789 obf: bootstrap._he
        field_1624: unknown;
    }) {
        if (arg0.myID === undefined || arg0.field_1624 === undefined) {
            throw new Error('1165 ');
        }

        this.myID = arg0.myID;
        this.field_1624 = arg0.field_1624 as {
            method_1866: (arg0: number) => unknown;
            method_1591: () => { getFile: (arg0: unknown, arg1: number, arg2: number, arg3: number) => unknown };
            method_1867: (arg0: Texture2D, arg1: number) => void;
            method_1868: () => unknown;
            method_1869: () => { method_1829: (arg0: unknown, arg1: number) => unknown };
        };

        this.graphic = -1;
        this.field_1900 = -1;

        this.field_1902 = -1;
        this.field_1903 = 0;
        this.field_1904 = 0;
        this.field_1905 = 0;
        this.field_1906 = true;
        this.field_1907 = false;
        this.field_1908 = true;
        this.field_1909 = undefined;

        this.field_1911 = -1;

        this.field_1914 = -1;
        this.field_1915 = -1;

        this.field_1918 = -1;
        this.field_1919 = -1;
        this.field_1920 = undefined;
        this.field_1933 = 0;
        this.field_1934 = 0;
        this.field_1935 = true;
        this.field_1936 = -1;
        this.params = null;
    }

    // 789 obf: bootstrap.pk._hj
    method_741(): unknown {
        return this.myID;
    }

    // 789 obf: bootstrap.pk._suq
    method_1870(): boolean {
        return this.field_1935;
    }

    // 789 obf: bootstrap.pk._jup
    method_1871(): number {
        return this.graphic;
    }

    // 789 obf: bootstrap.pk._sus
    method_1872(): number {
        return this.field_1900;
    }

    // 789 obf: bootstrap.pk._etz
    method_931(): unknown {
        return this.text;
    }

    // 789 obf: bootstrap.pk._sut
    method_1873(): number {
        return this.field_1901;
    }

    // 789 obf: bootstrap.pk._suu
    method_1874(): number {
        return this.field_1902;
    }

    // 789 obf: bootstrap.pk._suw
    method_1875(): number {
        return this.field_1903;
    }

    // 789 obf: bootstrap.pk._suy
    method_1876(): number {
        return this.field_1933;
    }

    // 789 obf: bootstrap.pk._suz
    method_1877(): number {
        return this.field_1934;
    }

    // 789 obf: bootstrap.pk._svb
    method_1878(): number {
        return this.field_1904;
    }

    // 789 obf: bootstrap.pk._svc
    method_1879(): number {
        return this.field_1905;
    }

    // 789 obf: bootstrap.pk._sve
    method_1880(): boolean {
        return this.field_1907;
    }

    // 789 obf: bootstrap.pk._svf
    method_1881(): boolean {
        return this.field_1906;
    }

    // 789 obf: bootstrap.pk._kuf
    method_1882(): number {
        return this.field_1936;
    }

    // 789 obf: bootstrap.pk._svg
    method_1883():
        | {
              field_1921: Int32Array;
              field_1922: number;
              field_1923: Uint32Array | undefined;
              field_1924: Int32Array | undefined;
              field_1925: unknown;
              field_1926: number;
              field_1927: number;
              field_1928: number;
              field_1929: number;
              field_1930: number;
              field_1931: number;
              field_1932: number;
          }
        | undefined {
        return this.field_1920;
    }

    // 789 obf: bootstrap.pk._bgk
    method_1884(): Record<number, string | number> | null {
        return this.params;
    }

    // 789 obf: bootstrap.pk._svh
    method_1885(): string[] | undefined {
        return this.field_1909;
    }

    // 789 obf: bootstrap.pk._svj
    method_1886(): unknown {
        return this.field_1910;
    }

    // 789 obf: bootstrap.pk.getParam
    getParam(arg0: number, arg1: string | number): string | number {
        return this.params?.[arg0] ?? arg1;
    }

    // 789 obf: bootstrap.pk.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1166 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.method_1887(arg0, var1);
        }
    }

    // 789 obf: bootstrap.pk._xl
    method_1887(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.graphic = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.field_1900 = arg0.gSmart2or4null();
        } else if (arg1 === 3) {
            this.text = arg0.method_305();
        } else if (arg1 === 4) {
            this.field_1901 = (arg0.g3() << 8) | 255;
        } else if (arg1 === 5) {
            this.field_1902 = (arg0.g3() << 8) | 255;
        } else if (arg1 === 6) {
            this.field_1903 = arg0.g1();
        } else if (arg1 === 7) {
            const var1 = arg0.g1();
            if ((var1 & 1) === 0) {
                this.field_1906 = false;
            }
            if ((var1 & 2) === 2) {
                this.field_1907 = true;
            }
        } else if (arg1 === 8) {
            this.field_1908 = arg0.g1() === 1;
        } else if (arg1 === 9) {
            this.field_1914 = arg0.method_46();
            if (this.field_1914 === 65535) {
                this.field_1914 = -1;
            }
            this.field_1915 = arg0.method_46();
            if (this.field_1915 === 65535) {
                this.field_1915 = -1;
            }
            this.field_1912 = arg0.g4();
            this.field_1913 = arg0.g4();
        } else if (arg1 >= 10 && arg1 <= 14) {
            if (this.field_1909 === undefined) {
                this.field_1909 = new Array<string>(5);
            }
            this.field_1909[arg1 - 10] = arg0.method_305();
        } else if (arg1 === 15) {
            this.method_1888();
            const var2 = arg0.g1();
            this.field_1920!.field_1921 = new Int32Array(var2 * 2);
            for (let var3 = 0; var3 < var2 * 2; var3++) {
                this.field_1920!.field_1921[var3] = arg0.method_292() * MapConstants.field_101;
            }
            let var4 = arg0.g4();
            this.field_1920!.field_1922 = ((var4 & 0xffffff) << 8) | ((var4 >> 24) & 255);
            const var5 = arg0.g1();
            this.field_1920!.field_1923 = new Uint32Array(var5);
            for (let var6 = 0; var6 < var5; var6++) {
                var4 = arg0.g4();
                this.field_1920!.field_1923[var6] = ((var4 & 0xffffff) << 8) | ((var4 >> 24) & 255);
            }
            this.field_1920!.field_1924 = new Int32Array(var2);
            for (let var7 = 0; var7 < var2; var7++) {
                this.field_1920!.field_1924[var7] = arg0.method_48();
            }
            if (this.field_1920!.field_1921[0] === this.field_1920!.field_1921[this.field_1920!.field_1921.length - 2] && this.field_1920!.field_1921[1] === this.field_1920!.field_1921[this.field_1920!.field_1921.length - 1]) {
                const var8 = new Int32Array(this.field_1920!.field_1921.length - 2);
                for (let var9 = 0; var9 < this.field_1920!.field_1921.length - 2; var9++) {
                    var8[var9] = this.field_1920!.field_1921[var9];
                }
                this.field_1920!.field_1921 = var8;
            }
            this.field_1920!.field_1925 = Triangulate.method_1865(this.field_1920!.field_1921);
        } else if (arg1 === 16) {
            this.field_1935 = false;
        } else if (arg1 === 17) {
            this.field_1910 = arg0.method_305();
        } else if (arg1 === 18) {
            this.field_1911 = arg0.gSmart2or4null();
        } else if (arg1 === 19) {
            this.field_1936 = arg0.method_46();
        } else if (arg1 === 20) {
            this.field_1918 = arg0.method_46();
            if (this.field_1918 === 65535) {
                this.field_1918 = -1;
            }
            this.field_1919 = arg0.method_46();
            if (this.field_1919 === 65535) {
                this.field_1919 = -1;
            }
            this.field_1916 = arg0.g4();
            this.field_1917 = arg0.g4();
        } else if (arg1 === 21) {
            const var10 = arg0.g4();
            this.field_1905 = ((var10 & 0xffffff) << 8) | ((var10 >> 24) & 255);
        } else if (arg1 === 22) {
            const var11 = arg0.g4();
            this.field_1904 = ((var11 & 0xffffff) << 8) | ((var11 >> 24) & 255);
        } else if (arg1 === 23) {
            this.method_1888();
            this.field_1920!.field_1926 = arg0.g1();
            this.field_1920!.field_1927 = arg0.g1();
            this.field_1920!.field_1928 = arg0.g1();
        } else if (arg1 === 24) {
            this.field_1933 = arg0.method_292() * MapConstants.field_101;
            this.field_1934 = arg0.method_292() * MapConstants.field_101;
        } else if (arg1 === 249) {
            const var12 = arg0.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let var13 = 0; var13 < var12; var13++) {
                const var14 = arg0.g1() === 1;
                const var15 = arg0.g3();
                if (var14) {
                    this.params[var15] = arg0.method_305();
                } else {
                    this.params[var15] = arg0.g4s();
                }
            }
        }
    }

    // 789 obf: bootstrap.pk._bhq
    postDecode(): void {
        if (this.field_1920 !== undefined) {
            for (let var1 = 0; var1 < this.field_1920.field_1921.length; var1 += 2) {
                const var2 = this.field_1920.field_1921[var1] / MapConstants.field_101;
                const var3 = this.field_1920.field_1921[var1 + 1] / MapConstants.field_101;
                if (var2 < this.field_1920.field_1929) {
                    this.field_1920.field_1929 = var2;
                } else if (var2 > this.field_1920.field_1930) {
                    this.field_1920.field_1930 = var2;
                }

                if (var3 < this.field_1920.field_1931) {
                    this.field_1920.field_1931 = var3;
                } else if (var3 > this.field_1920.field_1932) {
                    this.field_1920.field_1932 = var3;
                }
            }
        }
    }

    // 789 obf: bootstrap.pk._swl
    method_1888(): undefined {
        if (this.field_1920 !== undefined) {
            return;
        }
        (this.field_1920 as
            | {
                  field_1921: Int32Array;
                  field_1922: number;
                  field_1923: Uint32Array | undefined;
                  field_1924: Int32Array | undefined;
                  field_1925: unknown;
                  field_1926: number;
                  field_1927: number;
                  field_1928: number;
                  field_1929: number;
                  field_1930: number;
                  field_1931: number;
                  field_1932: number;
              }
            | {
                  field_1921: number[];
                  field_1929: number;
                  field_1931: number;
                  field_1930: number;
                  field_1932: number;
                  field_1937: undefined;
                  field_1926: number;
                  field_1927: number;
                  field_1928: number;
                  field_1923: undefined;
                  field_1924: undefined;
              }
            | undefined) = {
            field_1921: new Array<number>(0),
            field_1929: Number.MAX_VALUE,
            field_1931: Number.MAX_VALUE,
            field_1930: -Number.MAX_VALUE,
            field_1932: -Number.MAX_VALUE,
            field_1937: undefined,
            field_1926: -1,
            field_1927: -1,
            field_1928: -1,
            field_1923: undefined,
            field_1924: undefined
        };
    }

    // 789 obf: bootstrap.pk._jze
    method_1889(arg0: unknown, arg1: unknown): unknown {
        const var1 = arg1 ? this.field_1900 : this.graphic;
        if (var1 === -1) {
            return undefined;
        }
        let var2 = this.field_1624.method_1866(var1);
        if (var2 === null) {
            const var3 = this.field_1624.method_1591();
            const var4 = var3.getFile(Js5Archive.JS5_SPRITES, var1, 0, Js5FetchPriority.field_210);
            if (var4 !== null) {
                const var5 = RAWDecoder.method_231(var4 as Packet);
                (var5[0] as { method_230: () => void }).method_230();
                const var6 = var5[0].getRGBA();
                var2 = new (
                    Texture2D as (new (arg0_2: typeof arg0, arg1: number, arg2: number, arg3: typeof var6, arg4: boolean) => Texture2D) &
                        typeof Texture2D
                )(arg0, var5[0].getWidth(), var5[0].getHeight(), var6, false);
                (var2 as { method_182: () => void }).method_182();
                this.field_1624.method_1867(var2 as Texture2D, var1);
            }
        }
        return var2;
    }

    // 789 obf: bootstrap.pk._swp
    method_1890(): boolean | null {
        if (this.field_1624.method_1868() === null) {
            return false;
        }
        let var1: number;
        if (this.field_1915 !== -1) {
            const var2: unknown = this.field_1624.method_1869().method_1829(VarDomainType.field_1665, this.field_1915);
            if (var2 === null) {
                return null;
            }
            var1 = (this.field_1624.method_1868() as { method_1643: (arg0: {} | undefined) => number }).method_1643(var2);
        } else if (this.field_1914 !== -1) {
            const var3: unknown = (
                this.field_1624.method_1869() as { method_1829: (arg0: unknown, arg1: number) => unknown } & {
                    method_1891: (arg0: number) => unknown;
                }
            ).method_1891(this.field_1914);
            if (var3 === null) {
                return null;
            }
            var1 = (this.field_1624.method_1868() as { method_1647: (arg0: {} | undefined) => number }).method_1647(var3);
        } else {
            return true;
        }

        if (var1 < this.field_1912 || var1 > this.field_1913) {
            return false;
        }
        if (this.field_1919 !== -1) {
            const var4: unknown = this.field_1624.method_1869().method_1829(VarDomainType.field_1665, this.field_1919);
            if (var4 === null) {
                return null;
            }
            var1 = (this.field_1624.method_1868() as { method_1643: (arg0: {} | undefined) => number }).method_1643(var4);
        } else if (this.field_1918 !== -1) {
            const var5: unknown = (
                this.field_1624.method_1869() as { method_1829: (arg0: unknown, arg1: number) => unknown } & {
                    method_1891: (arg0: number) => unknown;
                }
            ).method_1891(this.field_1918);
            if (var5 === null) {
                return null;
            }
            var1 = (this.field_1624.method_1868() as { method_1647: (arg0: {} | undefined) => number }).method_1647(var5);
        } else {
            return true;
        }

        if (var1 < this.field_1916 || var1 > this.field_1917) {
            return false;
        }
        return true;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
