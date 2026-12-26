import type { Packet } from '../bytepacking/Packet';
// 783 obf: bootstrap.bjx.a
let method_4279: (this: class_36, arg0: Packet) => void;

// 783 obf: bootstrap.bjx.f
const field_4803 = 0;
// 783 obf: bootstrap.bjx.g
const field_4804 = 1;
// 783 obf: bootstrap.bjx.i
const field_4805 = 0;
// 783 obf: bootstrap.bjx.j
const field_4806 = 1;
// 783 obf: bootstrap.bjx.h
const field_4807 = 2;
// 783 obf: bootstrap.bjx.k
const field_4808 = -2;
// 783 obf: bootstrap.bjx.e
const field_4809 = -1;
// 783 obf: bootstrap.bjx.d
const field_4810 = -1;
// 783 obf: bootstrap.bjx.c
const field_4811 = 2048 / (2 * Math.PI);
// 783 obf: bootstrap.bjx
export class class_36 {
    // 783 obf: bootstrap.bjx._ha
    myID: unknown;
    // 783 obf: bootstrap.bjx.type
    type: number;
    // 783 obf: bootstrap.bjx._iau
    field_1276!: number;
    // 783 obf: bootstrap.bjx._iay
    field_1277!: number;
    // 783 obf: bootstrap.bjx._iaz
    field_1278!: number;
    // 783 obf: bootstrap.bjx._ibb
    field_1279!: number;
    // 783 obf: bootstrap.bjx._vk
    field_978: number;
    // 783 obf: bootstrap.bjx._ibc
    field_1280!: number;
    // 783 obf: bootstrap.bjx._ibe
    field_1281!: number;
    // 783 obf: bootstrap.bjx._hxi
    field_1282: number;
    // 783 obf: bootstrap.bjx._hxk
    field_1283: number | undefined;
    // 783 obf: bootstrap.bjx._hxl
    field_1284: number | undefined;
    // 783 obf: bootstrap.bjx._hxm
    field_1285: number;
    // 783 obf: bootstrap.bjx._ibg
    field_1286!: number;
    // 783 obf: bootstrap.bjx._ibi
    field_1287!: number;
    // 783 obf: bootstrap.bjx._hxn
    field_1288: number | undefined;
    // 783 obf: bootstrap.bjx._hxo
    field_1289: number;
    // 783 obf: bootstrap.bjx._ibj
    field_1290!: number;
    // 783 obf: bootstrap.bjx._ibl
    field_1291!: number;
    // 783 obf: bootstrap.bjx._hxp
    field_1292: boolean;
    // 783 obf: bootstrap.bjx._hxq
    field_1293: number | undefined;
    // 783 obf: bootstrap.bjx._hxs
    field_1294: number;
    // 783 obf: bootstrap.bjx._hxt
    field_1295: number;
    // 783 obf: bootstrap.bjx._hsc
    field_1296: number;
    // 783 obf: bootstrap.bjx._ibn
    field_1297: unknown;
    // 783 obf: bootstrap.bjx._ibp
    field_1298!: number;
    // 783 obf: bootstrap.bjx._ibr
    field_1299!: number;
    // 783 obf: bootstrap.bjx._ibt
    field_1300!: number;
    // 783 obf: bootstrap.bjx._hxu
    field_1301: number;
    // 783 obf: bootstrap.bjx._hxw
    field_1302: number;
    // 783 obf: bootstrap.bjx._hxy
    field_1303: number;
    // 783 obf: bootstrap.bjx._hxz
    field_1304: boolean;
    // 783 obf: bootstrap.bjx.loop
    loop: boolean;
    // 783 obf: bootstrap.bjx._hya
    field_1305: number;
    // 783 obf: bootstrap.bjx._ejx
    field_962: number;
    // 783 obf: bootstrap.bjx._hyc
    field_1306: number;
    // 783 obf: bootstrap.bjx._hyd
    field_1307: boolean;
    // 783 obf: bootstrap.bjx._hye
    field_1308: number;
    // 783 obf: bootstrap.bjx._hyf
    field_1309: number;
    // 783 obf: bootstrap.bjx._hyg
    field_1310: number;
    // 783 obf: bootstrap.bjx._hyh
    field_1311: number;
    // 783 obf: bootstrap.bjx._hyi
    field_1312: number;
    // 783 obf: bootstrap.bjx._hyj
    field_1313: boolean;
    // 783 obf: bootstrap.bjx._hyl
    field_1314: boolean;
    // 783 obf: bootstrap.bjx._hym
    field_1315: boolean;
    // 783 obf: bootstrap.bjx._hyn
    field_392: boolean;
    // 783 obf: bootstrap.bjx._hyo
    field_1316: number[] | undefined;

