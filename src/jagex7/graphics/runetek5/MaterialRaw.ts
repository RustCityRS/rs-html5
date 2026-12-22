// 858 f.egg, g.fnl, bootstrap.byc (module 141)
const SIZE_CODE_64 = 0;
const SIZE_CODE_128 = 1;
const SIZE_CODE_256 = 2;
const SIZE_CODE_512 = 3;
const SIZE_CODE_1024 = 4;
const ALPHA_OPAQUE = 0;
const ALPHA_TESTED = 1;
const ALPHA_BLENDED = 2;
const v = 0;
const n = 1;
const q = 2;
const Z = 0;
const I = 1;
const d = 2;
const j = 3;
const aj = 4;
const ab = 5;
const ah = 0;
const b = 1;
const ac = 2;
const af = 3;
const A = 4;
const ap = 5;
const ae = 1;
const aa = 2;
const Q = 4;
const s = 8;
const TYPE_FLAG_CUBEMAP = 16;
const J = 1;
const F = 2;
const aq = 4;
const ai = 8;
const B = 16;
const Y = 32;
const k = 64;
const x = 128;
const N = 256;
const o = 512;
const WRAP_NONE = 0;
const WRAP_REPEAT = 1;
const WRAP_CLAMP = 2;
const WRAP_BORDER = 3;
const FLAG_SPEED_U = 1;
const FLAG_SPEED_V = 2;
const V = 0;
const c = 1;
const m = 2;
const ao = 3;
const ad = 4;
const W = 5;
const z = 6;
const ag = 7;
const e = 8;
const al = 9;
const G = 10;
const t = 11;
const am = 12;
const r = 13;
const O = 14;
const C = 15;
const U = 16;
const a = 0;
const E = 1;
const ak = 2;
export class MaterialRaw {
    declare materialID: any;
    declare member1361: boolean;
    declare member1362: boolean;
    declare member1363: boolean;
    declare member1364: boolean;
    declare isCubemap: boolean;
    declare size: number;
    declare member1366: boolean;
    declare member1367: boolean;
    declare speedU: number;
    declare speedV: number;
    declare member1370: number;
    declare member1371: number;
    declare member1372: number;
    declare member1373: number;
    declare member1374: number;
    declare member1375: number;
    declare member1376: number;
    declare member1377: number;
    declare hdr: boolean;
    declare facetMode: any;
    declare blendMode: any;
    declare alphaMode: any;
    declare member1381: number;
    declare repeatS: any;
    declare repeatT: any;
    declare member1384: boolean;
    declare member1385: boolean;
    declare isLegacyMaterial: boolean;
    declare effect: number;
    declare effectArg1: number;
    declare effectArg2: number;
    declare member1390: boolean;
    declare mipmapping: number;
    declare lowdetail: boolean;
    declare highdetail: boolean;
    declare legacyBrightness: number;
    declare legacyWhiteness: number;
    declare combineMode: number;
    declare colour$0: number;
    constructor(materialID, packet) {
        this.materialID = materialID;
        this.member1361 = false;
        this.member1362 = false;
        this.member1363 = false;
        this.member1364 = false;
        this.isCubemap = false;
        this.size = 64;
        this.member1366 = false;
        this.member1367 = false;
        this.speedU = 0;
        this.speedV = 0;
        this.member1370 = 0;
        this.member1371 = 0;
        this.member1372 = 0;
        this.member1373 = 0;
        this.member1374 = 0;
        this.member1375 = 0;
        this.member1376 = 0;
        this.member1377 = -1;
        this.hdr = false;
        this.facetMode = v;
        this.blendMode = I;
        this.alphaMode = ALPHA_OPAQUE;
        this.member1381 = 255;
        this.repeatS = WRAP_NONE;
        this.repeatT = WRAP_NONE;
        this.member1384 = false;
        this.member1385 = false;
        this.isLegacyMaterial = false;
        this.effect = 0;
        this.effectArg1 = 0;
        this.effectArg2 = 0;
        this.member1390 = false;
        this.mipmapping = 0;
        this.lowdetail = false;
        this.highdetail = false;
        this.legacyBrightness = 0;
        this.legacyWhiteness = 0;
        this.combineMode = 0;
        this.colour$0 = 0;
        if (packet !== undefined) {
            if (packet !== null) {
                decode.call(this, packet);
            }
        } else {
            throw new Error('933 ');
        }
    }
    getID() {
        return this.materialID;
    }
    getSize() {
        return this.size;
    }
    member1398() {
        return this.member1361;
    }
    member1399() {
        return this.member1362;
    }
    member1400() {
        return this.member1363;
    }
    member1401() {
        return this.member1364;
    }
    member1402() {
        return this.isCubemap;
    }
    member1403() {
        return this.member1377;
    }
    member1404() {
        return this.speedU;
    }
    member1405() {
        return this.speedV;
    }
    member1406() {
        return this.member1366;
    }
    member1407() {
        return this.member1367;
    }
    member1408() {
        return this.member1384;
    }
    member1409() {
        return this.member1385;
    }
    isHDR() {
        return this.hdr;
    }
    member1411() {
        return this.member1370;
    }
    member1412() {
        return this.member1371;
    }
    member1413() {
        return this.member1372;
    }
    member1014() {
        return this.member1373;
    }
    member1015() {
        return this.member1374;
    }
    member1013() {
        return this.member1375;
    }
    member1414() {
        return this.member1376;
    }
    getFacetMode() {
        return this.facetMode;
    }
    getBlendMode() {
        return this.blendMode;
    }
    getAlphaMode() {
        return this.alphaMode;
    }
    member1418() {
        return this.member1381;
    }
    getRepeatS() {
        return this.repeatS;
    }
    getRepeatT() {
        return this.repeatT;
    }
    member1421() {
        return this.isLegacyMaterial;
    }
    member1422() {
        return this.effect;
    }
    member1423() {
        return this.effectArg1;
    }
    member1424() {
        return this.effectArg2;
    }
    member1425() {
        return this.member1390;
    }
    member1426() {
        return this.mipmapping;
    }
    isLowDetail() {
        return this.lowdetail;
    }
    isHighDetail() {
        return this.highdetail;
    }
    getLightness() {
        return this.legacyBrightness;
    }
    getSaturation() {
        return this.legacyWhiteness;
    }
    getCombineMode() {
        return this.combineMode;
    }
    getAverageColour() {
        return this.colour$0;
    }
}
const decode = function (packet) {
    const sizeCode = packet.g1();
    if (sizeCode === SIZE_CODE_64) {
        this.size = 64;
    } else if (sizeCode === SIZE_CODE_128) {
        this.size = 128;
    } else if (sizeCode === SIZE_CODE_256) {
        this.size = 256;
    } else if (sizeCode === SIZE_CODE_512) {
        this.size = 512;
    } else if (sizeCode === SIZE_CODE_1024) {
        this.size = 1024;
    } else {
        throw new Error('934 ' + sizeCode);
    }
    const typeFlags = packet.g4();
    if ((typeFlags & ae) !== 0) {
        this.member1361 = true;
    }
    if ((typeFlags & aa) !== 0) {
        this.member1362 = true;
    }
    if ((typeFlags & Q) !== 0) {
        this.member1363 = true;
    }
    if ((typeFlags & s) !== 0) {
        this.member1364 = true;
    }
    if ((typeFlags & TYPE_FLAG_CUBEMAP) !== 0) {
        this.isCubemap = true;
    }
    const textureWrapMode = packet.g1();
    this.repeatS = textureWrapMode & 7;
    this.repeatT = (textureWrapMode >> 3) & 7;
    const au = packet.g4();
    this.member1366 = (au & J) !== 0;
    this.member1367 = (au & F) !== 0;
    this.member1384 = (au & aq) !== 0;
    this.member1385 = (au & ai) !== 0;
    if ((au & B) !== 0) {
        this.member1370 = packet.gFloat();
        this.member1371 = packet.gFloat();
    }
    if ((au & Y) !== 0) {
        this.member1372 = packet.g4();
    }
    if ((au & k) !== 0) {
        this.member1373 = packet.g4();
    }
    if ((au & x) !== 0) {
        this.member1374 = packet.g4();
    }
    if ((au & N) !== 0) {
        this.member1375 = packet.g4();
    }
    if ((au & o) !== 0) {
        this.member1376 = packet.g4();
    }
    this.hdr = packet.g1() === 1;
    this.facetMode = packet.g1();
    this.blendMode = packet.g1();
    this.alphaMode = packet.g1();
    if (this.alphaMode === ALPHA_TESTED) {
        this.member1381 = packet.g1();
    }
    const at = packet.g1();
    if ((at & FLAG_SPEED_U) !== 0) {
        this.speedU = packet.g1s();
    }
    if ((at & FLAG_SPEED_V) !== 0) {
        this.speedV = packet.g1s();
    }
    if (packet.g1() === 1) {
        this.isLegacyMaterial = true;
        this.effect = packet.g1s();
        this.effectArg1 = packet.g1s();
        this.effectArg2 = packet.g4s();
        this.combineMode = packet.g1();
        this.member1390 = packet.g1() === 1;
        this.mipmapping = packet.g1();
        this.lowdetail = packet.g1() === 1;
        this.highdetail = packet.g1() === 1;
        this.legacyBrightness = packet.g1();
        this.legacyWhiteness = packet.g1();
        this.colour$0 = packet.g2();
    }
};
