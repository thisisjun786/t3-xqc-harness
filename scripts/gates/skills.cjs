'use strict';

const fs = require('node:fs');
const path = require('node:path');

const GROUPS = ['doors', 'primitives'];
const SECTIONS = ['Goal', 'Workflow', 'Rules', 'Verification'];
const ALLOWED_KEYS = ['name', 'description', 'license', 'allowed-tools', 'metadata', 'disable-model-invocation'];
const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const NAME_MAX = 64;
const DESC_MAX = 800;
const BLURB_MIN = 25;
const BLURB_MAX = 64;
const WHEN_WINDOW = 150;
const WHEN_CUE = /(?:\buse (?:it |them )?(?:when|whenever|before|after|right after|for)|^(?:when|whenever|before|after)|\b(?:when|whenever|before))(?:[\s,]+[^\s,.;:]+){2}(?=[\s,.;:])/i;

function problem(file, line, msg) {
  return `${file}:${line}: ${msg}`;
}

function listSkillFiles(root) {
  const out = [];
  const skillsRoot = path.join(root, 'skills');
  if (!fs.existsSync(skillsRoot)) return out;
  for (const group of fs.readdirSync(skillsRoot).sort()) {
    const groupDir = path.join(skillsRoot, group);
    if (!fs.statSync(groupDir).isDirectory()) continue;
    for (const name of fs.readdirSync(groupDir).sort()) {
      const skillFile = path.join(groupDir, name, 'SKILL.md');
      if (fs.existsSync(skillFile)) {
        out.push(path.posix.join('skills', group, name, 'SKILL.md'));
      }
    }
  }
  return out;
}

function parseSimpleFrontmatter(file, text) {
  const m = text.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  if (!m) return { error: problem(file, 1, 'missing YAML frontmatter between --- lines') };
  const data = {};
  const rawLines = m[1].split('\n');
  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i];
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const kv = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (!kv) return { error: problem(file, i + 2, `unparseable frontmatter line: ${line}`) };
    const key = kv[1];
    let val = kv[2].trim();
    if (key in data) return { error: problem(file, i + 2, `duplicate frontmatter key: ${key}`) };
    if (val === 'true') val = true;
    else if (val === 'false') val = false;
    else if (val.startsWith('"') && val.endsWith('"') && val.length >= 2) {
      val = val.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
    } else if (val.startsWith("'") && val.endsWith("'") && val.length >= 2) {
      val = val.slice(1, -1).replace(/''/g, "'");
    } else if (key === 'description') {
      return { error: problem(file, i + 2, 'description must be a quoted single-line string for YAML 1.1 and 1.2 safety') };
    }
    data[key] = val;
  }
  return { data };
}

