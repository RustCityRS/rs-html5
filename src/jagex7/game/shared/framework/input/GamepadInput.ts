// 854 obf: bootstrap.pk.g
let method_4438: (arg0: number, arg1: number) => void;
// 854 obf: bootstrap.pk.r
let method_4439: (arg0?: unknown) => void;
// 854 obf: bootstrap.pk.n
let method_4440: (arg0?: unknown) => void;

// 854 obf: bootstrap.pk.a
const field_4985 = 0.2;

// 854 obf: bootstrap.pk._xaw
const field_1288 = 32767;

// 854 obf: bootstrap.pk.k
// 854 obf: bootstrap.pk
export class GamepadInput {
    private constructor() {}

    // 854 obf: bootstrap.pk._xan
    static method_1176(): number {
        return field_4985;
    }

    // 854 obf: bootstrap.pk._xap
    static readonly field_1283: number = 0;

    // 854 obf: bootstrap.pk._xaq
    static readonly field_1284: number = 1;

    // 854 obf: bootstrap.pk._xar
    static readonly field_1285: number = 2;

    // 854 obf: bootstrap.pk._xas
    static readonly field_1286: number = 3;

    // 854 obf: bootstrap.pk._xau
    static readonly field_1287: number = 4;

    // 854 obf: bootstrap.pk._xaw
    static readonly field_1288: number = field_1288;

    // 854 obf: bootstrap.pk._xax
    static readonly field_1289: number = -32768;

    // 854 obf: bootstrap.pk._xay
    static readonly field_1290: number = field_1288 / 5;

    // 854 obf: bootstrap.pk._xba
    static readonly field_1291: number = 0;

    // 854 obf: bootstrap.pk._xbc
    static readonly field_1292: number = 1;

    // 854 obf: bootstrap.pk._xbe
    static readonly field_1293: number = 2;

    // 854 obf: bootstrap.pk._xbg
    static readonly field_1294: number = 255;

    // 854 obf: bootstrap.pk._xbi
    static readonly field_1295: number = 0;

    // 854 obf: bootstrap.pk._xbk
    static readonly field_1296: number = 1;

    // 854 obf: bootstrap.pk._xbl
    static readonly field_1297: number = 2;

    // 854 obf: bootstrap.pk._xbn
    static readonly field_1298: number = 3;

    // 854 obf: bootstrap.pk._xbo
    static readonly field_1299: number = 4;

    // 854 obf: bootstrap.pk._xbq
    static readonly field_1300: number = 5;

    // 854 obf: bootstrap.pk._xbs
    static readonly field_1301: number = 6;

    // 854 obf: bootstrap.pk._xbu
    static readonly field_1302: number = 7;

    // 854 obf: bootstrap.pk._xbv
    static readonly field_1303: number = 8;

    // 854 obf: bootstrap.pk._xbx
    static readonly field_1304: number = 9;

    // 854 obf: bootstrap.pk._xby
    static readonly field_1305: number = 10;

    // 854 obf: bootstrap.pk._xca
    static readonly field_1306: number = 11;

    // 854 obf: bootstrap.pk._xcc
    static readonly field_1307: number = 12;

    // 854 obf: bootstrap.pk._xce
    static readonly field_1308: number = 13;

    // 854 obf: bootstrap.pk._xcf
    static readonly field_1309: number = 14;

    // 854 obf: bootstrap.pk._xcg
    static readonly field_1310: number = 15;

    // 854 obf: bootstrap.pk._xch
    static readonly field_1311: number = 16;

    // 854 obf: bootstrap.pk._xcj
    static readonly field_1312: number = 12;

    // 854 obf: bootstrap.pk._xck
    static readonly field_1313: number = 13;

    // 854 obf: bootstrap.pk._xcl
    static readonly field_1314: number = 14;

    // 854 obf: bootstrap.pk._xcn
    static readonly field_1315: number = 15;

    // 854 obf: bootstrap.pk._xco
    static readonly field_1316: number = 8;

