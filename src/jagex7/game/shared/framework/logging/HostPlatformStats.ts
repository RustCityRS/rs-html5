import { Packet } from '../../../../bytepacking/Packet';

// 854 obf: bootstrap.bta
export class HostPlatformStats {
    // 854 obf: bootstrap.bta._bcw
    readonly serialize: () => Packet;

    // 854 obf: bootstrap.bta._qnk
    readonly method_4009: () => number;

    // 854 obf: bootstrap.bta._bg
    method_1: (arg0: {
        // 854 obf: bootstrap._bi
        field_261: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
    }) => void;

    // 854 obf: bootstrap.bta.<init>
    constructor(arg0: unknown) {
        let method_8041: () => number;
        const var3 = 7;
        const var4 = '';
        let var5 = '';
        const var6 = '';
        let var7 = '';
        const var8 = '';
        const var9 = '';
        let var10 = navigator.userAgent;
        let var11: {
            // 854 obf: bootstrap._bi
            field_261: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
        };
        const var12 = new Array<unknown>(3);
        method_8041 = (): number => {
            let var1 = 38;
            var1 += Packet.method_144(var4, true);
            var1 += Packet.method_144(var5, true);
            var1 += Packet.method_144(var6, true);
            var1 += Packet.method_144(var7, true);
            var1 += Packet.method_144(var8, true);
            var1 += Packet.method_144(var9, true);
            var1 += Packet.method_144(var10, true);
            return var1;
        };
        this.serialize = () => {
            const var1_2 = Packet(method_8041());
            var1_2.method_149(var3);
            var1_2.method_149(0);
            var1_2.method_149(0);
            var1_2.method_149(0);
            var1_2.method_149(0);
            var1_2.method_149(0);
            var1_2.method_149(0);
            var1_2.method_149(0);
            var1_2.method_149(0);
            var1_2.method_151(0);
            var1_2.method_149(1);
            var1_2.method_152(0);
            var1_2.method_151(0);
            var1_2.method_159(var4, true);
            var1_2.method_159(var5, true);
            var1_2.method_159(var6, true);
            var1_2.method_159(var7, true);
            var1_2.method_149(0);
            var1_2.method_151(0);
            var1_2.method_159(var8, true);
            var1_2.method_159(var9, true);
            var1_2.method_149(0);
            var1_2.method_149(0);
            for (let var2 = 0; var2 < var12.length; var2++) {
                var1_2.method_153(0);
            }
            var1_2.method_153(0);
            var1_2.method_159(var10, true);
            return var1_2;
        };
        this.method_4009 = method_8041;
        this.method_1 = (arg0: {
            // 854 obf: bootstrap._bi
            field_261: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
        }) => {
            var11 = arg0;
            if (var11.field_261 !== undefined && var11.field_261.gl !== undefined) {
                const var1 = var11.field_261.gl;
                var5 = var1.getParameter(var1.RENDERER);
                var7 = var1.getParameter(var1.VERSION);
            }
            if (var10.length > 120) {
                var10 = var10.substr(0, 120);
            }
        };
    }
}
