//! Browser preference persistence and startup scheduling.
use crate::fixes::edit::{Edits, edit};
use anyhow::{Context, Result, bail, ensure};
use oxc_allocator::Allocator;
use oxc_ast::ast::{Expression, Statement};
use oxc_span::{GetSpan, SourceType};

pub fn repair_common(label: &str, source: &str) -> Result<Option<String>> {
    let fix: fn(&mut Edits<'_>) -> Result<()> = match label {
        "ClientOptions" => options,
        "DetailOptions" => detail_opcodes,
        "ShaderManager" => progress,
        "GameShell" => frames,
        // Some early clients have not yet been assigned a ClientWatch name.
        "ClientWatch" => window_status,
        _ if source.contains("document.mozFullScreen") => window_status,
        _ => return Ok(None),
    };
    edit(label, source, fix).map(Some)
}

pub fn repair(label: &str, source: &str) -> Result<Option<String>> {
    let fix: fn(&mut Edits<'_>) -> Result<()> = match label {
        "ShaderManager" => shaders,
        "GameActivityOverlay" => |js| {
            js.replace(
                "ShaderManager.isShaderDeferred()",
                "ShaderManager.showShaderProgress()",
            )
        },
        "Client" => ready,
        _ => return Ok(None),
    };
    edit(label, source, fix).map(Some)
}

fn frames(js: &mut Edits<'_>) -> Result<()> {
    // Calling the detached browser method from strict code loses its receiver.
    let [request, resolver] =
        js.capture(r"var (\w+) = (\w+)\(window, 'requestAnimationFrame'\);")?;
    let [cancel] = js.capture(&format!(
        r"var (\w+) = {resolver}\(window, 'cancelAnimationFrame'\);"
    ))?;
    let [handle] = js.capture(&format!(r"{cancel}\((\w+)\);"))?;
    let prefix = format!("{handle} = {request}(");
    let callback = js
        .source()
        .lines()
        .find_map(|line| line.trim().strip_prefix(&prefix)?.strip_suffix(");"))
        .context("missing frame callback")?;
    ensure!(
        callback.bytes().all(|c| c.is_ascii_alphanumeric()),
        "invalid frame callback"
    );
    js.replace_count(
        &format!("{prefix}{callback});"),
        &format!("{handle} = {request}.call(window, {callback});"),
        2,
    )?;
    js.replace(
        &format!("{cancel}({handle});"),
        &format!("{cancel}.call(window, {handle});"),
    )
}

fn window_status(js: &mut Edits<'_>) -> Result<()> {
    // The old probe computed a local variable but never returned it. A mode
    // change also called a nonexistent global instead of the packet sender.
    let [watch, probe, send] =
        js.capture(r"if \((\w+)\.(\w+)\(\) !== \w+\) \{\s+(\w+)\(\);\s+\}")?;
    js.anchor(&format!(
        "{watch}.{send} = function() {{...{watch}.{probe}()"
    ))?;
    js.replace(&format!("{send}();"), &format!("{watch}.{send}();"))?;
    js.replace(&format!("{watch}.{probe} = function() {{...document.mozFullScreen"),
        &format!("{watch}.{probe} = function() {{\n\treturn Boolean(document.fullscreenElement ?? document.fullScreen ?? document.webkitIsFullScreen ?? document.mozFullScreen);\n}};"))
}

fn progress(js: &mut Edits<'_>) -> Result<()> {
    let [done, history] = js.capture(r"return Math.floor\((\w+) \* 100 / (\w+)\.getSize\(\)\);")?;
    js.replace(
        &format!("return Math.floor({done} * 100 / {history}.getSize());"),
        &format!("const count = {history}?.getSize() ?? 0;\nreturn count ? Math.floor({done} * 100 / count) : 100;"),
    )
}

