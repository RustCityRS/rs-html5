import type { Packet } from '../bytepacking/Packet';
// 831 obf: bootstrap.jl.a
let method_4390: (this: class_93, arg0: Packet) => void;

// 831 obf: bootstrap.jl.g
const field_4903 = 0;
// 831 obf: bootstrap.jl.h
const field_4904 = 1;
// 831 obf: bootstrap.jl.j
const field_4905 = 0;
// 831 obf: bootstrap.jl.k
const field_4906 = 1;
// 831 obf: bootstrap.jl.i
const field_4907 = 2;
// 831 obf: bootstrap.jl.m
const field_4908 = -2;
// 831 obf: bootstrap.jl.e
const field_4909 = -1;
// 831 obf: bootstrap.jl.d
const field_4910 = -1;
// 831 obf: bootstrap.jl.c
const field_4911 = 2048 / (2 * Math.PI);
// 831 obf: bootstrap.jl
export class class_93 {
    // 831 obf: bootstrap.jl._he
    myID: unknown;
    // 831 obf: bootstrap.jl.type
    type: number;
    // 831 obf: bootstrap.jl._ioc
    field_1362!: number;
    // 831 obf: bootstrap.jl._ioe
    field_1363!: number;
    // 831 obf: bootstrap.jl._iog
    field_1364!: number;
    // 831 obf: bootstrap.jl._ioh
    field_1365!: number;
    // 831 obf: bootstrap.jl._wa
    field_1366: number;
    // 831 obf: bootstrap.jl._ioi
    field_1367!: number;
    // 831 obf: bootstrap.jl._iok
    field_1368!: number;
    // 831 obf: bootstrap.jl._ike
    field_1369: number;
    // 831 obf: bootstrap.jl._ikg
    field_1370: number | undefined;
    // 831 obf: bootstrap.jl._iki
    field_1371: number | undefined;
    // 831 obf: bootstrap.jl._ikk
    field_1372: number;
    // 831 obf: bootstrap.jl._iom
    field_1373!: number;
    // 831 obf: bootstrap.jl._ion
    field_1374!: number;
    // 831 obf: bootstrap.jl._ikl
    field_1375: number | undefined;
    // 831 obf: bootstrap.jl._ikm
    field_1376: number;
    // 831 obf: bootstrap.jl._ioq
    field_1377!: number;
    // 831 obf: bootstrap.jl._ios
    field_1378!: number;
    // 831 obf: bootstrap.jl._ikn
    field_1379: boolean;
    // 831 obf: bootstrap.jl._ikp
    field_1380: number | undefined;
    // 831 obf: bootstrap.jl._ikq
    field_1381: number;
    // 831 obf: bootstrap.jl._ikr
    field_1382: number;
    // 831 obf: bootstrap.jl._ies
    field_1383: number;
    // 831 obf: bootstrap.jl._iot
    field_1384: unknown;
    // 831 obf: bootstrap.jl._iou
    field_1385!: number;
    // 831 obf: bootstrap.jl._iow
    field_1386!: number;
    // 831 obf: bootstrap.jl._ioy
    field_1387!: number;
    // 831 obf: bootstrap.jl._ikt
    field_1388: number;
    // 831 obf: bootstrap.jl._ikv
    field_1389: number;
    // 831 obf: bootstrap.jl._ikw
    field_1390: number;
    // 831 obf: bootstrap.jl._ikx
    field_1391: boolean;
    // 831 obf: bootstrap.jl.loop
    loop: boolean;
    // 831 obf: bootstrap.jl._ikz
    field_1392: number;
    // 831 obf: bootstrap.jl._epp
    field_1101: number;
    // 831 obf: bootstrap.jl._ilb
    field_1393: number;
    // 831 obf: bootstrap.jl._ild
    field_1394: boolean;
    // 831 obf: bootstrap.jl._ilf
    field_1395: number;
    // 831 obf: bootstrap.jl._ilh
    field_1396: number;
    // 831 obf: bootstrap.jl._ilj
    field_1397: number;
    // 831 obf: bootstrap.jl._ill
    field_1398: number;
    // 831 obf: bootstrap.jl._ilm
    field_1399: number;
    // 831 obf: bootstrap.jl._ilo
    field_1400: boolean;
    // 831 obf: bootstrap.jl._ilq
    field_1401: boolean;
    // 831 obf: bootstrap.jl._ils
    field_1402: boolean;
    // 831 obf: bootstrap.jl._ilu
    field_1166: boolean;
    // 831 obf: bootstrap.jl._ilv
    field_1403: number[] | undefined;

