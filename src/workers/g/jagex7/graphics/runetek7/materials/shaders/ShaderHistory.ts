import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 858 obf: g.fsa.a

// 858 obf: g.fsa
export class ShaderHistory {
    // 858 obf: g.fsa.list
    private readonly list: {
        // 858 obf: g.fsa.a._ewv
        field_7120: unknown;
        // 858 obf: g.fsa.a._ewx
        field_6955: EffectList;
        // 858 obf: g.fsa.a._ewz
        field_7070: number;
    }[];

    // 858 obf: g.fsa.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 858 obf: g.fsa.a._ewv
            field_7120: unknown;
            // 858 obf: g.fsa.a._ewx
            field_6955: EffectList;
            // 858 obf: g.fsa.a._ewz
            field_7070: number;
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
                        this.method_5348(ShaderType.method_5346(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 858 obf: g.fsa._dpg
    getRecents(): {
        // 858 obf: g.fsa.a._ewv
        field_7120: unknown;
        // 858 obf: g.fsa.a._ewx
        field_6955: EffectList;
        // 858 obf: g.fsa.a._ewz
        field_7070: number;
    }[] {
        return this.list;
    }

    // 858 obf: g.fsa.getSize
    getSize(): number {
        return this.list.length;
    }

    // 858 obf: g.fsa._exb
    method_5348(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_5928(arg0, arg1, arg2));
    }

    // 858 obf: g.fsa._exc
    method_5350(arg0: unknown): void;
    method_5350(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_6955.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 858 obf: g.fsa._exd
    method_5351(arg0: unknown): void;
    method_5351(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_7070 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 858 obf: g.fsa._exf
    method_5352(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_7120 as { id: string }).id + ':' + var3.field_6955.toString() + ':' + var3.field_7070 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 858 obf: g.fsa.a
const method_5928 = function initializeShaderHistoryAInstance(
    this: {
        // 858 obf: g.fsa.a._ewv
        field_7120: unknown;
        // 858 obf: g.fsa.a._ewx
        field_6955: EffectList;
        // 858 obf: g.fsa.a._ewz
        field_7070: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_7120 = arg0;
    this.field_6955 = arg1;
    this.field_7070 = arg2;
} as {
    // 858 obf: g.fsa.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 858 obf: g.fsa.a._ewv
        field_7120: unknown;
        // 858 obf: g.fsa.a._ewx
        field_6955: EffectList;
        // 858 obf: g.fsa.a._ewz
        field_7070: number;
    };

    // 858 obf: g.fsa.a.<init>
    (
        this: {
            // 858 obf: g.fsa.a._ewv
            field_7120: unknown;
            // 858 obf: g.fsa.a._ewx
            field_6955: EffectList;
            // 858 obf: g.fsa.a._ewz
            field_7070: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 858 obf: g.fsa.a.prototype
    prototype: object;
};
