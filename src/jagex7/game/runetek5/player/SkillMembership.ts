// 858 bootstrap.bqv (module 243)
export interface SkillMembership {
    readonly id: number;
}

export const SkillMembership = {
    member2970: { id: 0 },
    member2971: { id: 1 },
    getByID(id: number): SkillMembership | null {
        for (const entry of Object.values(SkillMembership)) {
            if (typeof entry === 'object' && entry.id === id) {
                return entry;
            }
        }
        return null;
    }
} as const;