// Each preset sets eight individual options followed by the quality level
// and a save. Keep the original fields, values and setter order for each build.
fn preset<'s>(source: &'s str, setup: &str, save: &str, off: &str) -> Result<(&'s str, String)> {
    let arena = Allocator::default();
    let program = html5_js::parse(&arena, source, SourceType::script())?;
    let [Statement::ExpressionStatement(stmt)] = program.body.as_slice() else {
        bail!("expected a preset method")
    };
    let Expression::AssignmentExpression(assign) = &stmt.expression else {
        bail!("expected an assigned preset method")
    };
    let Expression::FunctionExpression(function) = &assign.right else {
        bail!("expected a preset function")
    };
    let [renderer, effects] = function.params.items.as_slice() else {
        bail!("expected a renderer and effects")
    };
    let renderer = renderer.span().source_text(source);
    let effects = effects.span().source_text(source);
    let body = &function
        .body
        .as_ref()
        .context("missing preset body")?
        .statements;
    ensure!(
        body.len() == 11
            && matches!(&body[0], Statement::IfStatement(guard)
                if guard.test.span().source_text(source) == format!("{renderer}.gl === undefined"))
            && body[10].span().source_text(source) == format!("{save}();"),
        "unexpected preset body"
    );
    let mut entries = Vec::new();
    let mut level = None;
    for statement in &body[1..10] {
        let Statement::ExpressionStatement(stmt) = statement else {
            bail!("expected a preset setting")
        };
        let Expression::CallExpression(call) = &stmt.expression else {
            bail!("expected a preset setter")
        };
        let Expression::StaticMemberExpression(setter) = &call.callee else {
            bail!("expected an option method")
        };
        let option = setter.object.span().source_text(source);
        ensure!(
            option.split_once('.').map(|pair| pair.0) == setup.split_once('.').map(|pair| pair.0)
                && setter.property.name == "setValue"
                && call.arguments.len() == 3
                && call.arguments[0].span().source_text(source) == renderer
                && call.arguments[1].span().source_text(source) == effects
                && matches!(
                    call.arguments[2],
                    oxc_ast::ast::Argument::StaticMemberExpression(_)
                ),
            "invalid preset setting"
        );
        let value = call.arguments[2].span().source_text(source);
        if option == setup {
            ensure!(
                entries.len() == 8 && value.starts_with("AutoSetupOption."),
                "missing preset level"
            );
            level = Some(value);
            continue;
        }
        // The generic ON key isn't defined by HardShadowsOption. Its first
        // enabled setting is 1 across the archived preset layouts.
        let value = if value.starts_with("HardShadowsOption.") && value != off {
            "1"
        } else {
            value
        };
        entries.push(format!("\t[{option}, {value}]"));
    }
    Ok((level.context("missing preset level")?, entries.join(",\n")))
}

fn options(js: &mut Edits<'_>) -> Result<()> {
    let [setup, owner, key] = js.capture(r"(\w+\.[\w$]+) = \w+\.[\w$]+ = AutoSetupOption\((\w+), parseInt\(localStorage\[(\w+)\]\)\);")?;
    let [bloom] = js.capture(&format!(r"parseInt\({owner}, localStorage\[(\w+)\]\)"))?;
    let [saved] = js.capture(r"(\w+) = \w+ \+ '3';")?;
    ensure!(bloom == saved, "unexpected bloom storage key");
    js.replace(
        &format!("parseInt({owner}, localStorage[{bloom}])"),
        &format!("Number.parseInt(localStorage[{bloom}], 10)"),
    )?;
    let [fresh] = js.capture(r"(\w+) = localStorage\[\w+\] === undefined;")?;
    let [off] = js.capture(r"\w+\.[\w$]+\.getValue\(\) === (HardShadowsOption\.[\w$]+)")?;
    let [save] = js.capture(r"(\w+\.[\w$]+) = function\(\) \{\s+(?:localStorage\[\w+\] = [\w.$]+\.getValue\(\);\s+)+\};")?;
    let write = format!("localStorage[{key}] = {setup}.getValue();");
    js.replace(&write, &format!("reconcilePreset();\n{write}"))?;

    let mut generated = format!(
        r#"const presets = {{}};
function reconcilePreset() {{
	const level = {setup}.getValue();
	if (level === 1 || presets[level]?.some(([option, value]) => option.getValue() !== value)) {{
		{setup}.value = 0;
	}}
}}
function applyPreset(level, renderer, effects) {{
	if (renderer.gl === undefined) {{
		return;
	}}
	for (const [option, value] of presets[level]) {{
		option.setValue(renderer, effects, value);
	}}
	{setup}.setValue(renderer, effects, level);
	{save}();
}}
"#,
    );
    let prefix = format!("{owner}.");
    let mut levels = std::collections::HashSet::new();
    for line in js.source().lines().map(str::trim) {
        if !line.starts_with(&prefix) || !line.ends_with(") {") {
            continue;
        }
        let Some((method, _)) = line.split_once(" = function(") else {
            continue;
        };
        let body = js.text(line)?;
        if !body.contains("AutoSetupOption.") {
            continue;
        }
        let (level, entries) = preset(body, setup, save, off)?;
        ensure!(levels.insert(level.to_owned()), "duplicate preset {level}");
        generated.push_str(&format!("presets[{level}] = [\n{entries}\n];\n{method} = (renderer, effects) => applyPreset({level}, renderer, effects);"));
        if levels.len() == 4 {
            generated.push_str(&format!("\nif (!{fresh}) {{\n\treconcilePreset();\n}}"));
        }
        js.replace(line, &generated)?;
        generated.clear();
    }
    ensure!(levels.len() == 4, "expected four graphics presets");
    Ok(())
}

