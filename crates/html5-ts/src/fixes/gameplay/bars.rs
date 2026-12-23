use super::super::edit::edit;
use anyhow::{Result, ensure};

pub(super) fn repair(src: &mut String) -> Result<()> {
    *src = edit("HitmarksAndHeadbars", src, |js| {
        let [slots] =
            js.capture(r"var (\w+) = this\.\w+\.\w+\.getGraphicsDefaults\(\)\.\w+\(\);")?;
        let [guard] = js.capture(r"if \((\w+ === HitmarkConstants\.\w+)\) \{\s+return;\s+\}")?;
        js.replace(guard, &format!("{slots} === 0 || {guard}"))?;

        // The outer array uses undefined sentinels. Its entries are linked lists.
        let [length, queue, limit] =
            js.capture(r"((\w+)\.length > (this\.\w+\.\w+\.getGraphicsDefaults\(\)\.\w+\(\)))")?;
        let [size, remove, index] = js
            .capture(r"if \(this\.\w+\[\w+\]\.(\w+)\(\) === 0\) \{\s+this\.(\w+)\[(\w+)\];\s+\}")?;
        js.replace(length, &format!("{queue}.{size}() > {limit}"))?;
        js.replace(
            &format!("this.{remove}[{index}];"),
            &format!("this.{remove}({index});"),
        )?;
        let [expiry, start, duration, tail, now] =
            js.capture(r"((\w+\.\w+\(\)) \+ (\w+\.[\w$]+) \+ (\w+\.\w+\(\)\.[\w$]+\(\)) < (\w+))")?;
        js.replace(expiry, &format!("{start} + {duration}() + {tail} <= {now}"))?;

        // The original loop overwrites the incoming type with each resident
        // type and compares its display priority with itself.
        let [incoming, kind] = js.capture(r"(\w+)\.type = (\w+);")?;
        let [decl, resident, first] =
            js.capture(r"(var (\w+) = (this\.\w+\[\w+\]\.\w+\(\)\.\w+\(\));)")?;
        ensure!(kind == resident, "unexpected headbar type binding");
        let [order, show, other] = js.capture(r"(\w+\.(\w+)\(\) <= \w+\.(\w+)\(\))")?;
        ensure!(
            show == other && order == format!("{kind}.{show}() <= {kind}.{show}()"),
            "unexpected headbar order"
        );
        let [priority, worst] = js.capture(&format!(r"{kind}\.(\w+)\(\) > (\w+)"))?;
        js.replace(decl, &format!("const existing = {first};"))?;
        js.replace(
            &format!("{kind}.getID() === {incoming}.id"),
            &format!("existing.getID() === {incoming}.id"),
        )?;
        js.replace(order, &format!("existing.{show}() <= {kind}.{show}()"))?;
        js.replace(
            &format!("{kind}.{priority}() > {worst}"),
            &format!("existing.{priority}() > {worst}"),
        )?;
        js.replace(
            &format!("{worst} = {kind}.{priority}();"),
            &format!("{worst} = existing.{priority}();"),
        )?;
        let [fallback] = js.capture(r"(if \(\w+ < 0\) \{\s+\w+ = \w+ - 1;\s+\})")?;
        js.replace(fallback, "")?;
        let [update, call] = js.capture(r"(var \w+ = (this\.\w+\(\w+, this\.\w+\[\w+\]\);))")?;
        js.replace(update, call)
    })?;
    Ok(())
}