    // 783 obf: bootstrap.bjx.<init>
    constructor(arg0: Packet);
    // 783 obf: bootstrap.bjx.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('1175 ');
        }
        this.type = field_4803;

        this.field_978 = field_4805;

        this.field_1282 = field_4805;
        this.field_1283 = undefined;
        this.field_1284 = undefined;
        this.field_1285 = 100;

        this.field_1288 = undefined;
        this.field_1289 = 100;

        this.field_1292 = true;
        this.field_1293 = undefined;
        this.field_1294 = 100;
        this.field_1295 = 100;
        this.field_1296 = -1;

        this.field_1301 = -2;
        this.field_1302 = -2;
        this.field_1303 = 0;
        this.field_1304 = true;
        this.loop = true;
        this.field_1305 = -1;
        this.field_962 = -1;
        this.field_1306 = 0;
        this.field_1307 = true;
        this.field_1308 = 0;
        this.field_1309 = 0;
        this.field_1310 = 0;
        this.field_1311 = 0;
        this.field_1312 = 0;
        this.field_1313 = true;
        this.field_1314 = false;
        this.field_1315 = true;
        this.field_392 = false;
        this.field_1316 = undefined;

        method_4279.call(this, arg0);
    }

    // 783 obf: bootstrap.bjx._hyq
    method_1158(): number {
        return this.field_1276;
    }

    // 783 obf: bootstrap.bjx._hyr
    method_1159(): number {
        return this.field_1277;
    }

    // 783 obf: bootstrap.bjx._hyt
    method_1160(): number {
        return this.field_1278;
    }

    // 783 obf: bootstrap.bjx._hyu
    method_1161(): number {
        return this.field_1279;
    }

    // 783 obf: bootstrap.bjx._hyw
    method_1162(): number {
        return this.field_1280;
    }

    // 783 obf: bootstrap.bjx._hyy
    method_1163(): number {
        return this.field_1281;
    }

    // 783 obf: bootstrap.bjx._hyz
    method_1164(): number {
        return this.field_1282;
    }

    // 783 obf: bootstrap.bjx._hzb
    method_1165(): number | undefined {
        return this.field_1283;
    }

    // 783 obf: bootstrap.bjx._hzd
    method_1166(): number | undefined {
        return this.field_1284;
    }

    // 783 obf: bootstrap.bjx._hzf
    method_1167(): number {
        return this.field_1285;
    }

    // 783 obf: bootstrap.bjx._hzh
    method_1168(): number {
        return this.field_1286;
    }

    // 783 obf: bootstrap.bjx._hzj
    method_1169(): number {
        return this.field_1287;
    }

    // 783 obf: bootstrap.bjx._hzk
    method_1170(): number | undefined {
        return this.field_1288;
    }

    // 783 obf: bootstrap.bjx._hzm
    method_1171(): number {
        return this.field_1289;
    }

    // 783 obf: bootstrap.bjx._hzo
    method_1172(): number {
        return this.field_1290;
    }

    // 783 obf: bootstrap.bjx._hzq
    method_1173(): number {
        return this.field_1291;
    }

    // 783 obf: bootstrap.bjx._hzs
    method_1174(): boolean {
        return this.field_1292;
    }

    // 783 obf: bootstrap.bjx._hzu
    method_1175(): number | undefined {
        return this.field_1293;
    }

    // 783 obf: bootstrap.bjx._hzv
    method_1176(): number {
        return this.field_1294;
    }

    // 783 obf: bootstrap.bjx._hzw
    method_1177(): number {
        return this.field_1295;
    }

    // 783 obf: bootstrap.bjx._hzx
    method_901(): number {
        return this.field_1296;
    }

    // 783 obf: bootstrap.bjx._hzy
    method_1178(): unknown {
        return this.field_1297;
    }

    // 783 obf: bootstrap.bjx._hzz
    method_1179(): number {
        return this.field_1298;
    }

    // 783 obf: bootstrap.bjx._iab
    method_1180(): number {
        return this.field_1299;
    }

    // 783 obf: bootstrap.bjx._iad
    method_1181(): number {
        return this.field_1300;
    }

    // 783 obf: bootstrap.bjx._iaf
    method_1182(): number {
        return this.field_1303;
    }

    // 783 obf: bootstrap.bjx._iah
    method_1183(): boolean {
        return this.field_1307;
    }

    // 783 obf: bootstrap.bjx._iai
    method_1184(): number {
        return this.field_1311;
    }

    // 783 obf: bootstrap.bjx._iak
    method_1185(): number {
        return this.field_1312;
    }

    // 783 obf: bootstrap.bjx._ial
    method_1186(): number {
        return this.field_1308;
    }

    // 783 obf: bootstrap.bjx._ian
    method_1187(): number {
        return this.field_1309;
    }

    // 783 obf: bootstrap.bjx._iao
    method_1188(): number {
        return this.field_1310;
    }

    // 783 obf: bootstrap.bjx._iap
    method_1189(): boolean {
        return this.field_1313;
    }

    // 783 obf: bootstrap.bjx._iar
    method_306(): boolean {
        return this.field_392;
    }

    // 783 obf: bootstrap.bjx._ias
    method_1190(): number[] | undefined {
        return this.field_1316;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 783 obf: bootstrap.bjx.a
method_4279 = function initializeClass205(this: class_36, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_1276 = arg0.method_171() / field_4811;
            this.field_1277 = arg0.method_171() / field_4811;
            this.field_1278 = arg0.method_171() / field_4811;
            this.field_1279 = arg0.method_171() / field_4811;
        } else if (var1 === 2) {
            this.field_978 = arg0.g1();
        } else if (var1 === 3) {
            this.field_1280 = arg0.g4s();
            this.field_1281 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_1282 = arg0.g1();
            this.field_1283 = arg0.method_189();
        } else if (var1 === 5) {
            this.field_1286 = this.field_1287 = arg0.method_171();
        } else if (var1 === 6) {
            this.field_1290 = arg0.g4s();
            this.field_1291 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_1297 = arg0.method_171();
            this.field_1298 = arg0.method_171();
        } else if (var1 === 8) {
            this.field_1299 = arg0.method_171();
            this.field_1300 = arg0.method_171();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_1316 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_1316[var4] = arg0.method_171();
            }
        } else if (var1 === 12) {
            this.field_1301 = arg0.method_189();
        } else if (var1 === 13) {
            this.field_1302 = arg0.method_189();
        } else if (var1 === 14) {
            this.field_1303 = arg0.method_171();
        } else if (var1 === 15) {
            this.field_1296 = arg0.method_171();
        } else if (var1 === 16) {
            this.field_1304 = arg0.g1() === 1;
            this.field_1305 = arg0.method_171();
            this.field_962 = arg0.method_171();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.method_171();
        } else if (var1 === 18) {
            this.field_1293 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_1306 = arg0.g1();
        } else if (var1 === 20) {
            this.field_1294 = arg0.g1();
        } else if (var1 === 21) {
            this.field_1295 = arg0.g1();
        } else if (var1 === 22) {
            this.field_1284 = arg0.g4s();
            if (this.field_1284 === -1) {
                this.field_1284 = undefined;
            }
        } else if (var1 === 23) {
            this.field_1285 = arg0.g1();
        } else if (var1 === 24) {
            this.field_1292 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_1307 = false;
        } else if (var1 === 27) {
            this.field_1288 = arg0.method_171();
        } else if (var1 === 28) {
            this.field_1289 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_1311 = this.field_1312 = arg0.method_188() / field_4811;
            } else {
                this.field_1311 = arg0.method_188() / field_4811;
                this.field_1312 = arg0.method_188() / field_4811;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_1286 = arg0.method_171();
            this.field_1287 = arg0.method_171();
        } else if (var1 === 32) {
            this.field_1313 = false;
        } else if (var1 === 33) {
            this.field_1314 = true;
        } else if (var1 === 34) {
            this.field_1315 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_1308 = this.field_1309 = arg0.method_188() / field_4811;
            } else {
                this.field_1308 = arg0.method_188() / field_4811;
                this.field_1309 = arg0.method_188() / field_4811;
                this.field_1310 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_392 = true;
        } else {
            throw new Error('1176 ' + var1);
        }
    }
};
