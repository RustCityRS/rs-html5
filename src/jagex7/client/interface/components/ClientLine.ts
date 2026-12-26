import type { Packet } from '../../../bytepacking/Packet';
import { Line } from '../../../game/runetek5/config/iftype/components/Line';

// Candidate method: _dyp = drawComponent

// 789 obf: bootstrap.cau
export class ClientLine extends Line {
    // 789 obf: bootstrap.cau.<init>
    constructor(
        arg0: unknown,
        arg1: number,
        arg2: number,
        arg3: number,
        arg4: number,
        arg5: unknown,
        arg6: number,
        arg7: Packet,
        arg8: unknown,
        arg9: unknown,
        arg10: number
    ) {
        super(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10);
    }

    // 789 obf: bootstrap.cau._dyp
    override method_2626(
        this: ClientLine,
        arg0: unknown,
        arg1: {
            // 789 obf: bootstrap._bj
            field_259: {
                field_928: {
                    method_1197: (
                        arg0: number,
                        arg1: number,
                        arg2: number,
                        arg3: number,
                        arg4: number,
                        arg5: number,
                        arg6: boolean
                    ) => void;
                };
            };
        },
        arg2: number,
        arg3: number
    ): void {
        let var1: number;
        let var2: number;
        let var3: number;
        let var4: number;
        if (this.method_3455()) {
            var1 = arg2;
            var2 = arg3 + this.getCurrentHeight();
            var3 = arg2 + this.getCurrentWidth();
            var4 = arg3;
        } else {
            var1 = arg2;
            var2 = arg3;
            var3 = arg2 + this.getCurrentWidth();
            var4 = arg3 + this.getCurrentHeight();
        }
        arg1.field_259.field_928.method_1197(var1, var2, var3, var4, this.method_3453(), this.getRGBA(), true);
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_67', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
