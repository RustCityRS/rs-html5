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
    vertices: Int32Array | number[];
    triangleIndices?: number[];
    fillColour?: number;
    edgeColours?: Uint32Array;
    edgeColourIndices?: Int32Array;
    minTileX: number;
    maxTileX: number;
    minTileZ: number;
    maxTileZ: number;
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
    hoverTextColour: number = -1;
    textSize: number = 0;
    labelFillColour: number = 0;
    labelOutlineColour: number = 0;
    showOnWorldMap: boolean = true;
    showOnMinimap: boolean = false;
    member9195: boolean = true;
    worldmapOp: string[] | undefined;
    flashGraphic: number = -1;
    visibleValueMin1: number = -1;
    visibleValueMax1: number = -1;
    visibleVarbit1: number = -1;
    visibleVarp1: number = -1;
    visibleVarbit2: number = -1;
    visibleVarp2: number = -1;
    multiMels: number[] | undefined;
    polygon: MapPolygon | undefined;
    offsetX: number = 0;
    offsetZ: number = 0;
    randomPosition: boolean = true;
    category: number = -1;
    params: ConfigParams | null = null;
    worldMapGraphic: number = -1;
    minimapScale: number = -1;
    horizontalAlignment: number;
    verticalAlignment: number;
    text: string;
    textColour: number;
    opBase: string;
    visibleValueMin2: number;
    visibleValueMax2: number;

    constructor(id: number, list: MapElementTypeList) {
        this.myID = id;
        this.myList = list;
        this.horizontalAlignment = MapElementHorizontalAlignment.member6016;
        this.verticalAlignment = MapElementVerticalAlignment.member8976;
    }

    getID() {
        return this.myID;
    }

    getRandomPosition() {
        return this.randomPosition;
    }

    getText() {
        return this.text;
    }

    getTextColour() {
        return this.textColour;
    }

    getHoverTextColour() {
        return this.hoverTextColour;
    }

    getTextSize() {
        return this.textSize;
    }

    getOffsetX() {
        return this.offsetX;
    }

    getOffsetZ() {
        return this.offsetZ;
    }

    getLabelFillColour() {
        return this.labelFillColour;
    }

    getLabelOutlineColour() {
        return this.labelOutlineColour;
    }

    getMinimap() {
        return this.showOnMinimap;
    }

    getWorldMap() {
        return this.showOnWorldMap;
    }

    getCategory() {
        return this.category;
    }

    getPolygon() {
        return this.polygon;
    }

    getParams() {
        return this.params;
    }

    getWorldmapOp() {
        return this.worldmapOp;
    }

    getOpBase() {
        return this.opBase;
    }

    getWorldMapGraphic() {
        return this.worldMapGraphic;
    }

    getMinimapScale() {
        return this.minimapScale;
    }

    getHorizontalAlignment() {
        return this.horizontalAlignment;
    }

    getVerticalAlignment() {
        return this.verticalAlignment;
    }

    hasMultiMel() {
        return this.multiMels !== undefined;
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
            this.textColour = (packet.g3() << 8) | 255;
        } else if (o === 5) {
            this.hoverTextColour = (packet.g3() << 8) | 255;
        } else if (o === 6) {
            this.textSize = packet.g1();
        } else if (o === 7) {
            const q = packet.g1();
            if ((q & 1) === 0) {
                this.showOnWorldMap = false;
            }
            if ((q & 2) === 2) {
                this.showOnMinimap = true;
            }
        } else if (o === 8) {
            this.member9195 = packet.g1() === 1;
        } else if (o === 9) {
            this.visibleVarbit1 = packet.g2();
            if (this.visibleVarbit1 === 65535) {
                this.visibleVarbit1 = -1;
            }
            this.visibleVarp1 = packet.g2();
            if (this.visibleVarp1 === 65535) {
                this.visibleVarp1 = -1;
            }
            this.visibleValueMin1 = packet.g4();
            this.visibleValueMax1 = packet.g4();
        } else if (o >= 10 && o <= 14) {
            if (this.worldmapOp === undefined) {
                this.worldmapOp = new Array(5);
            }
            this.worldmapOp[o - 10] = packet.gjstr();
        } else if (o === 15) {
            this.initPolygon();
            const s = packet.g1();
            this.polygon.vertices = new Int32Array(s * 2);
            for (let k = 0; k < s * 2; k++) {
                this.polygon.vertices[k] = packet.g2s() * MapConstants.FINE_PER_TILE;
            }
            j = packet.g4();
            this.polygon.fillColour = ((j & 16777215) << 8) | ((j >> 24) & 255);
            const n = packet.g1();
            this.polygon.edgeColours = new Uint32Array(n);
            for (let k = 0; k < n; k++) {
                j = packet.g4();
                this.polygon.edgeColours[k] = ((j & 16777215) << 8) | ((j >> 24) & 255);
            }
            this.polygon.edgeColourIndices = new Int32Array(s);
            for (let k = 0; k < s; k++) {
                this.polygon.edgeColourIndices[k] = packet.g1s();
            }
            if (
                this.polygon.vertices[0] === this.polygon.vertices[this.polygon.vertices.length - 2] &&
                this.polygon.vertices[1] === this.polygon.vertices[this.polygon.vertices.length - 1]
            ) {
                const r = new Int32Array(this.polygon.vertices.length - 2);
                for (let k = 0; k < this.polygon.vertices.length - 2; k++) {
                    r[k] = this.polygon.vertices[k];
                }
                this.polygon.vertices = r;
            }
            this.polygon.triangleIndices = Triangulate.triangulate(this.polygon.vertices);
        } else if (o === 16) {
            this.randomPosition = false;
        } else if (o === 17) {
            this.opBase = packet.gjstr();
        } else if (o === 18) {
            this.flashGraphic = packet.gSmart2or4null();
        } else if (o === 19) {
            this.category = packet.g2();
        } else if (o === 20) {
            this.visibleVarbit2 = packet.g2();
            if (this.visibleVarbit2 === 65535) {
                this.visibleVarbit2 = -1;
            }
            this.visibleVarp2 = packet.g2();
            if (this.visibleVarp2 === 65535) {
                this.visibleVarp2 = -1;
            }
            this.visibleValueMin2 = packet.g4();
            this.visibleValueMax2 = packet.g4();
        } else if (o === 21) {
            j = packet.g4();
            this.labelOutlineColour = ((j & 16777215) << 8) | ((j >> 24) & 255);
        } else if (o === 22) {
            j = packet.g4();
            this.labelFillColour = ((j & 16777215) << 8) | ((j >> 24) & 255);
        } else if (o === 23) {
            this.initPolygon();
            this.polygon.member9232 = packet.g1();
            this.polygon.member9233 = packet.g1();
            this.polygon.member9234 = packet.g1();
        } else if (o === 24) {
            this.offsetX = packet.g2s() * MapConstants.FINE_PER_TILE;
            this.offsetZ = packet.g2s() * MapConstants.FINE_PER_TILE;
        } else if (o === 25) {
            this.worldMapGraphic = packet.gSmart2or4null();
        } else if (o === 26 || o === 27) {
            this.visibleVarbit1 = packet.g2();
            if (this.visibleVarbit1 === 65535) {
                this.visibleVarbit1 = -1;
            }
            this.visibleVarp1 = packet.g2();
            if (this.visibleVarp1 === 65535) {
                this.visibleVarp1 = -1;
            }
            let m = -1;
            if (o === 27) {
                m = packet.g2();
                if (m === 65535) {
                    m = -1;
                }
            }
            const g = packet.g1();
            this.multiMels = new Array(g + 2);
            for (let d = 0; d <= g; d++) {
                this.multiMels[d] = packet.g2();
                if (this.multiMels[d] === 65535) {
                    this.multiMels[d] = -1;
                }
            }
            this.multiMels[g + 1] = m;
        } else if (o === 28) {
            this.minimapScale = packet.g1();
        } else if (o === 29) {
            this.horizontalAlignment = packet.g1();
        } else if (o === 30) {
            this.verticalAlignment = packet.g1();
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
        if (this.polygon !== undefined) {
            for (let d = 0; d < this.polygon.vertices.length; d += 2) {
                const c = this.polygon.vertices[d] / MapConstants.FINE_PER_TILE;
                const e = this.polygon.vertices[d + 1] / MapConstants.FINE_PER_TILE;
                if (c < this.polygon.minTileX) {
                    this.polygon.minTileX = c;
                } else if (c > this.polygon.maxTileX) {
                    this.polygon.maxTileX = c;
                }
                if (e < this.polygon.minTileZ) {
                    this.polygon.minTileZ = e;
                } else if (e > this.polygon.maxTileZ) {
                    this.polygon.maxTileZ = e;
                }
            }
        }
    }

    initPolygon() {
        if (this.polygon !== undefined) {
            return;
        }
        this.polygon = {
            vertices: new Array(0),
            minTileX: Number.MAX_VALUE,
            minTileZ: Number.MAX_VALUE,
            maxTileX: -Number.MAX_VALUE,
            maxTileZ: -Number.MAX_VALUE,
            member9236: undefined,
            member9232: -1,
            member9233: -1,
            member9234: -1,
            edgeColours: undefined,
            edgeColourIndices: undefined
        };
    }

    getTexture(renderer: typeof RT7Core, hover: boolean): Texture2D | null | undefined {
        const graphic = hover ? this.hoverGraphic : this.graphic;
        if (graphic === -1) {
            return undefined;
        }
        return this.myList.loadTexture(renderer, graphic, true);
    }

    getMultiMel(): MapElementType | null | undefined {
        if (this.multiMels === undefined || this.myList.varValueProvider === null) {
            return this;
        }
        let g = -1;
        if (this.visibleVarbit1 !== -1) {
            const varBitType = this.myList.configProvider.getVarBitType(this.visibleVarbit1);
            if (varBitType !== null) {
                g = this.myList.varValueProvider.getVarBitValue(varBitType);
            }
        } else if (this.visibleVarp1 !== -1) {
            const varType = this.myList.configProvider.getVarType(VarDomainType.PLAYER, this.visibleVarp1);
            if (varType !== null) {
                g = Number(this.myList.varValueProvider.getVarValue(varType));
            }
        }
        if (g < 0 || g >= this.multiMels.length - 1) {
            const d = this.multiMels[this.multiMels.length - 1];
            if (d !== -1) {
                return this.myList.list(d);
            } else {
                return undefined;
            }
        }
        if (this.multiMels[g] === -1) {
            return undefined;
        }
        return this.myList.list(this.multiMels[g]);
    }

    isVisible(): boolean | null {
        if (this.myList.varValueProvider === null) {
            return false;
        }
        let d = -1;
        if (this.visibleVarp1 !== -1) {
            const variable = this.myList.configProvider.getVarType(VarDomainType.PLAYER, this.visibleVarp1);
            if (variable === null) {
                return null;
            }
            d = Number(this.myList.varValueProvider.getVarValue(variable));
        } else if (this.visibleVarbit1 !== -1) {
            const varBit = this.myList.configProvider.getVarBitType(this.visibleVarbit1);
            if (varBit === null) {
                return null;
            }
            d = this.myList.varValueProvider.getVarBitValue(varBit);
        } else {
            return true;
        }
        if (this.multiMels === undefined) {
            if (d < this.visibleValueMin1 || d > this.visibleValueMax1) {
                return false;
            }
        } else {
            if (d < 0 || d >= this.multiMels.length - 1) {
                if (this.multiMels[this.multiMels.length - 1] !== -1) {
                    if (this.visibleValueMin1 !== -1 && this.visibleValueMax1 !== -1 && (d < this.visibleValueMin1 || d > this.visibleValueMax1)) {
                        return false;
                    }
                } else {
                    return false;
                }
            }
            if (this.multiMels[d] === -1) {
                return false;
            }
        }
        if (this.visibleVarp2 !== -1) {
            const variable = this.myList.configProvider.getVarType(VarDomainType.PLAYER, this.visibleVarp2);
            if (variable === null) {
                return null;
            }
            d = Number(this.myList.varValueProvider.getVarValue(variable));
        } else if (this.visibleVarbit2 !== -1) {
            const varBit = this.myList.configProvider.getVarBitType(this.visibleVarbit2);
            if (varBit === null) {
                return null;
            }
            d = this.myList.varValueProvider.getVarBitValue(varBit);
        } else {
            return true;
        }
        if (d < this.visibleValueMin2 || d > this.visibleValueMax2) {
            return false;
        }
        return true;
    }
}
