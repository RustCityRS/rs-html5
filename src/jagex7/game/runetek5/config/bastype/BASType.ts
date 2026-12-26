import type { Packet } from '../../../../bytepacking/Packet';

// 858 obf: bootstrap.bme
export class BASType {
    // 858 obf: bootstrap.bme._ha
    readonly myList: unknown;
    // 858 obf: bootstrap.bme._gz
    readonly myID: number;
    // 858 obf: bootstrap.bme._jn
    ready: number;
    // 858 obf: bootstrap.bme._ojv
    private randomreadyanim: number[] | null;
    // 858 obf: bootstrap.bme._ojw
    private randomreadyanim_weight: number[] | null;
    // 858 obf: bootstrap.bme._ojy
    private randomreadyanim_totalweight: number;
    // 858 obf: bootstrap.bme._oka
    private readyanim_l: number;
    // 858 obf: bootstrap.bme._okb
    private readyanim_r: number;
    // 858 obf: bootstrap.bme._okc
    private walkanim: number;
    // 858 obf: bootstrap.bme._okd
    private walkanim_b: number;
    // 858 obf: bootstrap.bme._okf
    private walkanim_l: number;
    // 858 obf: bootstrap.bme._okg
    private walkanim_r: number;
    // 858 obf: bootstrap.bme._okh
    private field_2327: number;
    // 858 obf: bootstrap.bme._oki
    private field_2328: number;
    // 858 obf: bootstrap.bme._okj
    private runanim: number;
    // 858 obf: bootstrap.bme._okl
    private runanim_b: number;
    // 858 obf: bootstrap.bme._okm
    private runanim_l: number;
    // 858 obf: bootstrap.bme._oko
    private runanim_r: number;
    // 858 obf: bootstrap.bme._okp
    private field_2329: number;
    // 858 obf: bootstrap.bme._okq
    private field_2330: number;
    // 858 obf: bootstrap.bme._oks
    private crawlanim: number;
    // 858 obf: bootstrap.bme._oku
    private crawlanim_b: number;
    // 858 obf: bootstrap.bme._okv
    private crawlanim_l: number;
    // 858 obf: bootstrap.bme._okx
    private crawlanim_r: number;
    // 858 obf: bootstrap.bme._okz
    private field_2331: number;
    // 858 obf: bootstrap.bme._olb
    private field_2332: number;
    // 858 obf: bootstrap.bme._olc
    private xof: number;
    // 858 obf: bootstrap.bme._old
    private yof: number;
    // 858 obf: bootstrap.bme._ole
    private field_2333: number;
    // 858 obf: bootstrap.bme._olg
    private field_2334: number;
    // 858 obf: bootstrap.bme._olh
    field_2335: number;
    // 858 obf: bootstrap.bme._olj
    field_1859: number;
    // 858 obf: bootstrap.bme._olk
    overlayheight: number;
    // 858 obf: bootstrap.bme._olm
    spotshadow: boolean;
    // 858 obf: bootstrap.bme.<init>
    constructor(arg0: number, arg1: unknown) {
        if (arg0 === undefined || arg1 === undefined) {
            throw new Error('1522 ');
        }
        this.myList = arg1;
        this.myID = arg0;
        this.ready = -1;
        this.randomreadyanim = null;
        this.randomreadyanim_weight = null;
        this.randomreadyanim_totalweight = 0;
        this.readyanim_l = -1;
        this.readyanim_r = -1;
        this.walkanim = -1;
        this.walkanim_b = -1;
        this.walkanim_l = -1;
        this.walkanim_r = -1;
        this.field_2327 = -1;
        this.field_2328 = -1;
        this.runanim = -1;
        this.runanim_b = -1;
        this.runanim_l = -1;
        this.runanim_r = -1;
        this.field_2329 = -1;
        this.field_2330 = -1;
        this.crawlanim = -1;
        this.crawlanim_b = -1;
        this.crawlanim_l = -1;
        this.crawlanim_r = -1;
        this.field_2331 = -1;
        this.field_2332 = -1;
        this.xof = 0;
        this.yof = 0;
        this.field_2333 = 0;
        this.field_2334 = 0;
        this.field_2335 = -1;
        this.field_1859 = -1;
        this.overlayheight = -1;
        this.spotshadow = true;
    }

