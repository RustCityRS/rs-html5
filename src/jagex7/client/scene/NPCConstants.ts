// 858 bootstrap.buf (module 715)
const NPC_SLOT_BITS = 15;
const NPC_TYPE_BITS = 15;

export const NPCConstants = {
    member9995: NPC_SLOT_BITS,
    member9996: 1 << NPC_SLOT_BITS,
    member9997: 1 << 10,
    member9998: NPC_TYPE_BITS,
    member9999: 1 << NPC_TYPE_BITS,
    member10000: 6
} as const;