    // 854 obf: bootstrap.pk._xcp
    static readonly field_1317: number = 9;

    // 854 obf: bootstrap.pk._xcr
    static readonly field_1318: number = 5;

    // 854 obf: bootstrap.pk._xct
    static readonly field_1319: number = 4;

    // 854 obf: bootstrap.pk._xcu
    static readonly field_1320: number = 6;

    // 854 obf: bootstrap.pk._xcw
    static readonly field_1321: number = 7;

    // 854 obf: bootstrap.pk._xcy
    static readonly field_1322: number = 0;

    // 854 obf: bootstrap.pk._xda
    static readonly field_1323: number = 1;

    // 854 obf: bootstrap.pk._xdb
    static readonly field_1324: number = 2;

    // 854 obf: bootstrap.pk._xdc
    static readonly field_1325: number = 3;

    // 854 obf: bootstrap.pk._xde
    static readonly field_1326: number = 16;

    // 854 obf: bootstrap.pk._bg
    // 854 obf: bootstrap.pk.c
    static method_1(): void {
        (window as typeof window & { gamepadconnected: (event: GamepadEvent) => void }).gamepadconnected = method_4439;
        (window as typeof window & { gamepaddisconnected: (event: GamepadEvent) => void }).gamepaddisconnected = method_4440;
    }

    // 854 obf: bootstrap.pk._xdg
    static method_1177: (arg0?: number) => number | number[];

    // 854 obf: bootstrap.pk._xdh
    static method_1178: (arg0?: number) => number | number[];

    // 854 obf: bootstrap.pk._xdj
    static method_1179: (arg0?: number) => number | number[];

    // 854 obf: bootstrap.pk._pu
    static service: () => void;

    // 854 obf: bootstrap.pk._ork
    static method_1180: () => number;

    // 854 obf: bootstrap.pk._xdk
    static method_1181: () => number[];

    // 854 obf: bootstrap.pk._xdm
    static method_1182: () => { field_1327: number; value: number } | undefined;

    // 854 obf: bootstrap.pk._xdn
    static method_1183: () => void;
}

// 854 obf: bootstrap.pk.i
const field_4987 = new Array<number>(GamepadInput.field_1311);

// 854 obf: bootstrap.pk._xdg
GamepadInput.method_1177 = (arg0?: number): number | number[] => {
    if (arg0 !== undefined) {
        return field_4987[arg0];
    }
    return field_4987;
};
// 854 obf: bootstrap.pk.o
const field_4988 = new Array<number>(GamepadInput.field_1287);

// 854 obf: bootstrap.pk._xdh
GamepadInput.method_1178 = (arg0?: number): number | number[] => {
    if (arg0 !== undefined) {
        return field_4988[arg0] / GamepadInput.field_1288;
    }
    return field_4988;
};
// 854 obf: bootstrap.pk.m
const field_4989 = new Array<number>(GamepadInput.field_1293);

// 854 obf: bootstrap.pk._xdj
GamepadInput.method_1179 = (arg0?: number): number | number[] => {
    if (arg0 !== undefined) {
        return field_4989[arg0];
    }
    return field_4989;
};

// 854 obf: bootstrap.pk.e
const method_4442 = (arg0: number) => {
    if (arg0 === GamepadInput.field_1295) {
        return GamepadInput.field_1312;
    }
    if (arg0 === GamepadInput.field_1296) {
        return GamepadInput.field_1313;
    }
    if (arg0 === GamepadInput.field_1297) {
        return GamepadInput.field_1314;
    }
    if (arg0 === GamepadInput.field_1298) {
        return GamepadInput.field_1315;
    }
    if (arg0 === GamepadInput.field_1299) {
        return GamepadInput.field_1316;
    }
    if (arg0 === GamepadInput.field_1300) {
        return GamepadInput.field_1317;
    }
    if (arg0 === GamepadInput.field_1303) {
        return GamepadInput.field_1318;
    }
    if (arg0 === GamepadInput.field_1304) {
        return GamepadInput.field_1319;
    }
    if (arg0 === GamepadInput.field_1305) {
        return GamepadInput.field_1320;
    }
    if (arg0 === GamepadInput.field_1306) {
        return GamepadInput.field_1321;
    }
    if (arg0 === GamepadInput.field_1307) {
        return GamepadInput.field_1322;
    }
    if (arg0 === GamepadInput.field_1308) {
        return GamepadInput.field_1323;
    }
    if (arg0 === GamepadInput.field_1309) {
        return GamepadInput.field_1324;
    }
    if (arg0 === GamepadInput.field_1310) {
        return GamepadInput.field_1325;
    }
};