    // 858 obf: bootstrap.bme._olo
    getReadyAnim(): number {
        return this.ready;
    }

    // 858 obf: bootstrap.bme._olq
    getRandomReadyAnims(): number[] | null {
        return this.randomreadyanim;
    }

    // 858 obf: bootstrap.bme._olr
    getRandomReadyAnimWeights(): number[] | null {
        return this.randomreadyanim_weight;
    }

    // 858 obf: bootstrap.bme._olt
    getReadyAnimL(): number {
        return this.readyanim_l;
    }

    // 858 obf: bootstrap.bme._olv
    getReadyAnimR(): number {
        return this.readyanim_r;
    }

    // 858 obf: bootstrap.bme._olx
    getWalkAnim(): number {
        return this.walkanim;
    }

    // 858 obf: bootstrap.bme._olz
    getWalkAnimB(): number {
        return this.walkanim_b;
    }

    // 858 obf: bootstrap.bme._oma
    getWalkAnimL(): number {
        return this.walkanim_l;
    }

    // 858 obf: bootstrap.bme._omc
    getWalkAnimR(): number {
        return this.walkanim_r;
    }

    // 858 obf: bootstrap.bme._ome
    method_1852(): number {
        return this.field_2327;
    }

    // 858 obf: bootstrap.bme._omf
    method_1853(): number {
        return this.field_2328;
    }

    // 858 obf: bootstrap.bme._omg
    getRunAnim(): number {
        return this.runanim;
    }

    // 858 obf: bootstrap.bme._omi
    getRunAnimB(): number {
        return this.runanim_b;
    }

    // 858 obf: bootstrap.bme._omk
    getRunAnimL(): number {
        return this.runanim_l;
    }

    // 858 obf: bootstrap.bme._omm
    getRunAnimR(): number {
        return this.runanim_r;
    }

    // 858 obf: bootstrap.bme._omo
    method_1854(): number {
        return this.field_2329;
    }

    // 858 obf: bootstrap.bme._omp
    method_1855(): number {
        return this.field_2330;
    }

    // 858 obf: bootstrap.bme._omq
    getCrawlAnim(): number {
        return this.crawlanim;
    }

    // 858 obf: bootstrap.bme._omr
    getCrawlAnimB(): number {
        return this.crawlanim_b;
    }

    // 858 obf: bootstrap.bme._oms
    getCrawlAnimL(): number {
        return this.crawlanim_l;
    }

    // 858 obf: bootstrap.bme._omu
    getCrawlAnimR(): number {
        return this.crawlanim_r;
    }

    // 858 obf: bootstrap.bme._omv
    method_1856(): number {
        return this.field_2331;
    }

    // 858 obf: bootstrap.bme._omx
    method_1857(): number {
        return this.field_2332;
    }

    // 858 obf: bootstrap.bme._omz
    getOffsetX(): number {
        return this.xof;
    }

    // 858 obf: bootstrap.bme._onb
    getOffsetY(): number {
        return this.yof;
    }

    // 858 obf: bootstrap.bme._ond
    method_1850(): number {
        return this.field_2333;
    }

    // 858 obf: bootstrap.bme._onf
    method_1851(): number {
        return this.field_2334;
    }

    // 858 obf: bootstrap.bme._fwc
    getOverlayHeight(): number {
        return this.overlayheight;
    }

    // 858 obf: bootstrap.bme.decode
    decode(arg0: Packet): void {
        while (true) {
            const var1 = arg0.g1();
            if (var1 === undefined) {
                throw new Error('1523 ');
                break;
            }
            if (var1 === 0) {
                break;
            }
            this.decodeNext(arg0, var1);
        }
    }

