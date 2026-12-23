// 858 bootstrap.lk (module 543)
import type { Packet } from '../../../../bytepacking/Packet';

const DEFAULT_MAX_HITMARKS = 4;

function readPaletteId(packet: Packet): number {
    const id = packet.g2();
    return id === 0xffff ? -1 : id;
}

function readPlayerPalette(packet: Packet): { source: number[][]; dest: number[][][] } {
    const source = new Array<number[]>(10);
    const dest = new Array<number[][]>(10);
    for (let slot = 0; slot < source.length; slot++) {
        source[slot] = new Array<number>(4);
        dest[slot] = new Array<number[]>(4);
        for (let channel = 0; channel < source[slot].length; channel++) {
            source[slot][channel] = readPaletteId(packet);
            const options = new Array<number>(packet.g2());
            for (let i = 0; i < options.length; i++) {
                options[i] = readPaletteId(packet);
            }
            dest[slot][channel] = options;
        }
    }
    return { source, dest };
}

export class GraphicsDefaults {
    maxHitmarks = DEFAULT_MAX_HITMARKS;
    hitmarkOffsetX = new Array<number>(DEFAULT_MAX_HITMARKS);
    hitmarkOffsetY = new Array<number>(DEFAULT_MAX_HITMARKS);
    maxHeadbarsQueued = 4;
    maxHeadbarsSimultaneous = 4;
    headbarSpacing = 7;

    profilingModelId = -1;
    loginInterface = -1;
    lobbyInterface = -1;
    loadingScreenWidth = -1;
    loadingScreenHeight = -1;
    hideFaceHere = true;
    useClientCamera = false;
    minimapSpriteScale = 100;
    spotShadowTexture = -1;
    spotShadowTextureAlpha = 0;

    playerRecolSource: number[][] | undefined;
    playerRecolDest: number[][][] | undefined;
    playerRematSource: number[][] | undefined;
    playerRematDest: number[][][] | undefined;

    npcOverheadChat = true;
    playerOverheadChat = true;
    npcChatTimeout = 2;
    playerChatTimeout = 3;
    chatEffectsEnabled = false;

    invHundredColour = 0xffff00;
    invThousandColour = 0xffffff;
    invMillionColour = 0x00ff80;

    p11FullGroup = -1;
    p12FullGroup = -1;
    b12FullGroup = -1;
    hintHeadIconsGroup = -1;
    hintMapMarkersGroup = -1;
    mapFlagGroup = -1;
    mapFlagOffsetX: number | undefined;
    mapFlagOffsetY: number | undefined;
    crossGroup = -1;
    mapDotsGroup = -1;
    modIconsGroup = -1;
    floorShadowsGroup = -1;
    compassGroup = -1;
    otherLevelGroup = -1;
    hintMapEdgeGroup = -1;

    constructor(packet: Packet) {
        this.decode(packet);
    }

    private decode(packet: Packet): void {
        let hasHitmarkOffsets = false;
        for (let opcode = packet.g1(); opcode !== 0; opcode = packet.g1()) {
            if (opcode === 1) {
                for (let slot = 0; slot < this.maxHitmarks; slot++) {
                    this.hitmarkOffsetX[slot] = packet.g2s();
                    this.hitmarkOffsetY[slot] = packet.g2s();
                }
                hasHitmarkOffsets = true;
            } else if (opcode === 2) {
                this.profilingModelId = packet.gSmart2or4null();
            } else if (opcode === 3) {
                this.maxHitmarks = packet.g1();
                this.hitmarkOffsetX = new Array<number>(this.maxHitmarks);
                this.hitmarkOffsetY = new Array<number>(this.maxHitmarks);
            } else if (opcode === 4) {
                this.hideFaceHere = false;
            } else if (opcode === 5) {
                this.loginInterface = packet.g3();
            } else if (opcode === 6) {
                this.lobbyInterface = packet.g3();
            } else if (opcode === 7) {
                const palette = readPlayerPalette(packet);
                this.playerRecolSource = palette.source;
                this.playerRecolDest = palette.dest;
            } else if (opcode === 8) {
                this.npcOverheadChat = false;
            } else if (opcode === 9) {
                this.npcChatTimeout = packet.g1();
            } else if (opcode === 10) {
                this.playerOverheadChat = false;
            } else if (opcode === 11) {
                this.playerChatTimeout = packet.g1();
            } else if (opcode === 12) {
                this.loadingScreenWidth = packet.g2();
                this.loadingScreenHeight = packet.g2();
            } else if (opcode === 13) {
                this.maxHeadbarsSimultaneous = packet.g1();
            } else if (opcode === 14) {
                this.maxHeadbarsQueued = packet.g1();
            } else if (opcode === 15) {
                this.headbarSpacing = packet.g1();
            } else if (opcode === 16) {
                this.useClientCamera = true;
            } else if (opcode === 17) {
                this.invHundredColour = packet.g4();
            } else if (opcode === 18) {
                this.invThousandColour = packet.g4();
            } else if (opcode === 19) {
                this.invMillionColour = packet.g4();
            } else if (opcode === 20) {
                this.spotShadowTexture = packet.g2();
                this.spotShadowTextureAlpha = packet.g1();
            } else if (opcode === 21) {
                this.minimapSpriteScale = packet.g1();
            } else if (opcode === 22) {
                this.decodeSpriteGroups(packet);
            } else if (opcode === 23) {
                const palette = readPlayerPalette(packet);
                this.playerRematSource = palette.source;
                this.playerRematDest = palette.dest;
            } else {
                throw new Error('1554 ' + opcode);
            }
        }
        if (!hasHitmarkOffsets) {
            for (let slot = 0; slot < this.maxHitmarks; slot++) {
                this.hitmarkOffsetX[slot] = 0;
                this.hitmarkOffsetY[slot] = slot * 20;
            }
        }
    }

    private decodeSpriteGroups(packet: Packet): void {
        this.p11FullGroup = packet.gSmart2or4null();
        this.p12FullGroup = packet.gSmart2or4null();
        this.b12FullGroup = packet.gSmart2or4null();
        this.hintHeadIconsGroup = packet.gSmart2or4null();
        this.hintMapMarkersGroup = packet.gSmart2or4null();
        this.mapFlagGroup = packet.gSmart2or4null();
        this.mapFlagOffsetX = packet.g1s();
        this.mapFlagOffsetY = packet.g1s();
        this.crossGroup = packet.gSmart2or4null();
        this.mapDotsGroup = packet.gSmart2or4null();
        this.modIconsGroup = packet.gSmart2or4null();
        this.floorShadowsGroup = packet.gSmart2or4null();
        this.compassGroup = packet.gSmart2or4null();
        this.otherLevelGroup = packet.gSmart2or4null();
        this.hintMapEdgeGroup = packet.gSmart2or4null();
    }

    getHitmarkOffsetX(slot: number): number {
        if (slot === undefined || slot < 0 || slot >= this.maxHitmarks) {
            return 0;
        }
        return this.hitmarkOffsetX[slot];
    }

    getHitmarkOffsetY(slot: number): number {
        if (slot === undefined || slot < 0 || slot >= this.maxHitmarks) {
            return 0;
        }
        return this.hitmarkOffsetY[slot];
    }
}
