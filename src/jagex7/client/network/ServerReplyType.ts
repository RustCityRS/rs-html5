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
export const ServerReplyType = ServerReplyTypeEntries as typeof ServerReplyTypeEntries & { byId: any; namesById: any };
const b = new Array(15);
const d = new Array(15);
for (let e in ServerReplyType) {
    const a = ServerReplyType[e];
    b[a.member10054] = a;
    d[a.member10054] = e;
}
ServerReplyType.byId = b;
ServerReplyType.namesById = d;