    // 858 obf: bootstrap.bme._yh
    decodeNext(arg0: Packet, arg1: number): void {
        if (arg1 === 1) {
            this.ready = arg0.gSmart2or4null();
            this.walkanim = arg0.gSmart2or4null();
        } else if (arg1 === 2) {
            this.crawlanim = arg0.gSmart2or4null();
        } else if (arg1 === 3) {
            this.crawlanim_b = arg0.gSmart2or4null();
        } else if (arg1 === 4) {
            this.crawlanim_l = arg0.gSmart2or4null();
        } else if (arg1 === 5) {
            this.crawlanim_r = arg0.gSmart2or4null();
        } else if (arg1 === 6) {
            this.runanim = arg0.gSmart2or4null();
        } else if (arg1 === 7) {
            this.runanim_b = arg0.gSmart2or4null();
        } else if (arg1 === 8) {
            this.runanim_l = arg0.gSmart2or4null();
        } else if (arg1 === 9) {
            this.runanim_r = arg0.gSmart2or4null();
        } else if (arg1 === 26) {
            this.xof = arg0.g1() * 4;
            this.yof = arg0.g1() * 4;
        } else if (arg1 === 27) {
            const var1 = arg0.g1();
            arg0.setPos(arg0.getPos() + var1 * 2);
        } else if (arg1 === 28) {
            const var2 = arg0.g1();
            arg0.setPos(arg0.getPos() + var2);
        } else if (arg1 === 29) {
            arg0.g1();
        } else if (arg1 === 30) {
            arg0.g2();
        } else if (arg1 === 31) {
            arg0.g1();
        } else if (arg1 === 32) {
            arg0.g2();
        } else if (arg1 === 33) {
            arg0.g2s();
        } else if (arg1 === 34) {
            arg0.g1();
        } else if (arg1 === 35) {
            arg0.g2();
        } else if (arg1 === 36) {
            arg0.g2s();
        } else if (arg1 === 37) {
            arg0.g1();
        } else if (arg1 === 38) {
            this.readyanim_l = arg0.gSmart2or4null();
        } else if (arg1 === 39) {
            this.readyanim_r = arg0.gSmart2or4null();
        } else if (arg1 === 40) {
            this.walkanim_b = arg0.gSmart2or4null();
        } else if (arg1 === 41) {
            this.walkanim_l = arg0.gSmart2or4null();
        } else if (arg1 === 42) {
            this.walkanim_r = arg0.gSmart2or4null();
        } else if (arg1 === 43) {
            this.field_2335 = arg0.gSmart2or4null();
        } else if (arg1 === 44) {
            this.field_1859 = arg0.gSmart2or4null();
        } else if (arg1 === 45) {
            this.overlayheight = arg0.g2();
        } else if (arg1 === 46) {
            this.field_2331 = arg0.gSmart2or4null();
        } else if (arg1 === 47) {
            this.field_2332 = arg0.gSmart2or4null();
        } else if (arg1 === 48) {
            this.field_2329 = arg0.gSmart2or4null();
        } else if (arg1 === 49) {
            this.field_2330 = arg0.gSmart2or4null();
        } else if (arg1 === 50) {
            this.field_2327 = arg0.gSmart2or4null();
        } else if (arg1 === 51) {
            this.field_2328 = arg0.gSmart2or4null();
        } else if (arg1 === 52) {
            const var3 = arg0.g1();
            this.randomreadyanim = new Array<number>(var3);
            this.randomreadyanim_weight = new Array<number>(var3);
            for (let var4 = 0; var4 < var3; var4++) {
                this.randomreadyanim[var4] = arg0.gSmart2or4null();
                const var5 = arg0.g1();
                this.randomreadyanim_weight[var4] = var5;
                this.randomreadyanim_totalweight += var5;
            }
        } else if (arg1 === 53) {
            this.spotshadow = false;
        } else if (arg1 === 54) {
            this.field_2333 = arg0.g1() << 2;
            this.field_2334 = arg0.g1() << 2;
        } else if (arg1 === 55) {
            arg0.setPos(arg0.getPos() + 3);
        } else if (arg1 === 56) {
            arg0.setPos(arg0.getPos() + 1 + 6);
        }
    }

    // 858 obf: bootstrap.bme._ong
    method_1849(): number {
        if (this.ready !== -1) {
            return this.ready;
        }
        if (this.randomreadyanim !== null) {
            let var1 = Math.floor(Math.random() * this.randomreadyanim_totalweight);
            let var2 = 0;
            while (var1 >= this.randomreadyanim_weight![var2]) {
                var1 -= this.randomreadyanim_weight![var2];
                var2++;
            }
            return this.randomreadyanim[var2];
        }
        return -1;
    }
    static {
        for (const key of Object.getOwnPropertyNames(this.prototype)) {
            if (key !== 'constructor') Object.defineProperty(this.prototype, key, { enumerable: true });
        }
    }
}
