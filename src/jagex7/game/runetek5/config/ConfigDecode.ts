import type { Packet } from '../../../bytepacking/Packet';

export type ConfigParams = Record<number, number | string>;

/** Opcodes 44 and 45 map sparse recolour/retexture slots to packed array indices. */
export function readIndices(mask: number): number[] {
    const indices: number[] = [];
    let next = 0;
    for (; mask > 0; mask >>>= 1) {
        indices.push(mask & 1 ? next++ : -1);
    }
    return indices;
}

/** Opcode 249 can appear more than once. Later entries replace earlier values by ID. */
export function readParams(packet: Packet, params: ConfigParams | null): ConfigParams {
    const count = packet.g1();
    params ??= {};
    for (let i = 0; i < count; i++) {
        const isString = packet.g1() === 1;
        const id = packet.g3();
        params[id] = isString ? packet.gjstr() : packet.g4s();
    }
    return params;
}

export function getConfigParam(params: ConfigParams | null, id: number, fallback: string): string;
export function getConfigParam(params: ConfigParams | null, id: number, fallback: number): number;
export function getConfigParam(params: ConfigParams | null, id: number, fallback: string | number): string | number;
export function getConfigParam(params: ConfigParams | null, id: number, fallback: string | number): string | number {
    return params?.[id] ?? fallback;
}
