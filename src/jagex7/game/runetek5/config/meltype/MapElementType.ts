// 858 bootstrap.btp (module 610)
import type { RT7Core } from '../../../../graphics/runetek7/RT7Core';
import type { ConfigParams } from '../ConfigDecode';
import type { MapElementTypeList } from './MapElementTypeList';
import type { Packet } from '../../../../bytepacking/Packet';
import { MapElementHorizontalAlignment } from './MapElementHorizontalAlignment';
import { MapElementVerticalAlignment } from './MapElementVerticalAlignment';
import { MapConstants } from '../../../../constants/MapConstants';
import { Triangulate } from './Triangulate';
import type { Texture2D } from '../../../../hal/render/textures/Texture2D';
import { VarDomainType } from '../vartype/constants/VarDomainType';

interface MapPolygon {
    member9010: Int32Array | number[];
    member9011?: number[];
    member9012?: number;
    member9013?: Uint32Array;
    member9014?: Int32Array;
    member8991: number;
    member8990: number;
    member9235: number;
    member8992: number;
    member9232: number;
    member9233: number;
    member9234: number;
    member9236?: number;
}

export class MapElementType {
    readonly myID: number;
    readonly myList: MapElementTypeList;

    graphic: number = -1;
    hoverGraphic: number = -1;
    member9189: number = -1;
    member9190: number = 0;
    member9191: number = 0;
    member9192: number = 0;
    member9193: boolean = true;
    member9194: boolean = false;
    member9195: boolean = true;
    worldmapOp: string[] | undefined;
    member9198: number = -1;
    member9199: number = -1;
    member9200: number = -1;
    member9201: number = -1;
    member9202: number = -1;
    member9205: number = -1;
    member9206: number = -1;
    member9207: number[] | undefined;
    member9208: MapPolygon | undefined;
    member9209: number = 0;
    member9210: number = 0;
    member9211: boolean = true;
    category: number = -1;
    params: ConfigParams | null = null;
    member9213: number = -1;
    member9214: number = -1;
    member9215: number;
    member9216: number;
    text: string;
    member9188: number;
    member9197: string;
    member9203: number;
    member9204: number;

    constructor(id: number, list: MapElementTypeList) {
        this.myID = id;
        this.myList = list;
        this.member9215 = MapElementHorizontalAlignment.member6016;
        this.member9216 = MapElementVerticalAlignment.member8976;
    }

    getID() {
        return this.myID;
    }

    member9217() {
        return this.member9211;
    }

    member3608() {
        return this.text;
    }

    member9219() {
        return this.member9188;
    }

    member9220() {
        return this.member9189;
    }

    member9221() {
        return this.member9190;
    }

    member9222() {
        return this.member9209;
    }

    member9223() {
        return this.member9210;
    }

    member9224() {
        return this.member9191;
    }

    member9225() {
        return this.member9192;
    }

    getMinimap() {
        return this.member9194;
    }

    member9226() {
        return this.member9193;
    }

    getCategory() {
        return this.category;
    }

    member8989() {
        return this.member9208;
    }

    getParams() {
        return this.params;
    }

    member9228() {
        return this.worldmapOp;
    }

    member9229() {
        return this.member9197;
    }

    member9230() {
        return this.member9213;
    }

    member9005() {
        return this.member9214;
    }

    member9006() {
        return this.member9215;
    }

    member9007() {
        return this.member9216;
    }

    member9002() {
        return this.member9207 !== undefined;
    }

    getParam(id: number, fallback: string): string;
    getParam(id: number, fallback: number): number;
    getParam(id: number, fallback: string | number): string | number;
    getParam(d: number, c: number | string): number | string {
        if (this.params === null || this.params[d] === undefined) {
            return c;
        } else {
            return this.params[d];
        }
    }

    decode(packet: Packet) {
        while (true) {
            const c = packet.g1();
            if (c === undefined) {
                throw new Error('1614 ');
            }
            if (c === 0) {
                break;
            }
            this.decodeNext(packet, c);
        }
    }

