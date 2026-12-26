import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 783 obf: e.dgo.a

// 783 obf: e.dgo
export class ShaderHistory {
    // 783 obf: e.dgo.list
    private readonly list: {
        // 783 obf: e.dgo.a._ewv
        field_7065: unknown;
        // 783 obf: e.dgo.a._ewx
        field_7066: EffectList;
        // 783 obf: e.dgo.a._ewz
        field_7067: number;
    }[];

    // 783 obf: e.dgo.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 783 obf: e.dgo.a._ewv
            field_7065: unknown;
            // 783 obf: e.dgo.a._ewx
            field_7066: EffectList;
            // 783 obf: e.dgo.a._ewz
            field_7067: number;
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
                        this.method_5247(ShaderType.method_5246(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 783 obf: e.dgo._dpg
    getRecents(): {
        // 783 obf: e.dgo.a._ewv
        field_7065: unknown;
        // 783 obf: e.dgo.a._ewx
        field_7066: EffectList;
        // 783 obf: e.dgo.a._ewz
        field_7067: number;
    }[] {
        return this.list;
    }

    // 783 obf: e.dgo.getSize
    getSize(): number {
        return this.list.length;
    }

    // 783 obf: e.dgo._exb
    method_5247(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_5928(arg0, arg1, arg2));
    }

    // 783 obf: e.dgo._exc
    method_5249(arg0: unknown): void;
    method_5249(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_7066.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 783 obf: e.dgo._exd
    method_5250(arg0: unknown): void;
    method_5250(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_7067 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 783 obf: e.dgo._exf
    method_5251(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_7065 as { id: string }).id + ':' + var3.field_7066.toString() + ':' + var3.field_7067 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: e.dgo.a
const method_5928 = function initializeShaderHistoryAInstance(
    this: {
        // 783 obf: e.dgo.a._ewv
        field_7065: unknown;
        // 783 obf: e.dgo.a._ewx
        field_7066: EffectList;
        // 783 obf: e.dgo.a._ewz
        field_7067: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_7065 = arg0;
    this.field_7066 = arg1;
    this.field_7067 = arg2;
} as {
    // 783 obf: e.dgo.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 783 obf: e.dgo.a._ewv
        field_7065: unknown;
        // 783 obf: e.dgo.a._ewx
        field_7066: EffectList;
        // 783 obf: e.dgo.a._ewz
        field_7067: number;
    };

    // 783 obf: e.dgo.a.<init>
    (
        this: {
            // 783 obf: e.dgo.a._ewv
            field_7065: unknown;
            // 783 obf: e.dgo.a._ewx
            field_7066: EffectList;
            // 783 obf: e.dgo.a._ewz
            field_7067: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 783 obf: e.dgo.a.prototype
    prototype: object;
};
