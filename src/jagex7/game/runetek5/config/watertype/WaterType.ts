// 858 bootstrap.cx (module 744)
import type { Packet } from '../../../../bytepacking/Packet';

export class WaterType {
    readonly id: number;

    diffuseMaterialId: number = -1;
    normalMaterialId: number = -1;
    materialScale: number = 1;
    secondaryDiffuseMaterialId: number = -1;
    secondaryNormalMaterialId: number = -1;
    secondaryMaterialScale: number = 1;

    blendDuration: number = 0;
    blendMaskMaterialId: number = -1;
    blendMaskScale: number = 1;
    blendMaskSpeed: number = 0;

    foamMaterialId: number = -1;
    foamMaterialScale: number = 1;
    foamDepth: number = 32;
    foamRgba: number = 0xffffff03;

    reflectionStrength: number = 0.7;
    // Revision 858 decodes this value but uses normalStrength for both layers.
    secondaryNormalStrength: number = 0.9;
    normalStrength: number = 0.9;
    fresnelBias: number = 0.17;
    specularShininess: number = 0.5;
    sunColour: [number, number, number] = [0, 0, 0];
    specularFactor: number = 800;

    waterColour: number = 0xffffff;
    colourEndDistance: number = 0;
    colourStartDistance: number = 0;
    baseRgba: number = 0x5168ccdd;
    opacityDepth: number = 128;
    edgeFadeDistance: number = 0;

    waveAmplitude: number = 0;
    wavelength: number = 1;
    waveDepth: number = 256;
    heightOffset: number = 0;

    constructor(id: number) {
        this.id = id;
    }

    decode(packet: Packet): void {
        while (true) {
            const opcode = packet.g1();
            if (opcode === undefined) {
                throw new Error('1707 ');
            }

            if (opcode === 0) {
                return;
            }

            if (opcode === 1) {
                this.diffuseMaterialId = packet.g2();
            } else if (opcode === 2) {
                this.materialScale = packet.g2() / 256;
            } else if (opcode === 3) {
                this.secondaryDiffuseMaterialId = packet.g2();
            } else if (opcode === 4) {
                this.secondaryMaterialScale = packet.g2() / 256;
            } else if (opcode === 5) {
                this.reflectionStrength = packet.g2() / 256;
            } else if (opcode === 6) {
                this.waterColour = packet.g3();
            } else if (opcode === 7) {
                this.colourEndDistance = packet.g2();
                this.colourStartDistance = packet.g2();
            } else if (opcode === 8) {
                this.waveAmplitude = packet.g2();
            } else if (opcode === 9) {
                this.foamMaterialId = packet.g2();
            } else if (opcode === 10) {
                this.foamMaterialScale = packet.g2() / 256;
            } else if (opcode === 11) {
                this.edgeFadeDistance = packet.g2();
            } else if (opcode === 12) {
                this.baseRgba = packet.g4();
            } else if (opcode === 13) {
                this.opacityDepth = packet.g2();
            } else if (opcode === 14) {
                this.foamDepth = packet.g2();
            } else if (opcode === 15) {
                this.foamRgba = packet.g4();
            } else if (opcode === 16) {
                this.wavelength = packet.g2();
            } else if (opcode === 17) {
                this.waveDepth = packet.g2();
            } else if (opcode === 18) {
                this.secondaryNormalStrength = packet.g1() / 32;
            } else if (opcode === 19) {
                this.normalStrength = packet.g1() / 32;
            } else if (opcode === 20) {
                this.fresnelBias = packet.g2() / 256;
            } else if (opcode === 21) {
                this.blendDuration = packet.g2();
            } else if (opcode === 22) {
                this.blendMaskMaterialId = packet.g2();
            } else if (opcode === 23) {
                this.blendMaskScale = packet.g1();
            } else if (opcode === 24) {
                this.blendMaskSpeed = packet.g1() / 100;
            } else if (opcode === 25) {
                this.specularShininess = packet.g2() / 256;
            } else if (opcode === 26) {
                this.sunColour = [packet.g2() / 256, packet.g2() / 256, packet.g2() / 256];
            } else if (opcode === 27) {
                this.specularFactor = packet.g2();
            } else if (opcode === 28) {
                this.heightOffset = packet.g2s();
            } else if (opcode === 29) {
                this.normalMaterialId = packet.g2();
            } else if (opcode === 30) {
                this.secondaryNormalMaterialId = packet.g2();
            }
        }
    }
}
