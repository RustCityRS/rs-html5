// 858 bootstrap.bs (module 724)
const ServerReplyTypeEntries = {
    member10053: {
        member10054: 0
    },
    member10055: {
        member10054: 1
    },
    member10056: {
        member10054: 2
    },
    member10057: {
        member10054: 3
    },
    member10058: {
        member10054: 4
    },
    member10059: {
        member10054: 5
    },
    member10060: {
        member10054: 6
    },
    member10061: {
        member10054: 7
    },
    member10062: {
        member10054: 8
    },
    member10063: {
        member10054: 9
    },
    member10064: {
        member10054: 10
    }
};
interface ReplyType {
    member10054: number;
}
const byId = new Array<ReplyType | undefined>(15);
const namesById = new Array<string | undefined>(15);
for (const [name, reply] of Object.entries(ServerReplyTypeEntries)) {
    byId[reply.member10054] = reply;
    namesById[reply.member10054] = name;
}

export const ServerReplyType = { ...ServerReplyTypeEntries, byId, namesById } as const;
