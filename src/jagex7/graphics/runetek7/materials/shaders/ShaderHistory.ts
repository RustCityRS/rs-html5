import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 854 obf: bootstrap.bgb.a

// 854 obf: bootstrap.bgb
export class ShaderHistory {
    // 854 obf: bootstrap.bgb.list
    list: {
        // 854 obf: bootstrap.bgb.a._dut
        field_398: unknown;
        // 854 obf: bootstrap.bgb.a._duv
        field_399: EffectList;
        // 854 obf: bootstrap.bgb.a._duw
        field_400: number;
    }[];

    // 854 obf: bootstrap.bgb.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 854 obf: bootstrap.bgb.a._dut
            field_398: unknown;
            // 854 obf: bootstrap.bgb.a._duv
            field_399: EffectList;
            // 854 obf: bootstrap.bgb.a._duw
            field_400: number;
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
                    const var5 = var4.method_248(arg0.substring(var1, var2));
                    var1 = var2 + 1;
                    const var6 = arg0.indexOf(',', var1);
                    const var7 = parseInt(arg0.substring(var1, var6));
                    var1 = var6 + 1;
                    if (!isNaN(var3) && var5) {
                        this.method_253(ShaderType.method_252(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 854 obf: bootstrap.bgb._dux
    getRecents(): {
        // 854 obf: bootstrap.bgb.a._dut
        field_398: unknown;
        // 854 obf: bootstrap.bgb.a._duv
        field_399: EffectList;
        // 854 obf: bootstrap.bgb.a._duw
        field_400: number;
    }[] {
        return this.list;
    }

    // 854 obf: bootstrap.bgb.getSize
    getSize(): number {
        return this.list.length;
    }

    // 854 obf: bootstrap.bgb._duz
    method_253(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_4186(arg0, arg1, arg2));
    }

    // 854 obf: bootstrap.bgb._dva
    method_254(arg0: unknown): void;
    method_254(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_399.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 854 obf: bootstrap.bgb._dvc
    method_255(arg0: unknown): void;
    method_255(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_400 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 854 obf: bootstrap.bgb._dvd
    method_256(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_398 as { id: string }).id + ':' + var3.field_399.toString() + ':' + var3.field_400 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 854 obf: bootstrap.bgb.a
const method_4186 = function initializeShaderHistoryAInstance(
    this: {
        // 854 obf: bootstrap.bgb.a._dut
        field_398: unknown;
        // 854 obf: bootstrap.bgb.a._duv
        field_399: EffectList;
        // 854 obf: bootstrap.bgb.a._duw
        field_400: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_398 = arg0;
    this.field_399 = arg1;
    this.field_400 = arg2;
} as {
    // 854 obf: bootstrap.bgb.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 854 obf: bootstrap.bgb.a._dut
        field_398: unknown;
        // 854 obf: bootstrap.bgb.a._duv
        field_399: EffectList;
        // 854 obf: bootstrap.bgb.a._duw
        field_400: number;
    };

    // 854 obf: bootstrap.bgb.a.<init>
    (
        this: {
            // 854 obf: bootstrap.bgb.a._dut
            field_398: unknown;
            // 854 obf: bootstrap.bgb.a._duv
            field_399: EffectList;
            // 854 obf: bootstrap.bgb.a._duw
            field_400: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 854 obf: bootstrap.bgb.a.prototype
    prototype: object;
};
