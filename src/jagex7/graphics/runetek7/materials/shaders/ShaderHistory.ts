import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 780 obf: bootstrap.uy.a

// 780 obf: bootstrap.uy
export class ShaderHistory {
    // 780 obf: bootstrap.uy.list
    readonly list: {
        // 780 obf: bootstrap.uy.a._duv
        field_792: unknown;
        // 780 obf: bootstrap.uy.a._duw
        field_793: EffectList;
        // 780 obf: bootstrap.uy.a._dux
        field_272: number;
    }[];

    // 780 obf: bootstrap.uy.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 780 obf: bootstrap.uy.a._duv
            field_792: unknown;
            // 780 obf: bootstrap.uy.a._duw
            field_793: EffectList;
            // 780 obf: bootstrap.uy.a._dux
            field_272: number;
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
                    const var5 = var4.method_256(arg0.substring(var1, var2));
                    var1 = var2 + 1;
                    const var6 = arg0.indexOf(',', var1);
                    const var7 = parseInt(arg0.substring(var1, var6));
                    var1 = var6 + 1;
                    if (!isNaN(var3) && var5) {
                        this.method_550(ShaderType.method_549(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 780 obf: bootstrap.uy._duz
    getRecents(): {
        // 780 obf: bootstrap.uy.a._duv
        field_792: unknown;
        // 780 obf: bootstrap.uy.a._duw
        field_793: EffectList;
        // 780 obf: bootstrap.uy.a._dux
        field_272: number;
    }[] {
        return this.list;
    }

    // 780 obf: bootstrap.uy.getSize
    getSize(): number {
        return this.list.length;
    }

    // 780 obf: bootstrap.uy._dvb
    method_550(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_4162(arg0, arg1, arg2));
    }

    // 780 obf: bootstrap.uy._dvc
    method_551(arg0: unknown): void;
    method_551(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_793.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 780 obf: bootstrap.uy._dvd
    method_552(arg0: unknown): void;
    method_552(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_272 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 780 obf: bootstrap.uy._dve
    method_553(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_792 as { id: string }).id + ':' + var3.field_793.toString() + ':' + var3.field_272 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: bootstrap.uy.a
const method_4162 = function initializeShaderHistoryAInstance(
    this: {
        // 780 obf: bootstrap.uy.a._duv
        field_792: unknown;
        // 780 obf: bootstrap.uy.a._duw
        field_793: EffectList;
        // 780 obf: bootstrap.uy.a._dux
        field_272: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_792 = arg0;
    this.field_793 = arg1;
    this.field_272 = arg2;
} as {
    // 780 obf: bootstrap.uy.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 780 obf: bootstrap.uy.a._duv
        field_792: unknown;
        // 780 obf: bootstrap.uy.a._duw
        field_793: EffectList;
        // 780 obf: bootstrap.uy.a._dux
        field_272: number;
    };

    // 780 obf: bootstrap.uy.a.<init>
    (
        this: {
            // 780 obf: bootstrap.uy.a._duv
            field_792: unknown;
            // 780 obf: bootstrap.uy.a._duw
            field_793: EffectList;
            // 780 obf: bootstrap.uy.a._dux
            field_272: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 780 obf: bootstrap.uy.a.prototype
    prototype: object;
};
