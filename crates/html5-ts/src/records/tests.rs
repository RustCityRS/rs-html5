use super::*;
use html5_js::{declarations, parse};
use oxc_allocator::Allocator;
use oxc_span::SourceType;

fn emit(source: &str) -> Option<String> {
    let arena = Allocator::default();
    let src = format!("var a={source};");
    let js = parse(&arena, &src, SourceType::script()).unwrap();
    let result = typed_records(declarations(&js)["a"], "Example")?;
    parse(&arena, &result, SourceType::ts()).unwrap();
    assert!(!result.contains(": any") && !result.contains("@ts-") && !result.contains("unknown"));
    Some(result)
}

const INDEXED: &str = "function(){
    var t={A:{id:4,size:-1},B:{id:1,size:3+Speed.count*4}};
    var a=new Array(2);var n=new Array(3);
    for(var k in t){var r=t[k];a[r.id]=r;n[r.id]=k;}
    t.ids=a;t.names=n;return t;
}()";

#[test]
fn packet_records_preserve_sparse_indexes_and_publication_order() {
    let out = emit(INDEXED).unwrap();
    assert!(out.contains("import { Speed } from './Speed';"));
    assert!(out.contains("3 + Speed.count * 4"));
    assert!(out.contains("new Array<Entry | undefined>(2)"));
    assert!(out.contains("new Array<string | undefined>(3)"));
    assert!(out.contains("byId[entry.id] = entry;"));
    assert!(out.contains("namesById[entry.id] = key;"));
    assert!(out.find("for (const key") < out.find(".ids ="));
    assert!(out.find(".ids =") < out.find(".names ="));
    for changed in [
        INDEXED.replace("a[r.id]=r", "a[r.id]=k"),
        INDEXED.replace("n[r.id]=k", "n[r.id]+=k"),
        INDEXED.replace("var r=t[k]", "var r=t[k];trace()"),
        INDEXED.replace("t.names=n", "t.A=n"),
        INDEXED.replace("new Array(2)", "new Array(sideEffect())"),
    ] {
        assert!(emit(&changed).is_none(), "{changed}");
    }
}

#[test]
fn text_aliases_empty_slots_and_overwrites_are_not_collapsed() {
    let out = emit(
        "function(){var a=[];a[Lang.en.id]='A';a[Lang.en.id]='B';var b=[];return {x:a,y:b,z:a}}()",
    )
    .unwrap();
    assert_eq!(out.matches("a[Lang.en.id]").count(), 2);
    assert!(out.find("'A'") < out.find("'B'"));
    assert!(out.contains("const b: string[] = [];"));
    assert!(out.contains("x: a") && out.contains("z: a"));
    assert!(emit("function(){var a=[];a[Lang.en.id]=read();return {x:a}}()").is_none());
}

#[test]
fn id_lookup_and_membership_keep_the_original_results() {
    let out=emit("function(z){var a={foo:{id:1}};a.byId=function(b){for(var c in a){var d=a[c];if(d.id===b){return d;}}return undefined;};a.has=function(b){return b==a.foo};return a;}()").unwrap();
    assert!(out.contains("return undefined;"));
    assert!(out.contains("return b == a.foo;"));
    assert!(out.contains("function (_unused?: undefined)"));
    let src = "function(){var a={one:{id:1}};var b=function(x){for(var k in a){var e=a[k];if(e.id===x){return e;}}return null;};a.get=b;return a;}()";
    let out = emit(src).unwrap();
    assert!(out.contains("return null;"));
    assert!(out.contains("a.get = b;"));
    assert!(emit(&src.replace("return e", "return k")).is_none());
}

#[test]
fn ordered_assignments_and_helper_functions() {
    let out = emit("function(){const t={}; t.bits=4; t.max=1<<t.bits;return t;}()").unwrap();
    assert!(out.contains("t.max = 1 << t.bits;"));
    let out = emit("{bits:4,increment:function(n){return n+1}}").unwrap();
    assert!(out.contains("function (n: number): number"));
    for bad in [
        "function(){const t={};t.max=1<<t.bits;t.bits=4;return t;}()",
        "function(){const t={};t.a=1;t.a=2;return t;}()",
        "function(){const t={};t.a=true;t.b=t.a+1;return t;}()",
        "{__proto__:null}",
        "{get foo(){return 1}}",
        "{f:function(n){return window.n}}",
        "{x:1,x:2}",
        "{[key]:true}",
        "{...Other}",
    ] {
        assert!(emit(bad).is_none(), "{bad}");
    }
}

