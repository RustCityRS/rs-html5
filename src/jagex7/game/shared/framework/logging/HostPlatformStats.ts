import { Packet } from '../../../../bytepacking/Packet';

// 831 obf: bootstrap.bsy
export class HostPlatformStats {
    // 831 obf: bootstrap.bsy._bdo
    readonly serialize: () => Packet;

    // 831 obf: bootstrap.bsy._qly
    readonly method_3575: () => number;

    // 831 obf: bootstrap.bsy._bg
    method_21: (arg0: {
        // 831 obf: bootstrap._bh
        field_936: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
    }) => void;

    // 831 obf: bootstrap.bsy.<init>
    constructor(arg0: unknown) {
        let method_7976: () => number;
        const var3 = 7;
        const var4 = '';
        let var5 = '';
        const var6 = '';
        let var7 = '';
        const var8 = '';
        const var9 = '';
        let var10 = navigator.userAgent;
        let var11: {
            // 831 obf: bootstrap._bh
            field_936: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
        };
        const var12 = new Array<unknown>(3);
        method_7976 = (): number => {
            let var1 = 38;
            var1 += Packet.method_205(var4, true);
            var1 += Packet.method_205(var5, true);
            var1 += Packet.method_205(var6, true);
            var1 += Packet.method_205(var7, true);
            var1 += Packet.method_205(var8, true);
            var1 += Packet.method_205(var9, true);
            var1 += Packet.method_205(var10, true);
            return var1;
        };
        this.serialize = () => {
            const var1_2 = new Packet(method_7976());
            var1_2.method_210(var3);
            var1_2.method_210(0);
            var1_2.method_210(0);
            var1_2.method_210(0);
            var1_2.method_210(0);
            var1_2.method_210(0);
            var1_2.method_210(0);
            var1_2.method_210(0);
            var1_2.method_210(0);
            var1_2.method_212(0);
            var1_2.method_210(1);
            var1_2.method_213(0);
            var1_2.method_212(0);
            var1_2.method_221(var4, true);
            var1_2.method_221(var5, true);
            var1_2.method_221(var6, true);
            var1_2.method_221(var7, true);
            var1_2.method_210(0);
            var1_2.method_212(0);
            var1_2.method_221(var8, true);
            var1_2.method_221(var9, true);
            var1_2.method_210(0);
            var1_2.method_210(0);
            for (let var2 = 0; var2 < var12.length; var2++) {
                var1_2.method_214(0);
            }
            var1_2.method_214(0);
            var1_2.method_221(var10, true);
            return var1_2;
        };
        this.method_3575 = method_7976;
        this.method_21 = (arg0: {
            // 831 obf: bootstrap._bh
            field_936: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
        }) => {
            var11 = arg0;
            if (var11.field_936 !== undefined && var11.field_936.gl !== undefined) {
                const var1 = var11.field_936.gl;
                var5 = var1.getParameter(var1.RENDERER);
                var7 = var1.getParameter(var1.VERSION);
            }
            if (var10.length > 120) {
                var10 = var10.substr(0, 120);
            }
        };
    }
}