    decodeNext(packet: Packet, o: number) {
        let j: number;

        if (o === 1) {
            this.graphic = packet.gSmart2or4null();
        } else if (o === 2) {
            this.hoverGraphic = packet.gSmart2or4null();
        } else if (o === 3) {
            this.text = packet.gjstr();
        } else if (o === 4) {
            this.member9188 = (packet.g3() << 8) | 255;
        } else if (o === 5) {
            this.member9189 = (packet.g3() << 8) | 255;
        } else if (o === 6) {
            this.member9190 = packet.g1();
        } else if (o === 7) {
            const q = packet.g1();
            if ((q & 1) === 0) {
                this.member9193 = false;
            }
            if ((q & 2) === 2) {
                this.member9194 = true;
            }
        } else if (o === 8) {
            this.member9195 = packet.g1() === 1;
        } else if (o === 9) {
            this.member9201 = packet.g2();
            if (this.member9201 === 65535) {
                this.member9201 = -1;
            }
            this.member9202 = packet.g2();
            if (this.member9202 === 65535) {
                this.member9202 = -1;
            }
            this.member9199 = packet.g4();
            this.member9200 = packet.g4();
        } else if (o >= 10 && o <= 14) {
            if (this.worldmapOp === undefined) {
                this.worldmapOp = new Array(5);
            }
            this.worldmapOp[o - 10] = packet.gjstr();
        } else if (o === 15) {
            this.member9231();
            const s = packet.g1();
            this.member9208.member9010 = new Int32Array(s * 2);
            for (let k = 0; k < s * 2; k++) {
                this.member9208.member9010[k] = packet.g2s() * MapConstants.FINE_PER_TILE;
            }
            j = packet.g4();
            this.member9208.member9012 = ((j & 16777215) << 8) | ((j >> 24) & 255);
            const n = packet.g1();
            this.member9208.member9013 = new Uint32Array(n);
            for (let k = 0; k < n; k++) {
                j = packet.g4();
                this.member9208.member9013[k] = ((j & 16777215) << 8) | ((j >> 24) & 255);
            }
            this.member9208.member9014 = new Int32Array(s);
            for (let k = 0; k < s; k++) {
                this.member9208.member9014[k] = packet.g1s();
            }
            if (
                this.member9208.member9010[0] === this.member9208.member9010[this.member9208.member9010.length - 2] &&
                this.member9208.member9010[1] === this.member9208.member9010[this.member9208.member9010.length - 1]
            ) {
                const r = new Int32Array(this.member9208.member9010.length - 2);
                for (let k = 0; k < this.member9208.member9010.length - 2; k++) {
                    r[k] = this.member9208.member9010[k];
                }
                this.member9208.member9010 = r;
            }
            this.member9208.member9011 = Triangulate.member9186(this.member9208.member9010);
        } else if (o === 16) {
            this.member9211 = false;
        } else if (o === 17) {
            this.member9197 = packet.gjstr();
        } else if (o === 18) {
            this.member9198 = packet.gSmart2or4null();
        } else if (o === 19) {
            this.category = packet.g2();
        } else if (o === 20) {
            this.member9205 = packet.g2();
            if (this.member9205 === 65535) {
                this.member9205 = -1;
            }
            this.member9206 = packet.g2();
            if (this.member9206 === 65535) {
                this.member9206 = -1;
            }
            this.member9203 = packet.g4();
            this.member9204 = packet.g4();
        } else if (o === 21) {
            j = packet.g4();
            this.member9192 = ((j & 16777215) << 8) | ((j >> 24) & 255);
        } else if (o === 22) {
            j = packet.g4();
            this.member9191 = ((j & 16777215) << 8) | ((j >> 24) & 255);
        } else if (o === 23) {
            this.member9231();
            this.member9208.member9232 = packet.g1();
            this.member9208.member9233 = packet.g1();
            this.member9208.member9234 = packet.g1();
        } else if (o === 24) {
            this.member9209 = packet.g2s() * MapConstants.FINE_PER_TILE;
            this.member9210 = packet.g2s() * MapConstants.FINE_PER_TILE;
        } else if (o === 25) {
            this.member9213 = packet.gSmart2or4null();
        } else if (o === 26 || o === 27) {
            this.member9201 = packet.g2();
            if (this.member9201 === 65535) {
                this.member9201 = -1;
            }
            this.member9202 = packet.g2();
            if (this.member9202 === 65535) {
                this.member9202 = -1;
            }
            let m = -1;
            if (o === 27) {
                m = packet.g2();
                if (m === 65535) {
                    m = -1;
                }
            }
            const g = packet.g1();
            this.member9207 = new Array(g + 2);
            for (let d = 0; d <= g; d++) {
                this.member9207[d] = packet.g2();
                if (this.member9207[d] === 65535) {
                    this.member9207[d] = -1;
                }
            }
            this.member9207[g + 1] = m;
        } else if (o === 28) {
            this.member9214 = packet.g1();
        } else if (o === 29) {
            this.member9215 = packet.g1();
        } else if (o === 30) {
            this.member9216 = packet.g1();
        } else if (o === 249) {
            const t = packet.g1();
            if (this.params === null) {
                this.params = {};
            }
            for (let i = 0; i < t; i++) {
                const e = packet.g1() === 1;
                const c = packet.g3();
                if (e) {
                    this.params[c] = packet.gjstr();
                } else {
                    this.params[c] = packet.g4s();
                }
            }
        }
    }

