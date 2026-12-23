use anyhow::{Context, Result, ensure};
use oxc_allocator::Allocator;
use oxc_ast::ast::{Expression, FormalParameters, ObjectProperty, Statement};
use oxc_ast_visit::{Visit, walk};
use oxc_span::{GetSpan, SourceType, Span};
use regex::Regex;

pub(crate) fn edit(
    label: &str,
    source: &str,
    fix: fn(&mut Edits<'_>) -> Result<()>,
) -> Result<String> {
    let arena = Allocator::default();
    let program = html5_js::parse(&arena, source, SourceType::script())?;
    let mut js = Edits {
        source,
        nodes: vec![],
        changes: vec![],
    };
    js.visit_program(&program);
    fix(&mut js).with_context(|| format!("stale anchors in {label}"))?;
    let output = js.finish()?;
    html5_js::parse(&arena, &output, SourceType::script())
        .with_context(|| format!("invalid repaired {label}"))?;
    Ok(output)
}

pub(crate) struct Edits<'s> {
    source: &'s str,
    nodes: Vec<Span>,
    changes: Vec<(Span, String)>,
}

impl<'a> Visit<'a> for Edits<'_> {
    fn visit_formal_parameters(&mut self, parameters: &FormalParameters<'a>) {
        self.nodes.push(parameters.span);
        walk::walk_formal_parameters(self, parameters);
    }

    fn visit_object_property(&mut self, property: &ObjectProperty<'a>) {
        self.nodes.push(property.span);
        walk::walk_object_property(self, property);
    }

    fn visit_statement(&mut self, stmt: &Statement<'a>) {
        self.nodes.push(stmt.span());
        walk::walk_statement(self, stmt);
    }

    fn visit_expression(&mut self, expr: &Expression<'a>) {
        if !matches!(expr, Expression::AssignmentExpression(_)) {
            self.nodes.push(expr.span());
        }
        walk::walk_expression(self, expr);
    }
}

impl<'s> Edits<'s> {
    pub(super) fn source(&self) -> &'s str {
        self.source
    }

    // Recover obfuscated bindings from one complete syntax node. The caller
    // still has to match each edit at its use site.
    pub(super) fn capture<const N: usize>(&self, pattern: &str) -> Result<[&'s str; N]> {
        let re = Regex::new(&format!(r"\A(?:{pattern})\z"))?;
        ensure!(
            re.static_captures_len() == Some(N + 1),
            "expected {N} captures in {pattern}"
        );
        let mut matches = self
            .nodes
            .iter()
            .filter_map(|node| re.captures(node.source_text(self.source)));
        let fields = matches
            .next()
            .with_context(|| format!("missing node {pattern}"))?;
        ensure!(matches.next().is_none(), "ambiguous node {pattern}");
        Ok(fields.extract().1)
    }

    // A trailing opening brace selects the entire statement, including the
    // body and any else branch. Quoted text and comments are never targets.
    fn anchors(&self, pattern: &str, count: usize) -> Result<Vec<Span>> {
        let (prefix, marker) = pattern
            .split_once("...")
            .filter(|(prefix, _)| prefix.ends_with('{'))
            .unwrap_or((pattern, ""));
        let mut matches = self
            .nodes
            .iter()
            .copied()
            .filter(|span| {
                let text = span.source_text(self.source);
                if prefix.ends_with('{') {
                    text.starts_with(prefix) && text.contains(marker)
                } else {
                    text == pattern
                }
            })
            .collect::<Vec<_>>();
        matches.dedup();
        ensure!(
            matches.len() == count,
            "expected {count} matches for {pattern:?}, found {}",
            matches.len()
        );
        Ok(matches)
    }

    pub(crate) fn anchor(&self, pattern: &str) -> Result<Span> {
        Ok(self.anchors(pattern, 1)?[0])
    }

    pub(crate) fn text(&self, pattern: &str) -> Result<&str> {
        Ok(self.anchor(pattern)?.source_text(self.source))
    }

    pub(crate) fn replace(&mut self, pattern: &str, replacement: &str) -> Result<()> {
        self.replace_count(pattern, replacement, 1)
    }

    pub(crate) fn replace_count(
        &mut self,
        pattern: &str,
        replacement: &str,
        count: usize,
    ) -> Result<()> {
        for span in self.anchors(pattern, count)? {
            self.change(span.start, span.end, replacement);
        }
        Ok(())
    }

    pub(crate) fn section(&mut self, first: &str, last: &str, replacement: &str) -> Result<()> {
        let start = self.anchor(first)?.start;
        let end = self.anchor(last)?.end;
        ensure!(start < end, "reversed {first} and {last}");
        self.change(start, end, replacement);
        Ok(())
    }

    fn change(&mut self, mut start: u32, mut end: u32, replacement: &str) {
        let indent = self.source[..start as usize]
            .rsplit('\n')
            .next()
            .unwrap_or("");
        let replacement = if indent.trim().is_empty() {
            if replacement.is_empty() && self.source[end as usize..].starts_with('\n') {
                start -= indent.len() as u32;
                end += 1;
            }
            replacement
                .replace('\t', "    ")
                .replace('\n', &format!("\n{indent}"))
        } else {
            replacement.to_owned()
        };
        self.changes.push((Span::new(start, end), replacement));
    }

    fn finish(mut self) -> Result<String> {
        let mut output = self.source.to_owned();
        self.changes.sort_by_key(|(span, _)| span.start);
        let mut limit = output.len();
        for (span, replacement) in self.changes.into_iter().rev() {
            ensure!(span.end as usize <= limit, "overlapping edits");
            limit = span.start as usize;
            output.replace_range(limit..span.end as usize, &replacement);
        }
        Ok(output)
    }
}
