import type { ClientDraw2D } from '../../draw/ClientDraw2D';
import type { Packet } from '../../../bytepacking/Packet';
import { ClientLayer } from './ClientLayer';

// Candidate method: _ebc = drawComponent

// 831 obf: bootstrap.kf
export class ClientComponentWorldMapOverview extends ClientLayer {
    // 831 obf: bootstrap.kf.<init>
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

    // 831 obf: bootstrap.kf._ebc
    override method_2307(
        this: ClientComponentWorldMapOverview,
        arg0: unknown,
        arg1: {
            // 831 obf: bootstrap._clu
            sceneManager: { method_1811: () => { method_2429: () => { method_3216: unknown } } };
            // 831 obf: bootstrap._bh
            field_936: {
                field_1543: typeof ClientDraw2D;
            };
        },
        arg2: number,
        arg3: number
    ): void | undefined {
        const var1 = arg1.sceneManager.method_1811();
        if (var1 === null) {
            return;
        }
        const var2 = (var1.method_2429().method_3216 as (arg0: unknown) => unknown)(arg1.field_936);
        if (var2 === null || var2 === undefined) {
            return;
        }
        let var3 = (var2 as typeof var2 & { texture: { getWidth: () => number } }).texture.getWidth();
        let var4 = (var2 as typeof var2 & { texture: { getHeight: () => number } }).texture.getHeight();
        let var5 = this.getCurrentWidth() / var3;
        if (var4 * var5 > this.getCurrentHeight()) {
            var5 = this.getCurrentHeight() / var4;
        }
        var3 *= var5;
        var4 *= var5;
        arg1.field_936.field_1543.method_1063(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight(), 255, false);

        arg1.field_936.field_1543.method_1067(
            arg2 + (this.getCurrentWidth() - var3) / 2,
            arg3 + (this.getCurrentHeight() - var4) / 2,
            var3,
            var4,
            0xffffffff,
            0,
            0,
            1,
            1,
            (var2 as typeof var2 & { texture: { getWidth: () => unknown; getHeight: () => unknown } }).texture,
            false
        );
    }
    static {
        Reflect.deleteProperty(this.prototype, 'constructor');
        const methods = Object.entries(Object.getOwnPropertyDescriptors(this.prototype));
        for (const [key] of methods) Reflect.deleteProperty(this.prototype, key);
        Object.defineProperty(this.prototype, 'field_62', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
