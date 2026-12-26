import { Packet } from '../../../../bytepacking/Packet';

// 822 obf: bootstrap.ff
export class HostPlatformStats {
    // 822 obf: bootstrap.ff._bdd
    readonly serialize: () => Packet;

    // 822 obf: bootstrap.ff._qep
    readonly method_3957: () => number;

    // 822 obf: bootstrap.ff._bg
    method_1: (arg0: {
        // 822 obf: bootstrap._bi
        field_236: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
    }) => void;

    // 822 obf: bootstrap.ff.<init>
    constructor(arg0: unknown) {
        let method_7998: () => number;
        const var3 = 7;
        const var4 = '';
        let var5 = '';
        const var6 = '';
        let var7 = '';
        const var8 = '';
        const var9 = '';
        let var10 = navigator.userAgent;
        let var11: {
            // 822 obf: bootstrap._bi
            field_236: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
        };
        const var12 = new Array<unknown>(3);
        method_7998 = (): number => {
            let var1 = 38;
            var1 += Packet.method_813(var4, true);
            var1 += Packet.method_813(var5, true);
            var1 += Packet.method_813(var6, true);
            var1 += Packet.method_813(var7, true);
            var1 += Packet.method_813(var8, true);
            var1 += Packet.method_813(var9, true);
            var1 += Packet.method_813(var10, true);
            return var1;
        };
        this.serialize = () => {
            const var1_2 = new Packet(method_7998());
            var1_2.method_119(var3);
            var1_2.method_119(0);
            var1_2.method_119(0);
            var1_2.method_119(0);
            var1_2.method_119(0);
            var1_2.method_119(0);
            var1_2.method_119(0);
            var1_2.method_119(0);
            var1_2.method_119(0);
            var1_2.method_118(0);
            var1_2.method_119(1);
            var1_2.method_819(0);
            var1_2.method_118(0);
            var1_2.method_825(var4, true);
            var1_2.method_825(var5, true);
            var1_2.method_825(var6, true);
            var1_2.method_825(var7, true);
            var1_2.method_119(0);
            var1_2.method_118(0);
            var1_2.method_825(var8, true);
            var1_2.method_825(var9, true);
            var1_2.method_119(0);
            var1_2.method_119(0);
            for (let var2 = 0; var2 < var12.length; var2++) {
                var1_2.method_120(0);
            }
            var1_2.method_120(0);
            var1_2.method_825(var10, true);
            return var1_2;
        };
        this.method_3957 = method_7998;
        this.method_1 = (arg0: {
            // 822 obf: bootstrap._bi
            field_236: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
        }) => {
            var11 = arg0;
            if (var11.field_236 !== undefined && var11.field_236.gl !== undefined) {
                const var1 = var11.field_236.gl;
                var5 = var1.getParameter(var1.RENDERER);
                var7 = var1.getParameter(var1.VERSION);
            }
            if (var10.length > 120) {
                var10 = var10.substr(0, 120);
            }
        };
    }
}