fn detail_opcodes(js: &mut Edits<'_>) -> Result<()> {
    let [handler, arg] = js.capture(r"ClientScriptOpCode\._autosetup_setmin\.(\w+) = function\((\w+)\) \{\s+\w+\.autoSetupMinimum\([^\n]+\);\s+\w+\.\w+\(\);\s+\w+\.\w+\.\w+\(false\);\s+\};")?;
    let low = format!("ClientScriptOpCode._autosetup_setlow.{handler}");
    js.anchor(&format!("{low} = function({arg}) {{"))?;
    let min = format!("ClientScriptOpCode._autosetup_setmin.{handler}");
    js.replace(
        &format!("{min} = function({arg}) {{"),
        &format!("{min} = {low};"),
    )?;
    js.replace("AutoSetupOption.AUTOSETUP_CUSTOM", "0")?;
    // The OFF value belongs to the quality enum rather than the factory.
    let [off] = js.capture(r"\w+ !== ([\w$]+\.[\w$]+) && !\w+\.[\w$]+\.[\w$]+\(\w+\.[\w$]+\)")?;
    js.replace(off, "0")
}

fn shaders(js: &mut Edits<'_>) -> Result<()> {
    // Warmup batches have their own timer. During regular draws, use elapsed
    // compilation time instead of throttling every draw after a compilation.
    let [last, delay] = js.capture(r"return (\w+) > Date\.now\(\) - (\w+);")?;
    let [owner, timer] = js.capture(
        r"(\w+)\.isPreloadingShaders = function\(\) \{\s+return (\w+) !== undefined;\s+\};",
    )?;
    let [done] = js.capture(r"var \w+ = \w+\[(\w+)\+\+\];")?;
    let [path] = js.capture(r"(const \w+ = LocalStoragePath\.\w+\(\);)")?;
    js.section(
        &format!("var {last} = 0;"),
        &format!("var {delay} = 250;"),
        r#"const compileBudgetMs = 2;
const progressDelayMs = 250;
let compileMs = 0;
let deferred = false;
let pendingSince;"#,
    )?;
    js.replace(
        path,
        &format!(
            r#"if ({timer} !== undefined) {{
    clearTimeout({timer});
    {timer} = undefined;
}}
{done} = 0;
{path}"#
        ),
    )?;
    let [lookup, entry] = js.capture(r"(\w+\.\w+\((\w+\.\w+)\.id, \w+\.\w+\) === undefined)")?;
    js.replace(lookup, &format!("{entry} && {lookup}"))?;
    js.replace(
        &format!("return {last} > Date.now() - {delay};"),
        "return deferred;",
    )?;
    js.replace(&format!("return {owner};"), &format!(r#"{owner}.showShaderProgress = function() {{
    return deferred && pendingSince !== undefined && performance.now() - pendingSince >= progressDelayMs;
}};
return {owner};"#))?;

    // Retain the client's own program descriptor and cache methods. Only
    // change how it chooses a fallback and accounts for compilation time.
    let [condition, fallback, warmup, get, id, full, put, effects] = js.capture(concat!(
        r"(?s)if \((\w+ > Date.now\(\) - \w+ && ([\w.$]+) !== undefined && !(\w+))\) \{\s+",
        r"var \w+ = (\w+\.\w+)\((\w+), [\w.$]+\);.*?\} else \{\s+var \w+ = Date.now\(\);\s+",
        r"var \w+ = (GLProgram\(\{[^{}]+\}\));\s+\w+ = Date.now\(\);\s+",
        r"(\w+\.\w+)\(\w+, (\w+), \w+\);\s+return \w+;\s+\}"
    ))?;
    ensure!(
        condition.starts_with(&format!("{last} > Date.now() - {delay} &&"))
            && full.contains(&format!(": {effects}."))
            && full.contains("(undefined, true)"),
        "unexpected shader fallback"
    );
    js.replace(
        &format!("if ({condition}) {{"),
        &format!(
            r#"if (!{warmup} && {fallback} !== undefined && compileMs >= compileBudgetMs) {{
    deferred = true;
    pendingSince ??= performance.now();
    {effects} = {fallback};
    const fallback = {get}({id}, {effects});
    if (fallback !== undefined) {{
        return fallback;
    }}
}}
const startedAt = performance.now();
const program = {full};
compileMs += performance.now() - startedAt;
{put}({id}, {effects}, program);
return program;"#
        ),
    )?;

    let [draw] = js.capture(&format!(r"{owner}\.mainDraw = (\w+);"))?;
    let [header, reset] = js.capture(&format!(
        r"((?:const|var) {draw} = function\(\) \{{)\s+({owner}\.\w+\(\);)\s+\}};"
    ))?;
    js.replace(
        header,
        &format!(
            r#"{header}
    if (!deferred) {{
        pendingSince = undefined;
    }}
    deferred = false;
    compileMs = 0;
    {reset}
}};"#
        ),
    )
}