// 854 obf: bootstrap.pk.q
const method_4443 = (): void => {
    const var1 = navigator.getGamepads();
    const var2 = var1[0];
    if (var2 !== undefined && var2 !== null) {
        for (let var3 = 0; var3 < var2.buttons.length; var3++) {
            const var4 = var2.buttons[var3].value;
            if (var3 === GamepadInput.field_1301) {
                field_4989[GamepadInput.field_1291] = var4 * GamepadInput.field_1294;
            } else if (var3 === GamepadInput.field_1302) {
                field_4989[GamepadInput.field_1292] = var4 * GamepadInput.field_1294;
            } else if (var4 !== field_4987[var3]) {
                method_4438(method_4442(var3)!, var4);
                field_4987[var3] = var4;
            }
        }
        for (let var5 = 0; var5 < var2.axes.length; var5++) {
            let var6 = var2.axes[var5];
            if (var5 === GamepadInput.field_1284 || var5 === GamepadInput.field_1286) {
                var6 = -var6;
            }
            field_4988[var5] = var6 * GamepadInput.field_1288;
        }
    }
};
// 854 obf: bootstrap.pk._pu
GamepadInput.service = method_4443;
// 854 obf: bootstrap.pk.j
let field_4990 = 0;

// 854 obf: bootstrap.pk._ork
GamepadInput.method_1180 = (): number => field_4990;
// 854 obf: bootstrap.pk.s
const field_4991 = new Array<number>(GamepadInput.field_1311);

// 854 obf: bootstrap.pk._xdk
GamepadInput.method_1181 = () => field_4991;
// 854 obf: bootstrap.pk.b
const field_4992 = new Array<{ field_1327: number; value: number }>(GamepadInput.field_1311);
// 854 obf: bootstrap.pk.h
let field_4993 = 0;
// 854 obf: bootstrap.pk.d
let field_4994 = 0;

// 854 obf: bootstrap.pk.g
method_4438 = (arg0: number, arg1: number): void => {
    field_4990 += arg1 > 0 ? 1 : -1;
    field_4991[arg0] = arg1;
    if (field_4992[field_4993] === undefined) {
        field_4992[field_4993] = {} as { field_1327: number; value: number };
    }
    field_4992[field_4993].field_1327 = arg0;
    field_4992[field_4993].value = arg1;
    field_4993++;
    if (field_4993 >= field_4992.length) {
        field_4993 = 0;
    }
    if (field_4993 === field_4994) {
        field_4994++;
        if (field_4994 >= field_4992.length) {
            field_4994 = 0;
        }
    }
};

// 854 obf: bootstrap.pk._xdm
GamepadInput.method_1182 = () => {
    if (field_4994 === field_4993) {
        return undefined;
    } else {
        return field_4992[field_4994];
    }
};

// 854 obf: bootstrap.pk._xdn
GamepadInput.method_1183 = (): void => {
    if (field_4994 !== field_4993) {
        field_4994++;
        if (field_4994 >= field_4992.length) {
            field_4994 = 0;
        }
    }
};

// 854 obf: bootstrap.pk.r
method_4439 = (arg0?: unknown): void => {};

// 854 obf: bootstrap.pk.n
method_4440 = (arg0?: unknown): void => {};