    // 831 obf: bootstrap.jl.<init>
    constructor(arg0: Packet);
    // 831 obf: bootstrap.jl.<init>
    constructor(arg0?: Packet) {
        if (arg0 === undefined) {
            throw new Error('284 ');
        }
        this.type = field_4903;

        this.field_1366 = field_4905;

        this.field_1369 = field_4905;
        this.field_1370 = undefined;
        this.field_1371 = undefined;
        this.field_1372 = 100;

        this.field_1375 = undefined;
        this.field_1376 = 100;

        this.field_1379 = true;
        this.field_1380 = undefined;
        this.field_1381 = 100;
        this.field_1382 = 100;
        this.field_1383 = -1;

        this.field_1388 = -2;
        this.field_1389 = -2;
        this.field_1390 = 0;
        this.field_1391 = true;
        this.loop = true;
        this.field_1392 = -1;
        this.field_1101 = -1;
        this.field_1393 = 0;
        this.field_1394 = true;
        this.field_1395 = 0;
        this.field_1396 = 0;
        this.field_1397 = 0;
        this.field_1398 = 0;
        this.field_1399 = 0;
        this.field_1400 = true;
        this.field_1401 = false;
        this.field_1402 = true;
        this.field_1166 = false;
        this.field_1403 = undefined;

        method_4390.call(this, arg0);
    }

    // 831 obf: bootstrap.jl._ilw
    method_867(): number {
        return this.field_1362;
    }

    // 831 obf: bootstrap.jl._ily
    method_868(): number {
        return this.field_1363;
    }

    // 831 obf: bootstrap.jl._ima
    method_869(): number {
        return this.field_1364;
    }

    // 831 obf: bootstrap.jl._imc
    method_870(): number {
        return this.field_1365;
    }

    // 831 obf: bootstrap.jl._ime
    method_871(): number {
        return this.field_1367;
    }

    // 831 obf: bootstrap.jl._imf
    method_872(): number {
        return this.field_1368;
    }

    // 831 obf: bootstrap.jl._imi
    method_873(): number {
        return this.field_1369;
    }

    // 831 obf: bootstrap.jl._imj
    method_874(): number | undefined {
        return this.field_1370;
    }

    // 831 obf: bootstrap.jl._iml
    method_875(): number | undefined {
        return this.field_1371;
    }

    // 831 obf: bootstrap.jl._imn
    method_876(): number {
        return this.field_1372;
    }

    // 831 obf: bootstrap.jl._imp
    method_877(): number {
        return this.field_1373;
    }

    // 831 obf: bootstrap.jl._imr
    method_878(): number {
        return this.field_1374;
    }

    // 831 obf: bootstrap.jl._imt
    method_879(): number | undefined {
        return this.field_1375;
    }

    // 831 obf: bootstrap.jl._imv
    method_880(): number {
        return this.field_1376;
    }

    // 831 obf: bootstrap.jl._imw
    method_881(): number {
        return this.field_1377;
    }

    // 831 obf: bootstrap.jl._imx
    method_882(): number {
        return this.field_1378;
    }

    // 831 obf: bootstrap.jl._imy
    method_883(): boolean {
        return this.field_1379;
    }

    // 831 obf: bootstrap.jl._imz
    method_884(): number | undefined {
        return this.field_1380;
    }

    // 831 obf: bootstrap.jl._inb
    method_885(): number {
        return this.field_1381;
    }

    // 831 obf: bootstrap.jl._ind
    method_886(): number {
        return this.field_1382;
    }

    // 831 obf: bootstrap.jl._ine
    method_756(): number {
        return this.field_1383;
    }

    // 831 obf: bootstrap.jl._ing
    method_887(): unknown {
        return this.field_1384;
    }

    // 831 obf: bootstrap.jl._inh
    method_888(): number {
        return this.field_1385;
    }

    // 831 obf: bootstrap.jl._inj
    method_889(): number {
        return this.field_1386;
    }

    // 831 obf: bootstrap.jl._inl
    method_890(): number {
        return this.field_1387;
    }

    // 831 obf: bootstrap.jl._inm
    method_891(): number {
        return this.field_1390;
    }

    // 831 obf: bootstrap.jl._ino
    method_892(): boolean {
        return this.field_1394;
    }

    // 831 obf: bootstrap.jl._inp
    method_893(): number {
        return this.field_1398;
    }

    // 831 obf: bootstrap.jl._inq
    method_894(): number {
        return this.field_1399;
    }

    // 831 obf: bootstrap.jl._ins
    method_895(): number {
        return this.field_1395;
    }

    // 831 obf: bootstrap.jl._inu
    method_896(): number {
        return this.field_1396;
    }