fn ready(js: &mut Edits<'_>) -> Result<()> {
    let [quit] = js.capture(r"(ClientDebugTopBar\.\w+\(\);)")?;
    let [state] = js.capture(r"(var \w+ = ClientState\.STARTUP;)")?;
    let [canvas] = js.capture(r"(\w+) = document\.getElementById\(\w+\);")?;
    let [client, getter] = js.capture(&format!(
        r"(\w+)\.(\w+) = function\(\) \{{\s+return {canvas};\s+\}};"
    ))?;
    js.replace(quit, &format!("SoundManager.closeAudio();\n{quit}"))?;
    js.replace(state, &format!("{state}\nlet firstLoginFrame = true;"))?;
    js.replace("upscaler?.present();", &format!(r#"upscaler?.present();
if (firstLoginFrame && {client}.getMainState() === ClientState.LOGINSCREEN && !GraphicsAutoSetup.isAutoSetupRunning() && !ShaderManager.isPreloadingShaders() && !ShaderManager.isShaderDeferred()) {{
    firstLoginFrame = false;
    {client}.{getter}()?.dispatchEvent(new CustomEvent('clientready', {{ bubbles: true }}));
}}"#))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn bind_only_the_expected_animation_callbacks() {
        let source = "var x = lookup(window, 'requestAnimationFrame');\n\
            var c = lookup(window, 'cancelAnimationFrame');\n\
            handle = x(frame);\nhandle = x(frame);\nc(handle);\nother(frame);";
        let fixed = repair_common("GameShell", source).unwrap().unwrap();
        assert_eq!(fixed.matches("x.call(window, frame)").count(), 2);
        assert!(fixed.contains("c.call(window, handle);"));
        assert!(fixed.ends_with("other(frame);"));
        for invalid in [
            source.replace("c(handle)", "c(other)"),
            source.replacen("x(frame)", "x(other)", 1),
        ] {
            assert!(repair_common("GameShell", &invalid).is_err());
        }
    }

    #[test]
    fn shader_progress_must_match_one_real_counter() {
        let count = "return Math.floor(i * 100 / list.getSize());";
        let valid = format!("function progress() {{ /* {count} */ {count} }}");
        let fixed = repair_common("ShaderManager", &valid).unwrap().unwrap();
        assert!(fixed.contains("const count = list?.getSize() ?? 0;"));
        assert!(fixed.contains("return count ? Math.floor(i * 100 / count) : 100;"));
        assert!(repair_common("ShaderManager", &format!("/* {count} */")).is_err());
        assert!(repair_common("ShaderManager", &valid.repeat(2)).is_err());
    }

    #[test]
    fn delay_only_the_display_of_shader_progress() {
        let input = "if (ShaderManager.isShaderDeferred()) { show(); }";
        assert_eq!(
            repair("GameActivityOverlay", input).unwrap().unwrap(),
            "if (ShaderManager.showShaderProgress()) { show(); }"
        );
        assert!(repair("GameStateManager", input).unwrap().is_none());
        assert!(
            repair(
                "GameActivityOverlay",
                "/* ShaderManager.isShaderDeferred() */"
            )
            .is_err()
        );
    }

    #[test]
    fn reject_partial_preset() {
        assert!(
            preset(
                "M.autoSetupLow = function(U, T){ M._ecg(); };",
                "M._ebs",
                "M._ecg",
                "HardShadowsOption.OFF"
            )
            .is_err()
        );
    }
}
