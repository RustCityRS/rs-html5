// 858 obf: bootstrap.bku
export const AssetJobStatus = {
    // 858 obf: bootstrap.bku.CREATED
    CREATED: { completed: false },
    // 858 obf: bootstrap.bku._dqd
    field_464: { completed: false },
    // 858 obf: bootstrap.bku._dqk
    RUNNING: { completed: false },
    // 858 obf: bootstrap.bku._nmd
    field_465: { completed: false },
    // 858 obf: bootstrap.bku.FINISHED
    FINISHED: {
        completed: true,
        successful: true
    },
    // 858 obf: bootstrap.bku._nmg
    TIMEOUT$0: {
        completed: true,
        successful: false
    },
    // 858 obf: bootstrap.bku._nmi
    field_466: { completed: false }
} as const;
