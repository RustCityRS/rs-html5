import { Packet } from '../../../../bytepacking/Packet';

// 858 obf: bootstrap.bph
export class HostPlatformStats {
    // 858 obf: bootstrap.bph._bdb
    readonly serialize: () => Packet;

    // 858 obf: bootstrap.bph._qmn
    readonly computeSize: () => number;

    // 858 obf: bootstrap.bph._bf
    method_7: (arg0: {
        // 858 obf: bootstrap._bg
        field_33: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
    }) => void;

    // 858 obf: bootstrap.bph.<init>
    constructor(arg0: unknown) {
        let method_6269: () => number;
        const var3 = 7;
        const var4 = '';
        let var5 = '';
        const var6 = '';
        let var7 = '';
        const var8 = '';
        const var9 = '';
        let var10 = navigator.userAgent;
        let var11: {
            // 858 obf: bootstrap._bg
            field_33: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
        };
        const var12 = new Array<unknown>(3);
        method_6269 = (): number => {
            let var1 = 38;
            var1 += Packet.sizejstr(var4, true);
            var1 += Packet.sizejstr(var5, true);
            var1 += Packet.sizejstr(var6, true);
            var1 += Packet.sizejstr(var7, true);
            var1 += Packet.sizejstr(var8, true);
            var1 += Packet.sizejstr(var9, true);
            var1 += Packet.sizejstr(var10, true);
            return var1;
        };
        this.serialize = () => {
            const var1_2 = new Packet(method_6269());
            var1_2.p1(var3);
            var1_2.p1(0);
            var1_2.p1(0);
            var1_2.p1(0);
            var1_2.p1(0);
            var1_2.p1(0);
            var1_2.p1(0);
            var1_2.p1(0);
            var1_2.p1(0);
            var1_2.p2(0);
            var1_2.p1(1);
            var1_2.p3(0);
            var1_2.p2(0);
            var1_2.pjstr(var4, true);
            var1_2.pjstr(var5, true);
            var1_2.pjstr(var6, true);
            var1_2.pjstr(var7, true);
            var1_2.p1(0);
            var1_2.p2(0);
            var1_2.pjstr(var8, true);
            var1_2.pjstr(var9, true);
            var1_2.p1(0);
            var1_2.p1(0);
            for (let var2 = 0; var2 < var12.length; var2++) {
                var1_2.p4(0);
            }
            var1_2.p4(0);
            var1_2.pjstr(var10, true);
            return var1_2;
        };
        this.computeSize = method_6269;
        this.method_7 = (arg0: {
            // 858 obf: bootstrap._bg
            field_33: { gl: { getParameter: (arg0: unknown) => string; RENDERER: unknown; VERSION: unknown } };
        }) => {
            var11 = arg0;
            if (var11.field_33 !== undefined && var11.field_33.gl !== undefined) {
                const var1 = var11.field_33.gl;
                var5 = var1.getParameter(var1.RENDERER);
                var7 = var1.getParameter(var1.VERSION);
            }
            if (var10.length > 120) {
                var10 = var10.substr(0, 120);
            }
        };
    }
}
