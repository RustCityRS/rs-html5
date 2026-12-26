import { EffectList } from '../../effects/EffectList';
import { ShaderType } from './ShaderType';

// 855 obf: h.fsa.a

// 855 obf: h.fsa
export class ShaderHistory {
    // 855 obf: h.fsa.list
    private readonly list: {
        // 855 obf: h.fsa.a._ewv
        field_8836: unknown;
        // 855 obf: h.fsa.a._ewx
        field_8671: EffectList;
        // 855 obf: h.fsa.a._ewz
        field_8786: number;
    }[];

    // 855 obf: h.fsa.<init>
    constructor(arg0?: string) {
        this.list = new Array<{
            // 855 obf: h.fsa.a._ewv
            field_8836: unknown;
            // 855 obf: h.fsa.a._ewx
            field_8671: EffectList;
            // 855 obf: h.fsa.a._ewz
            field_8786: number;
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
                        this.method_6536(ShaderType.method_6534(var3), var4, var7);
                    }
                    if (var1 >= arg0.length) {
                        break;
                    }
                }
            } catch ($ex) {}
        }
    }

    // 855 obf: h.fsa._dpg
    getRecents(): {
        // 855 obf: h.fsa.a._ewv
        field_8836: unknown;
        // 855 obf: h.fsa.a._ewx
        field_8671: EffectList;
        // 855 obf: h.fsa.a._ewz
        field_8786: number;
    }[] {
        return this.list;
    }

    // 855 obf: h.fsa.getSize
    getSize(): number {
        return this.list.length;
    }

    // 855 obf: h.fsa._exb
    method_6536(arg0: unknown, arg1: EffectList, arg2: number): void {
        this.list.push(new method_7114(arg0, arg1, arg2));
    }

    // 855 obf: h.fsa._exc
    method_6538(arg0: unknown): void;
    method_6538(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_8671.isEnabled(arg0)) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 855 obf: h.fsa._exd
    method_6539(arg0: unknown): void;
    method_6539(this: ShaderHistory, arg0: number): void {
        for (let var1 = 0; var1 < this.list.length; var1++) {
            const var2 = this.list[var1];
            if (var2.field_8786 < arg0) {
                this.list.splice(var1, 1);
                var1--;
            }
        }
    }

    // 855 obf: h.fsa._exf
    method_6540(): string {
        let var1 = '';
        for (let var2 = 0; var2 < this.list.length; var2++) {
            const var3 = this.list[var2];
            var1 += (var3.field_8836 as { id: string }).id + ':' + var3.field_8671.toString() + ':' + var3.field_8786 + ',';
        }
        return var1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 855 obf: h.fsa.a
const method_7114 = function initializeShaderHistoryAInstance(
    this: {
        // 855 obf: h.fsa.a._ewv
        field_8836: unknown;
        // 855 obf: h.fsa.a._ewx
        field_8671: EffectList;
        // 855 obf: h.fsa.a._ewz
        field_8786: number;
    },
    arg0: unknown,
    arg1: EffectList,
    arg2: number
): void {
    this.field_8836 = arg0;
    this.field_8671 = arg1;
    this.field_8786 = arg2;
} as {
    // 855 obf: h.fsa.a.<init>
    new (
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): {
        // 855 obf: h.fsa.a._ewv
        field_8836: unknown;
        // 855 obf: h.fsa.a._ewx
        field_8671: EffectList;
        // 855 obf: h.fsa.a._ewz
        field_8786: number;
    };

    // 855 obf: h.fsa.a.<init>
    (
        this: {
            // 855 obf: h.fsa.a._ewv
            field_8836: unknown;
            // 855 obf: h.fsa.a._ewx
            field_8671: EffectList;
            // 855 obf: h.fsa.a._ewz
            field_8786: number;
        },
        arg0: unknown,
        arg1: EffectList,
        arg2: number
    ): void;
    // 855 obf: h.fsa.a.prototype
    prototype: object;
};