    // 831 obf: bootstrap.jl._inw
    method_897(): number {
        return this.field_1397;
    }

    // 831 obf: bootstrap.jl._iny
    method_898(): boolean {
        return this.field_1400;
    }

    // 831 obf: bootstrap.jl._inz
    method_666(): boolean {
        return this.field_1166;
    }

    // 831 obf: bootstrap.jl._ioa
    method_899(): number[] | undefined {
        return this.field_1403;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}

// 831 obf: bootstrap.jl.a
method_4390 = function initializeClass187(this: class_93, arg0: Packet): void {
    while (true) {
        const var1 = arg0.g1();
        if (var1 === 0) {
            break;
        } else if (var1 === 1) {
            this.field_1362 = arg0.method_226() / field_4911;
            this.field_1363 = arg0.method_226() / field_4911;
            this.field_1364 = arg0.method_226() / field_4911;
            this.field_1365 = arg0.method_226() / field_4911;
        } else if (var1 === 2) {
            this.field_1366 = arg0.g1();
        } else if (var1 === 3) {
            this.field_1367 = arg0.g4s();
            this.field_1368 = arg0.g4s();
        } else if (var1 === 4) {
            this.field_1369 = arg0.g1();
            this.field_1370 = arg0.method_225();
        } else if (var1 === 5) {
            this.field_1373 = this.field_1374 = arg0.method_226();
        } else if (var1 === 6) {
            this.field_1377 = arg0.g4s();
            this.field_1378 = arg0.g4s();
        } else if (var1 === 7) {
            this.field_1384 = arg0.method_226();
            this.field_1385 = arg0.method_226();
        } else if (var1 === 8) {
            this.field_1386 = arg0.method_226();
            this.field_1387 = arg0.method_226();
        } else if (var1 === 9) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2 * 2);
        } else if (var1 === 10) {
            const var3 = arg0.g1();
            this.field_1403 = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.field_1403[var4] = arg0.method_226();
            }
        } else if (var1 === 12) {
            this.field_1388 = arg0.method_225();
        } else if (var1 === 13) {
            this.field_1389 = arg0.method_225();
        } else if (var1 === 14) {
            this.field_1390 = arg0.method_226();
        } else if (var1 === 15) {
            this.field_1383 = arg0.method_226();
        } else if (var1 === 16) {
            this.field_1391 = arg0.g1() === 1;
            this.field_1392 = arg0.method_226();
            this.field_1101 = arg0.method_226();
            this.loop = arg0.g1() === 1;
        } else if (var1 === 17) {
            arg0.method_226();
        } else if (var1 === 18) {
            this.field_1380 = arg0.g4s();
        } else if (var1 === 19) {
            this.field_1393 = arg0.g1();
        } else if (var1 === 20) {
            this.field_1381 = arg0.g1();
        } else if (var1 === 21) {
            this.field_1382 = arg0.g1();
        } else if (var1 === 22) {
            this.field_1371 = arg0.g4s();
            if (this.field_1371 === -1) {
                this.field_1371 = undefined;
            }
        } else if (var1 === 23) {
            this.field_1372 = arg0.g1();
        } else if (var1 === 24) {
            this.field_1379 = false;
        } else if (var1 === 25) {
            const var5 = arg0.g1();
            arg0.setPos(arg0.getPos() + var5 * 2);
        } else if (var1 === 26) {
            this.field_1394 = false;
        } else if (var1 === 27) {
            this.field_1375 = arg0.method_226();
        } else if (var1 === 28) {
            this.field_1376 = arg0.g1();
        } else if (var1 === 29) {
            if (arg0.g1() === 0) {
                this.field_1398 = this.field_1399 = arg0.method_227() / field_4911;
            } else {
                this.field_1398 = arg0.method_227() / field_4911;
                this.field_1399 = arg0.method_227() / field_4911;
            }
        } else if (var1 === 30) {
        } else if (var1 === 31) {
            this.field_1373 = arg0.method_226();
            this.field_1374 = arg0.method_226();
        } else if (var1 === 32) {
            this.field_1400 = false;
        } else if (var1 === 33) {
            this.field_1401 = true;
        } else if (var1 === 34) {
            this.field_1402 = false;
        } else if (var1 === 35) {
            if (arg0.g1() === 0) {
                this.field_1395 = this.field_1396 = arg0.method_227() / field_4911;
            } else {
                this.field_1395 = arg0.method_227() / field_4911;
                this.field_1396 = arg0.method_227() / field_4911;
                this.field_1397 = arg0.g1();
            }
        } else if (var1 === 36) {
            this.field_1166 = true;
        } else {
            throw new Error('285 ' + var1);
        }
    }
};
