import { Packet } from '../../../../bytepacking/Packet';

// 780 obf: bootstrap.bne
export class HostPlatformStats {
    // 780 obf: bootstrap.bne._bcy
    readonly serialize: () => Packet;

    // 780 obf: bootstrap.bne._pnk
    readonly method_3811: () => number;

    // 780 obf: bootstrap.bne._bi
    method_7: (arg0: {
        // 780 obf: bootstrap._bk
        field_266: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
    }) => void;

    // 780 obf: bootstrap.bne.<init>
    constructor(arg0: unknown) {
        let method_7730: () => number;
        const var3 = 7;
        const var4 = '';
        let var5 = '';
        const var6 = '';
        let var7 = '';
        const var8 = '';
        const var9 = '';
        let var10 = navigator.userAgent;
        let var11: {
            // 780 obf: bootstrap._bk
            field_266: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
        };
        const var12 = new Array<unknown>(3);
        method_7730 = (): number => {
            let var1 = 38;
            var1 += Packet.method_280(var4, true);
            var1 += Packet.method_280(var5, true);
            var1 += Packet.method_280(var6, true);
            var1 += Packet.method_280(var7, true);
            var1 += Packet.method_280(var8, true);
            var1 += Packet.method_280(var9, true);
            var1 += Packet.method_280(var10, true);
            return var1;
        };
        this.serialize = () => {
            const var1_2 = new Packet(method_7730());
            var1_2.method_286(var3);
            var1_2.method_286(0);
            var1_2.method_286(0);
            var1_2.method_286(0);
            var1_2.method_286(0);
            var1_2.method_286(0);
            var1_2.method_286(0);
            var1_2.method_286(0);
            var1_2.method_286(0);
            var1_2.method_288(0);
            var1_2.method_286(1);
            var1_2.method_289(0);
            var1_2.method_288(0);
            var1_2.method_297(var4, true);
            var1_2.method_297(var5, true);
            var1_2.method_297(var6, true);
            var1_2.method_297(var7, true);
            var1_2.method_286(0);
            var1_2.method_288(0);
            var1_2.method_297(var8, true);
            var1_2.method_297(var9, true);
            var1_2.method_286(0);
            var1_2.method_286(0);
            for (let var2 = 0; var2 < var12.length; var2++) {
                var1_2.method_290(0);
            }
            var1_2.method_290(0);
            var1_2.method_297(var10, true);
            return var1_2;
        };
        this.method_3811 = method_7730;
        this.method_7 = (arg0: {
            // 780 obf: bootstrap._bk
            field_266: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
        }) => {
            var11 = arg0;
            const var1 = var11.field_266.gl;
            if (var1 !== undefined) {
                var5 = var1.getParameter(var1.RENDERER);
                var7 = var1.getParameter(var1.VERSION);
            }
            if (var10.length > 120) {
                var10 = var10.substr(0, 120);
            }
        };
    }
}
