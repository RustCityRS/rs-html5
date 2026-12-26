import { Packet } from '../../../../bytepacking/Packet';

// 855 obf: bootstrap.mc
export class HostPlatformStats {
    // 855 obf: bootstrap.mc._bcq
    readonly serialize: () => Packet;

    // 855 obf: bootstrap.mc._qnl
    readonly method_4018: () => number;

    // 855 obf: bootstrap.mc._bg
    method_1: (arg0: {
        // 855 obf: bootstrap._bi
        field_129: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
    }) => void;

    // 855 obf: bootstrap.mc.<init>
    constructor(arg0: unknown) {
        let method_8042: () => number;
        const var3 = 7;
        const var4 = '';
        let var5 = '';
        const var6 = '';
        let var7 = '';
        const var8 = '';
        const var9 = '';
        let var10 = navigator.userAgent;
        let var11: {
            // 855 obf: bootstrap._bi
            field_129: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
        };
        const var12 = new Array<unknown>(3);
        method_8042 = (): number => {
            let var1 = 38;
            var1 += Packet.method_630(var4, true);
            var1 += Packet.method_630(var5, true);
            var1 += Packet.method_630(var6, true);
            var1 += Packet.method_630(var7, true);
            var1 += Packet.method_630(var8, true);
            var1 += Packet.method_630(var9, true);
            var1 += Packet.method_630(var10, true);
            return var1;
        };
        this.serialize = () => {
            const var1_2 = Packet(method_8042());
            var1_2.method_179(var3);
            var1_2.method_179(0);
            var1_2.method_179(0);
            var1_2.method_179(0);
            var1_2.method_179(0);
            var1_2.method_179(0);
            var1_2.method_179(0);
            var1_2.method_179(0);
            var1_2.method_179(0);
            var1_2.method_178(0);
            var1_2.method_179(1);
            var1_2.method_636(0);
            var1_2.method_178(0);
            var1_2.method_643(var4, true);
            var1_2.method_643(var5, true);
            var1_2.method_643(var6, true);
            var1_2.method_643(var7, true);
            var1_2.method_179(0);
            var1_2.method_178(0);
            var1_2.method_643(var8, true);
            var1_2.method_643(var9, true);
            var1_2.method_179(0);
            var1_2.method_179(0);
            for (let var2 = 0; var2 < var12.length; var2++) {
                var1_2.method_188(0);
            }
            var1_2.method_188(0);
            var1_2.method_643(var10, true);
            return var1_2;
        };
        this.method_4018 = method_8042;
        this.method_1 = (arg0: {
            // 855 obf: bootstrap._bi
            field_129: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
        }) => {
            var11 = arg0;
            if (var11.field_129 !== undefined && var11.field_129.gl !== undefined) {
                const var1 = var11.field_129.gl;
                var5 = var1.getParameter(var1.RENDERER);
                var7 = var1.getParameter(var1.VERSION);
            }
            if (var10.length > 120) {
                var10 = var10.substr(0, 120);
            }
        };
    }
}
