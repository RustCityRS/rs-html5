import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 858 obf: bootstrap.cab.a

// 858 obf: bootstrap.cab
export class ShaderHistory {
    // 858 obf: bootstrap.cab.list
    list: {
        // 858 obf: bootstrap.cab.a._dut
        field_311: unknown;
        // 858 obf: bootstrap.cab.a._duv
        field_312: EffectList;
        // 858 obf: bootstrap.cab.a._dux
        field_313: number;
    }[];

    // 858 obf: bootstrap.cab.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 858 obf: bootstrap.cab.a._dut
            field_311: unknown;
            // 858 obf: bootstrap.cab.a._duv
            field_312: EffectList;
            // 858 obf: bootstrap.cab.a._dux
            field_313: number;
        }>(0);
        if (arg0 !== undefined) {
            try {
                let var1 = 0;
                while (true) {
                    let var2 = arg0.indexOf(':', var1);
                    const var3 = parseInt(arg0.substring(var1, var2));
                    var1 = var2 + 1;
                    var2 = arg0.indexOf(':', var1);
                    const var4 = new EffectList();
                    const var5 = var4.fromString(arg0.substring(var1, var2));
                    var1 = var2 + 1;
                    const var6 = arg0.indexOf(',', var1);
                    const var7 = parseInt(arg0.substring(var1, var6));
                    var1 = var6 + 1;
                    if (!isNaN(var3) && var5) {
                        this.method_154(ShaderType.method_153(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 858 obf: bootstrap.cab._duy
    getRecents(): {
        // 858 obf: bootstrap.cab.a._dut
        field_311: unknown;
        // 858 obf: bootstrap.cab.a._duv
        field_312: EffectList;
        // 858 obf: bootstrap.cab.a._dux
        field_313: number;
    }[] {
        return this.list;
    }

    // 858 obf: bootstrap.cab.getSize
    getSize(): number {
        return this.list.length;
    }

    // 858 obf: bootstrap.cab._dva
    method_154(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_2990(arg0, arg1, arg2));
    }

    // 858 obf: bootstrap.cab._dvb
    method_155(arg0: unknown): void;
    method_155(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_312.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 858 obf: bootstrap.cab._dvc
    method_156(arg0: unknown): void;
    method_156(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_313 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 858 obf: bootstrap.cab._dve
    method_157(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_311 as { id: string }).id + ':' + var3.field_312.toString() + ':' + var3.field_313 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: bootstrap.cab.a
const method_2990 = function initializeShaderHistoryAInstance(
    this: {
        // 858 obf: bootstrap.cab.a._dut
        field_311: unknown;
        // 858 obf: bootstrap.cab.a._duv
        field_312: EffectList;
        // 858 obf: bootstrap.cab.a._dux
        field_313: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_311 = arg0;
    this.field_312 = arg1;
    this.field_313 = arg2;
} as {
    // 858 obf: bootstrap.cab.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 858 obf: bootstrap.cab.a._dut
        field_311: unknown;
        // 858 obf: bootstrap.cab.a._duv
        field_312: EffectList;
        // 858 obf: bootstrap.cab.a._dux
        field_313: number;
    };

    // 858 obf: bootstrap.cab.a.<init>
    (
        this: {
            // 858 obf: bootstrap.cab.a._dut
            field_311: unknown;
            // 858 obf: bootstrap.cab.a._duv
            field_312: EffectList;
            // 858 obf: bootstrap.cab.a._dux
            field_313: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 858 obf: bootstrap.cab.a.prototype
    prototype: object;
};