    postDecode() {
        if (this.member9208 !== undefined) {
            for (let d = 0; d < this.member9208.member9010.length; d += 2) {
                const c = this.member9208.member9010[d] / MapConstants.FINE_PER_TILE;
                const e = this.member9208.member9010[d + 1] / MapConstants.FINE_PER_TILE;
                if (c < this.member9208.member8991) {
                    this.member9208.member8991 = c;
                } else if (c > this.member9208.member8990) {
                    this.member9208.member8990 = c;
                }
                if (e < this.member9208.member9235) {
                    this.member9208.member9235 = e;
                } else if (e > this.member9208.member8992) {
                    this.member9208.member8992 = e;
                }
            }
        }
    }

    member9231() {
        if (this.member9208 !== undefined) {
            return;
        }
        this.member9208 = {
            member9010: new Array(0),
            member8991: Number.MAX_VALUE,
            member9235: Number.MAX_VALUE,
            member8990: -Number.MAX_VALUE,
            member8992: -Number.MAX_VALUE,
            member9236: undefined,
            member9232: -1,
            member9233: -1,
            member9234: -1,
            member9013: undefined,
            member9014: undefined
        };
    }

    getTexture(renderer: typeof RT7Core, hover: boolean): Texture2D | null | undefined {
        const graphic = hover ? this.hoverGraphic : this.graphic;
        if (graphic === -1) {
            return undefined;
        }
        return this.myList.loadTexture(renderer, graphic, true);
    }

    member9003(): MapElementType | null | undefined {
        if (this.member9207 === undefined || this.myList.varValueProvider === null) {
            return this;
        }
        let g = -1;
        if (this.member9201 !== -1) {
            const varBitType = this.myList.configProvider.getVarBitType(this.member9201);
            if (varBitType !== null) {
                g = this.myList.varValueProvider.getVarBitValue(varBitType);
            }
        } else if (this.member9202 !== -1) {
            const varType = this.myList.configProvider.getVarType(VarDomainType.PLAYER, this.member9202);
            if (varType !== null) {
                g = Number(this.myList.varValueProvider.getVarValue(varType));
            }
        }
        if (g < 0 || g >= this.member9207.length - 1) {
            const d = this.member9207[this.member9207.length - 1];
            if (d !== -1) {
                return this.myList.list(d);
            } else {
                return undefined;
            }
        }
        if (this.member9207[g] === -1) {
            return undefined;
        }
        return this.myList.list(this.member9207[g]);
    }

    member9004(): boolean | null {
        if (this.myList.varValueProvider === null) {
            return false;
        }
        let d = -1;
        if (this.member9202 !== -1) {
            const variable = this.myList.configProvider.getVarType(VarDomainType.PLAYER, this.member9202);
            if (variable === null) {
                return null;
            }
            d = Number(this.myList.varValueProvider.getVarValue(variable));
        } else if (this.member9201 !== -1) {
            const varBit = this.myList.configProvider.getVarBitType(this.member9201);
            if (varBit === null) {
                return null;
            }
            d = this.myList.varValueProvider.getVarBitValue(varBit);
        } else {
            return true;
        }
        if (this.member9207 === undefined) {
            if (d < this.member9199 || d > this.member9200) {
                return false;
            }
        } else {
            if (d < 0 || d >= this.member9207.length - 1) {
                if (this.member9207[this.member9207.length - 1] !== -1) {
                    if (this.member9199 !== -1 && this.member9200 !== -1 && (d < this.member9199 || d > this.member9200)) {
                        return false;
                    }
                } else {
                    return false;
                }
            }
            if (this.member9207[d] === -1) {
                return false;
            }
        }
        if (this.member9206 !== -1) {
            const variable = this.myList.configProvider.getVarType(VarDomainType.PLAYER, this.member9206);
            if (variable === null) {
                return null;
            }
            d = Number(this.myList.varValueProvider.getVarValue(variable));
        } else if (this.member9205 !== -1) {
            const varBit = this.myList.configProvider.getVarBitType(this.member9205);
            if (varBit === null) {
                return null;
            }
            d = this.myList.varValueProvider.getVarBitValue(varBit);
        } else {
            return true;
        }
        if (d < this.member9203 || d > this.member9204) {
            return false;
        }
        return true;
    }
}
