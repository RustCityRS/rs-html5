import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 831 obf: d.dgo.a

// 831 obf: d.dgo
export class ShaderHistory {
    // 831 obf: d.dgo.list
    private readonly list: {
        // 831 obf: d.dgo.a._ewv
        field_7448: unknown;
        // 831 obf: d.dgo.a._ewx
        field_7449: EffectList;
        // 831 obf: d.dgo.a._ewz
        field_7450: number;
    }[];

    // 831 obf: d.dgo.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 831 obf: d.dgo.a._ewv
            field_7448: unknown;
            // 831 obf: d.dgo.a._ewx
            field_7449: EffectList;
            // 831 obf: d.dgo.a._ewz
            field_7450: number;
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
                        this.method_5459(ShaderType.method_5458(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 831 obf: d.dgo._dpg
    getRecents(): {
        // 831 obf: d.dgo.a._ewv
        field_7448: unknown;
        // 831 obf: d.dgo.a._ewx
        field_7449: EffectList;
        // 831 obf: d.dgo.a._ewz
        field_7450: number;
    }[] {
        return this.list;
    }

    // 831 obf: d.dgo.getSize
    getSize(): number {
        return this.list.length;
    }

    // 831 obf: d.dgo._exb
    method_5459(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_6144(arg0, arg1, arg2));
    }

    // 831 obf: d.dgo._exc
    method_5461(arg0: unknown): void;
    method_5461(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_7449.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 831 obf: d.dgo._exd
    method_5462(arg0: unknown): void;
    method_5462(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_7450 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 831 obf: d.dgo._exf
    method_5463(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_7448 as { id: string }).id + ':' + var3.field_7449.toString() + ':' + var3.field_7450 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: d.dgo.a
const method_6144 = function initializeShaderHistoryAInstance(
    this: {
        // 831 obf: d.dgo.a._ewv
        field_7448: unknown;
        // 831 obf: d.dgo.a._ewx
        field_7449: EffectList;
        // 831 obf: d.dgo.a._ewz
        field_7450: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_7448 = arg0;
    this.field_7449 = arg1;
    this.field_7450 = arg2;
} as {
    // 831 obf: d.dgo.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 831 obf: d.dgo.a._ewv
        field_7448: unknown;
        // 831 obf: d.dgo.a._ewx
        field_7449: EffectList;
        // 831 obf: d.dgo.a._ewz
        field_7450: number;
    };

    // 831 obf: d.dgo.a.<init>
    (
        this: {
            // 831 obf: d.dgo.a._ewv
            field_7448: unknown;
            // 831 obf: d.dgo.a._ewx
            field_7449: EffectList;
            // 831 obf: d.dgo.a._ewz
            field_7450: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 831 obf: d.dgo.a.prototype
    prototype: object;
};
