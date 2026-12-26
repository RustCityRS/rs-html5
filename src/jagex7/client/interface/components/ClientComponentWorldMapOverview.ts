import type { ClientDraw2D } from '../../draw/ClientDraw2D';
import type { Packet } from '../../../bytepacking/Packet';
import { ClientLayer } from './ClientLayer';

// Candidate method: _eaz = drawComponent

// 822 obf: bootstrap.uu
export class ClientComponentWorldMapOverview extends ClientLayer {
    // 822 obf: bootstrap.uu.<init>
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

    // 822 obf: bootstrap.uu._eaz
    override method_20(
        this: ClientComponentWorldMapOverview,
        arg0: unknown,
        arg1: {
            // 822 obf: bootstrap._cla
            sceneManager: { method_1810: () => { method_3303: () => { method_2302: unknown } } };
            // 822 obf: bootstrap._bi
            field_236: {
                field_844: typeof ClientDraw2D;
            };
        },
        arg2: number,
        arg3: number
    ): void | undefined {
        const var1 = arg1.sceneManager.method_1810();
        if (var1 === null) {
            return;
        }
        const var2 = (var1.method_3303().method_2302 as (arg0: unknown) => unknown)(arg1.field_236);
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
        arg1.field_236.field_844.method_1206(arg2, arg3, this.getCurrentWidth(), this.getCurrentHeight(), 255, false);

        arg1.field_236.field_844.method_760(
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
        Object.defineProperty(this.prototype, 'field_5', { value: this, enumerable: true, configurable: true, writable: true });
        for (const [key, descriptor] of methods) Object.defineProperty(this.prototype, key, { ...descriptor, enumerable: true });
    }
}