function parseOpenAiYaml(file, text) {
  const result = { interface: {}, policy: {} };
  let section = null;
  const lines = text.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith('#')) continue;
    if (/^(interface|policy):\s*$/.test(line)) {
      section = line.split(':')[0];
      continue;
    }
    const kv = line.match(/^  ([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (!kv || !section) return { error: problem(file, i + 1, `unexpected openai.yaml line: ${line}`) };
    let val = kv[2].trim();
    if (val === 'true') val = true;
    else if (val === 'false') val = false;
    else if (val.startsWith('"') && val.endsWith('"') && val.length >= 2) {
      val = val.slice(1, -1).replace(/\\"/g, '"');
    } else if (val.startsWith("'") && val.endsWith("'") && val.length >= 2) {
      val = val.slice(1, -1);
    }
    result[section][kv[1]] = val;
  }
  return { data: result };
}

function parseRequires(metadata) {
  if (typeof metadata !== 'string') return [];
  const m = metadata.match(/(?:^|[;,]\s*)requires\s*=\s*([^\s;]+)/);
  if (!m) return [];
  return m[1].split(',').map((s) => s.trim()).filter(Boolean);
}

function outsideFences(text) {
  let open = null;
  return text.split('\n').map((line) => {
    const fence = line.match(/^[ \t]*(?:(?:[-+*]|\d+[.)])[ \t]+)?(`{3,}|~{3,})(.*)$/);
    if (!fence) return open ? '' : line;
    if (!open) open = fence[1];
    else if (fence[1][0] === open[0] && fence[1].length >= open.length && !fence[2].trim()) open = null;
    return '';
  });
}

function statesWhen(description) {
  const slice = description.slice(0, WHEN_WINDOW) + (description.length > WHEN_WINDOW ? '' : ' ');
  return WHEN_CUE.test(slice);
}

function checkSkill(root, relFile, problems) {
  const parts = relFile.split('/');
  const [, group, name] = parts;
  const relDir = path.posix.dirname(relFile);

  if (!GROUPS.includes(group) || parts.length !== 4) {
    problems.push(problem(relFile, 0, `skill must live at skills/<${GROUPS.join('|')}>/<name>/SKILL.md`));
  }

  const text = fs.readFileSync(path.join(root, relFile), 'utf8');
  const { data, error } = parseSimpleFrontmatter(relFile, text);
  if (error) {
    problems.push(error);
    return null;
  }

  for (const key of Object.keys(data)) {
    if (!ALLOWED_KEYS.includes(key)) {
      problems.push(problem(relFile, 2, `frontmatter key '${key}' not in allowed set (${ALLOWED_KEYS.join(', ')})`));
    }
  }
  if (data.name !== name) {
    problems.push(problem(relFile, 2, `frontmatter name '${data.name}' != directory '${name}'`));
  }
  if (!NAME_RE.test(name) || name.length > NAME_MAX) {
    problems.push(problem(relFile, 2, `invalid skill name '${name}'`));
  }
  if (typeof data.description !== 'string' || !data.description.trim()) {
    problems.push(problem(relFile, 3, 'description must be a non-empty string'));
  } else {
    if (/[<>]/.test(data.description)) {
      problems.push(problem(relFile, 3, 'description contains < or >, which Codex rejects'));
    }
    if (data.description.length > DESC_MAX) {
      problems.push(problem(relFile, 3, `description length ${data.description.length} exceeds ${DESC_MAX}`));
    }
    const userInvoked = data['disable-model-invocation'] === true;
    if (userInvoked && /\bUse when\b/i.test(data.description)) {
      problems.push(problem(relFile, 3, 'user-invoked description must not include "Use when" triggers'));
    }
    if (!userInvoked && !statesWhen(data.description)) {
      problems.push(problem(relFile, 3, `model-invoked description must state when to use it within the first ${WHEN_WINDOW} chars`));
    }
  }

  const externalDeps = parseRequires(data.metadata);
  for (const dep of externalDeps) {
    if (!NAME_RE.test(dep) || dep.length > NAME_MAX) {
      problems.push(problem(relFile, 2, `invalid external dependency name '${dep}' in metadata requires`));
    }
  }

  const userInvoked = data['disable-model-invocation'] === true;
  const yamlRel = path.posix.join(relDir, 'agents', 'openai.yaml');
  const yamlAbs = path.join(root, yamlRel);
  if (!fs.existsSync(yamlAbs)) {
    problems.push(problem(yamlRel, 0, 'missing agents/openai.yaml'));
  } else {
    const parsed = parseOpenAiYaml(yamlRel, fs.readFileSync(yamlAbs, 'utf8'));
    if (parsed.error) {
      problems.push(parsed.error);
    } else {
      const meta = parsed.data;
      if (meta.interface.display_name !== name) {
        problems.push(problem(yamlRel, 0, `interface.display_name '${meta.interface.display_name}' must match '${name}'`));
      }
      const blurb = meta.interface.short_description;
      if (typeof blurb !== 'string' || blurb.length < BLURB_MIN || blurb.length > BLURB_MAX) {
        problems.push(problem(yamlRel, 0, `interface.short_description must be ${BLURB_MIN}-${BLURB_MAX} chars (got ${blurb ? blurb.length : 0})`));
      }
      const prompt = meta.interface.default_prompt;
      if (typeof prompt !== 'string' || !new RegExp(`\\$${name}(?![a-z0-9-])`).test(prompt)) {
        problems.push(problem(yamlRel, 0, `interface.default_prompt must contain $${name}`));
      }
      if ((meta.policy.allow_implicit_invocation === false) !== userInvoked) {
        problems.push(problem(yamlRel, 0, 'policy.allow_implicit_invocation: false must pair 1:1 with disable-model-invocation: true'));
      }
    }
  }

  const lines = outsideFences(text);
  for (const sec of SECTIONS) {
    if (!lines.some((line) => line === `## ${sec}`)) {
      problems.push(problem(relFile, 0, `missing required section '## ${sec}'`));
    }
  }
  lines.forEach((line, idx) => {
    if (line.includes('—')) problems.push(problem(relFile, idx + 1, 'em dash found; rewrite with comma, colon, or period'));
    if (line.includes('../')) problems.push(problem(relFile, idx + 1, 'cross-folder relative link (../) forbidden; call sibling via Skill tool'));
    if (/^ {0,3}\[TODO:/.test(line)) problems.push(problem(relFile, idx + 1, 'unfinished [TODO: placeholder'));
    for (const m of line.matchAll(/\[[^\]]+\]\(([^)#]+)\)/g)) {
      const link = m[1];
      if (/^(https?:|mailto:)/.test(link)) continue;
      const target = path.resolve(path.join(root, relDir), link);
      if (!fs.existsSync(target)) {
        problems.push(problem(relFile, idx + 1, `broken local link '${link}'`));
      }
    }
  });

  return { name, group, userInvoked, lines, externalDeps };
}

const CALL_RE = /(?:\bcall(?:s|ing|ed)? the Skill tool|\bSkill tool calls?)\b[^.]*/gi;

function checkCallsAndCycles(skills, problems, allowUnshipped) {
  const byName = new Map();
  for (const [, info] of skills) {
    if (byName.has(info.name)) {
      problems.push(problem(info.name, 0, `duplicate skill name '${info.name}'`));
    }
    byName.set(info.name, info);
  }
  const edges = [];

  for (const [relFile, info] of skills) {
    info.lines.forEach((line, idx) => {
      for (const call of line.matchAll(CALL_RE)) {
        for (const [, target] of call[0].matchAll(/"([a-z0-9-]+)"/g)) {
          const targetInfo = byName.get(target);
          if (!targetInfo) {
            if (!info.externalDeps.includes(target)) {
              if (!allowUnshipped) {
                problems.push(problem(relFile, idx + 1, `calls Skill tool with unshipped skill "${target}"; ship it or declare the external dependency with metadata "requires=${target}"`));
              }
            }
          } else if (targetInfo.userInvoked) {
            problems.push(problem(relFile, idx + 1, `calls Skill tool with user-invoked skill "${target}"`));
          } else {
            edges.push({ from: info.name, to: target, file: relFile, line: idx + 1 });
          }
        }
      }
    });
  }

  const adj = new Map();
  for (const e of edges) {
    if (!adj.has(e.from)) adj.set(e.from, []);
    adj.get(e.from).push(e);
  }
  const done = new Set();
  const stack = [];
  function dfs(node) {
    stack.push(node);
    for (const e of adj.get(node) || []) {
      const i = stack.indexOf(e.to);
      if (i >= 0) {
        const cycle = [...stack.slice(i), e.to].join(' -> ');
        problems.push(problem(e.file, e.line, `Skill tool call closes cycle: ${cycle}`));
      } else if (!done.has(e.to)) {
        dfs(e.to);
      }
    }
    stack.pop();
    done.add(node);
  }
  for (const name of byName.keys()) {
    if (!done.has(name)) dfs(name);
  }
}

function check(root, { allowUnshipped = false } = {}) {
  const problems = [];
  const files = listSkillFiles(root);
  if (files.length === 0) {
    problems.push('skills: no SKILL.md files found');
    return { problems, count: 0 };
  }
  const skills = new Map();
  for (const f of files) {
    const info = checkSkill(root, f, problems);
    if (info) skills.set(f, info);
  }
  checkCallsAndCycles(skills, problems, allowUnshipped);
  return { problems, count: skills.size };
}

module.exports = { check };