#[test]
fn shader_handlers_remain_ordinary_functions_and_check_effects_in_place() {
    let shader = "function(){const a={};
        a.name=function(){{return ''}};
        a.source=function(b){var c='';if(!b.test(Effect.fog)){c+='a';}else{c+='b';}return c;};
        a.constants=function(b){var c=new Array(0);c.push(Element.id);return c;};
        return a;}()";
    let out = emit(shader).unwrap();
    assert!(out.contains("test(effect: number): boolean"));
    assert!(out.contains("source(effects: Effects): string"));
    assert!(out.contains("constants<T>(effects: T): ShaderConstant[]"));
    assert!(out.contains("if (!b.test(Effect.fog))"));
    assert!(out.contains("c.push(Element.id)"));
    assert!(emit(&shader.replace("c+='a'", "c+=run()")).is_none());
    let constant =
        emit(&shader.replace("if(!b.test(Effect.fog)){c+='a';}else{c+='b';}", "")).unwrap();
    assert!(constant.contains("source<T>(effects: T): string"));
    assert!(!constant.contains("interface Effects"));
    assert!(constant.contains("a.source = function (b)"));
}

#[test]
fn uniform_copy_receiver_and_scalar_scratch_are_preserved() {
    let src = "{item:{id:10,temp:new Float32Array(1),alloc:function(){return new Float32Array(1);},set:function(d,s){d[0]=s;},eq:function(d,s){this.temp[0]=s;if(d[0]!==this.temp[0]){d[0]=this.temp[0];return false;}else{return true;}}}}";
    let out = emit(src).unwrap();
    assert!(out.contains("this: { temp: Float32Array }"));
    assert!(out.contains("this.temp[0] = s;"));
    assert!(emit(&src.replace("d[0]=s", "d[0]+=s")).is_none());
    let out = emit("{x:{id:5,name:'shade',type:GLType.FLOAT}}").unwrap();
    assert!(out.contains("FLOAT?:") && out.contains(").FLOAT"));
}

#[test]
fn closure_records_across_captures() {
    for root in crate::archives() {
        let rev = root.file_name().unwrap().to_string_lossy();
        let mapping = html5_mapping::Mapping::parse(
            &std::fs::read_to_string(root.join("mapping.tsv")).unwrap(),
        )
        .unwrap();
        let original = std::fs::read_to_string(root.join("obf/bootstrap.js")).unwrap();
        let arena = Allocator::default();
        let mut js = parse(&arena, &original, SourceType::script()).unwrap();
        crate::properties::rename(&arena, &mut js, &mapping.properties["bootstrap"]).unwrap();
        html5_js::simplify::simplify(&arena, &mut js);
        let mut found = String::new();
        for (_, init) in html5_js::ordered(&js) {
            if let Some(ts) = closures::record(init, "Example") {
                parse(&arena, &ts, SourceType::ts()).unwrap();
                assert!(!ts.contains("unknown") && !ts.contains(": any"));
                found.push_str(&ts);
            }
        }
        for key in [
            "getFlags(): number;",
            "getParam(): number;",
            "replace(options: ExampleOptions<THeadbarType>)",
            "index: number, value: number",
            "value: boolean",
        ] {
            assert_eq!(found.matches(key).count(), 1, "revision {rev}, {key}");
        }
    }
}

#[test]
fn closure_records_reject_changed_getters_reset_order_or_validation() {
    let valid = "function(a){
        var b={};
        var c;b.kind=function(){return c;};
        var d;b.start=function(){return d;};
        var e;b.current=function(){return e;};
        var f;b.target=function(){return f;};
        var g;b.time=function(){return g;};
        b.replace=function(h){
            if(h.type!==undefined && h.tick!==undefined && h.from!==undefined && h.to!==undefined && h.duration!==undefined){
                c=h.type; d=h.tick; e=h.from; f=h.to; g=h.duration;
            } else {throw new Error('invalid');}
        };
        var i=b.replace; i(a); a=undefined; return b;
    }";
    let ts = emit(valid).unwrap();
    assert!(ts.contains("kind(): THeadbarType;"));
    assert!(ts.contains("current(): number;"));
    assert!(ts.contains("const i = b.replace;\n    i(a);"));
    assert!(ts.contains("throw new Error('invalid')"));
    for changed in [
        valid.replace("return d;", "return g;"),
        valid.replace("return f;", "return a;"),
        valid.replace("i(a);", "i(a); callback(b);"),
        valid.replace("c=h.type;", "c=h.type();"),
        valid.replace("g=h.duration;", "g=h.from;"),
        valid.replace("h.tick!==undefined", "h.tick===undefined"),
        valid.replace("var i=b.replace", "var i=b.kind"),
        valid.replace("a=undefined;", "a=read();"),
        valid.replace("h.duration", "h.scale"),
    ] {
        assert!(emit(&changed).is_none(), "{changed}");
    }
}
