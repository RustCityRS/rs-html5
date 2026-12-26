import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 780 obf: e.dgo.a

// 780 obf: e.dgo
export class ShaderHistory {
    // 780 obf: e.dgo.list
    private readonly list: {
        // 780 obf: e.dgo.a._ewv
        field_7036: unknown;
        // 780 obf: e.dgo.a._ewx
        field_7037: EffectList;
        // 780 obf: e.dgo.a._ewz
        field_7038: number;
    }[];

    // 780 obf: e.dgo.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 780 obf: e.dgo.a._ewv
            field_7036: unknown;
            // 780 obf: e.dgo.a._ewx
            field_7037: EffectList;
            // 780 obf: e.dgo.a._ewz
            field_7038: number;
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
                        this.method_5217(ShaderType.method_5216(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 780 obf: e.dgo._dpg
    getRecents(): {
        // 780 obf: e.dgo.a._ewv
        field_7036: unknown;
        // 780 obf: e.dgo.a._ewx
        field_7037: EffectList;
        // 780 obf: e.dgo.a._ewz
        field_7038: number;
    }[] {
        return this.list;
    }

    // 780 obf: e.dgo.getSize
    getSize(): number {
        return this.list.length;
    }

    // 780 obf: e.dgo._exb
    method_5217(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_5901(arg0, arg1, arg2));
    }

    // 780 obf: e.dgo._exc
    method_5219(arg0: unknown): void;
    method_5219(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_7037.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 780 obf: e.dgo._exd
    method_5220(arg0: unknown): void;
    method_5220(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_7038 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 780 obf: e.dgo._exf
    method_5221(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_7036 as { id: string }).id + ':' + var3.field_7037.toString() + ':' + var3.field_7038 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 780 obf: e.dgo.a
const method_5901 = function initializeShaderHistoryAInstance(
    this: {
        // 780 obf: e.dgo.a._ewv
        field_7036: unknown;
        // 780 obf: e.dgo.a._ewx
        field_7037: EffectList;
        // 780 obf: e.dgo.a._ewz
        field_7038: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_7036 = arg0;
    this.field_7037 = arg1;
    this.field_7038 = arg2;
} as {
    // 780 obf: e.dgo.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 780 obf: e.dgo.a._ewv
        field_7036: unknown;
        // 780 obf: e.dgo.a._ewx
        field_7037: EffectList;
        // 780 obf: e.dgo.a._ewz
        field_7038: number;
    };

    // 780 obf: e.dgo.a.<init>
    (
        this: {
            // 780 obf: e.dgo.a._ewv
            field_7036: unknown;
            // 780 obf: e.dgo.a._ewx
            field_7037: EffectList;
            // 780 obf: e.dgo.a._ewz
            field_7038: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 780 obf: e.dgo.a.prototype
    prototype: object;
};
