import type { Packet } from '../../../bytepacking/Packet';
import { Rectangle } from '../../../game/runetek5/config/iftype/components/Rectangle';

// Candidate method: _dwm = drawComponent

// 783 obf: bootstrap.brc
export class ClientRectangle extends Rectangle {
    // 783 obf: bootstrap.brc.<init>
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

    // 783 obf: bootstrap.brc._dwm
    override method_274(
        this: ClientRectangle,
        arg0: unknown,
        arg1: {
            // 783 obf: bootstrap._bh
            field_159: {
                field_215: {
                    method_35: (arg0: unknown, arg1: unknown, arg2: number, arg3: number, arg4: number, arg5: boolean) => void;
                    method_1465: (
                        arg0: unknown,
                        arg1: unknown,
                        arg2: number,
                        arg3: number,
                        arg4: number,
                        arg5: number,
                        arg6: boolean
                    ) => void;
                };
            };
        },
        arg2: unknown,
        arg3: unknown
    ): void {
        const var1 = this.getRGBA();
        const var2 = (var1 & 255) === 255;
        if (this.method_3421()) {
            arg1.field_159.field_215.method_35(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight(), var1, var2);
        } else {
            arg1.field_159.field_215.method_1465(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight(), 1, var1, var2);
        }
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
