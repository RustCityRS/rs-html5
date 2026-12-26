// 854 obf: bootstrap.er.j
let method_4431: () => void;

// 854 obf: bootstrap.er.i
const field_4972 = 'debugMonitor.';
// 854 obf: bootstrap.er.v
const field_4973 = field_4972 + 'open';
// 854 obf: bootstrap.er.r
const field_4974 = field_4972 + 'top';
// 854 obf: bootstrap.er.x
const field_4975 = field_4972 + 'left';
// 854 obf: bootstrap.er.q
const field_4976 = field_4972 + 'width';
// 854 obf: bootstrap.er.s
const field_4977 = field_4972 + 'height';
// 854 obf: bootstrap.er.t
let field_4978: {
    // 854 obf: bootstrap.url
    url: unknown;
    // 854 obf: bootstrap._vyr
    field_1282: unknown;
};
// 854 obf: bootstrap.er.e
let field_4979: string;
let field_4980: string;
let field_4981: string;
let field_4982: string;
// 854 obf: bootstrap.er.u
let field_4983:
    | {
          // 854 obf: bootstrap.document
          document: unknown;
          // 854 obf: bootstrap.screenTop
          screenTop: string;
          // 854 obf: bootstrap.screenLeft
          screenLeft: string;
          // 854 obf: bootstrap.innerWidth
          innerWidth: string;
          // 854 obf: bootstrap.innerHeight
          innerHeight: string;

          // 854 obf: bootstrap.close
          close: () => void;
      }
    | undefined;
// 854 obf: bootstrap.er.y
const field_4984: ((arg0: unknown) => unknown)[] = [];

// 854 obf: bootstrap.er.m
const method_4432 = (): void => {
    for (let var1 = 0; var1 < field_4984.length; var1++) {
        field_4984[var1](DebugMonitor.document);
    }
};

// 854 obf: bootstrap.er.d
const method_4433 = (): void => {
    DebugMonitor.document = field_4983!.document;
    method_4432();
};

// 854 obf: bootstrap.er.o
const method_4434 = (): void => {
    method_4431();
    field_4983 = undefined;
    DebugMonitor.document = document;
    method_4432();
};

// 854 obf: bootstrap.er.g
const method_4435 = (arg0: {
    // 854 obf: bootstrap.data
    data: string;
}): void => {
    if (arg0.data === 'loaded') {
        method_4433();
    } else if (arg0.data === 'beforeUnload') {
        method_4434();
    }
};

// 854 obf: bootstrap.er.n
// 854 obf: bootstrap.er
export class DebugMonitor {
    private constructor() {}

    // 854 obf: bootstrap.er.document
    static document: unknown = document;

    // 854 obf: bootstrap.er._bp
    static method_1171(arg0: {
        // 854 obf: bootstrap.url
        url: string;
        // 854 obf: bootstrap._vyr
        field_1282: string;
    }): void {
        field_4978 = arg0;
    }

    // 854 obf: bootstrap.er.open
    static open(): void {
        if (field_4978 === undefined) {
            throw new Error('996 ');
        }
        (field_4983 as
            | {
                  // 854 obf: bootstrap.document
                  document: unknown;
                  // 854 obf: bootstrap.screenTop
                  screenTop: string;
                  // 854 obf: bootstrap.screenLeft
                  screenLeft: string;
                  // 854 obf: bootstrap.innerWidth
                  innerWidth: string;
                  // 854 obf: bootstrap.innerHeight
                  innerHeight: string;

                  // 854 obf: bootstrap.close
                  close: () => void;
              }
            | Window
            | null
            | undefined) = (
            window.open as ((arg0: string | URL | undefined, arg1: unknown, arg2: string) => Window | null) & typeof window.open
        )(field_4978.url as string | URL | undefined, field_4978.url, field_4978.field_1282 + method_4436());
    }

    // 854 obf: bootstrap.er.close
    static close(): void {
        if (field_4983 !== undefined) {
            field_4983.close();
        }
    }

    // 854 obf: bootstrap.er._bq
    static method_1172(): void {
        if (field_4983 === undefined) {
            DebugMonitor.open();
        } else {
            DebugMonitor.close();
        }
    }

    // 854 obf: bootstrap.er.isOpen
    static isOpen(): boolean {
        return field_4983 !== undefined;
    }

    // 854 obf: bootstrap.er._bs
    static method_1173(arg0: number): void {
        localStorage[arg0 + field_4973] = DebugMonitor.isOpen();
        if (DebugMonitor.isOpen()) {
            method_4431();
            localStorage[arg0 + field_4974] = field_4979;
            localStorage[arg0 + field_4975] = field_4980;
            localStorage[arg0 + field_4976] = field_4981;
            localStorage[arg0 + field_4977] = field_4982;
        }
    }

    // 854 obf: bootstrap.er._bt
    static method_1174(arg0: number): void {
        const var1 = localStorage[arg0 + field_4973] === 'true';
        (field_4979 as string | number | undefined) = method_4437(arg0 + field_4974);
        (field_4980 as string | number | undefined) = method_4437(arg0 + field_4975);
        (field_4981 as string | number | undefined) = method_4437(arg0 + field_4976);
        (field_4982 as string | number | undefined) = method_4437(arg0 + field_4977);
        if (var1) {
            DebugMonitor.open();
        }
    }

    // 854 obf: bootstrap.er._bu
    static method_1175(arg0: (arg0: unknown) => void): void {
        arg0(DebugMonitor.document);
        field_4984.push(arg0);
    }
}

if (window.addEventListener) {
    window.addEventListener('message', method_4435);
}

// 854 obf: bootstrap.er.j
method_4431 = (): void => {
    field_4979 = field_4983!.screenTop;
    field_4980 = field_4983!.screenLeft;
    field_4981 = field_4983!.innerWidth;
    field_4982 = field_4983!.innerHeight;
};

// 854 obf: bootstrap.er.b
const method_4436 = (): string => {
    let var1 = '';
    if (field_4979 !== undefined) {
        var1 += ',top=' + field_4979;
    }
    if (field_4980 !== undefined) {
        var1 += ',left=' + field_4980;
    }
    if (field_4981 !== undefined) {
        var1 += ',width=' + field_4981;
    }
    if (field_4982 !== undefined) {
        var1 += ',height=' + field_4982;
    }
    return var1;
};

// 854 obf: bootstrap.er.a
const method_4437 = (arg0: string) => {
    const var1: string | undefined = localStorage[arg0];
    if (var1 === undefined || var1 === 'undefined') {
        return undefined;
    }
    return parseInt(var1);
};
