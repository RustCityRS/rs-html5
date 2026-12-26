import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 831 obf: bootstrap.bbc.a

// 831 obf: bootstrap.bbc
export class ShaderHistory {
    // 831 obf: bootstrap.bbc.list
    list: {
        // 831 obf: bootstrap.bbc.a._dxk
        field_1022: unknown;
        // 831 obf: bootstrap.bbc.a._dxl
        field_1023: EffectList;
        // 831 obf: bootstrap.bbc.a._dxm
        field_1007: number;
    }[];

    // 831 obf: bootstrap.bbc.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 831 obf: bootstrap.bbc.a._dxk
            field_1022: unknown;
            // 831 obf: bootstrap.bbc.a._dxl
            field_1023: EffectList;
            // 831 obf: bootstrap.bbc.a._dxm
            field_1007: number;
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
                    const var5 = var4.method_390(arg0.substring(var1, var2));
                    var1 = var2 + 1;
                    const var6 = arg0.indexOf(',', var1);
                    const var7 = parseInt(arg0.substring(var1, var6));
                    var1 = var6 + 1;
                    if (!isNaN(var3) && var5) {
                        this.method_395(ShaderType.method_393(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 831 obf: bootstrap.bbc._dxo
    getRecents(): {
        // 831 obf: bootstrap.bbc.a._dxk
        field_1022: unknown;
        // 831 obf: bootstrap.bbc.a._dxl
        field_1023: EffectList;
        // 831 obf: bootstrap.bbc.a._dxm
        field_1007: number;
    }[] {
        return this.list;
    }

    // 831 obf: bootstrap.bbc.getSize
    getSize(): number {
        return this.list.length;
    }

    // 831 obf: bootstrap.bbc._dxp
    method_395(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_4282(arg0, arg1, arg2));
    }

    // 831 obf: bootstrap.bbc._dxr
    method_421(arg0: unknown): void;
    method_421(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_1023.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 831 obf: bootstrap.bbc._dxs
    method_422(arg0: unknown): void;
    method_422(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_1007 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 831 obf: bootstrap.bbc._dxt
    method_423(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_1022 as { id: string }).id + ':' + var3.field_1023.toString() + ':' + var3.field_1007 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.bbc.a
const method_4282 = function initializeShaderHistoryAInstance(
    this: {
        // 831 obf: bootstrap.bbc.a._dxk
        field_1022: unknown;
        // 831 obf: bootstrap.bbc.a._dxl
        field_1023: EffectList;
        // 831 obf: bootstrap.bbc.a._dxm
        field_1007: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_1022 = arg0;
    this.field_1023 = arg1;
    this.field_1007 = arg2;
} as {
    // 831 obf: bootstrap.bbc.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 831 obf: bootstrap.bbc.a._dxk
        field_1022: unknown;
        // 831 obf: bootstrap.bbc.a._dxl
        field_1023: EffectList;
        // 831 obf: bootstrap.bbc.a._dxm
        field_1007: number;
    };

    // 831 obf: bootstrap.bbc.a.<init>
    (
        this: {
            // 831 obf: bootstrap.bbc.a._dxk
            field_1022: unknown;
            // 831 obf: bootstrap.bbc.a._dxl
            field_1023: EffectList;
            // 831 obf: bootstrap.bbc.a._dxm
            field_1007: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 831 obf: bootstrap.bbc.a.prototype
    prototype: object;
};
