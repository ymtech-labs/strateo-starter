/**
 * Stylelint rule `strateo/layer-index`.
 *
 * In the `_index.scss` of a layer, everything that emits CSS must be inside the
 * `@layer` block. A partial loaded after its closing brace belongs to no cascade
 * layer: it overrides the whole starter, utilities included, without any build error.
 *
 *   @layer components {
 *     @include meta.load-css("button"); // valid
 *   }
 *   @include meta.load-css("card"); // reported
 */
import stylelint from 'stylelint';

const {
  createPlugin,
  utils: { report, ruleMessages, validateOptions },
} = stylelint;

export const RULE_NAME = 'strateo/layer-index';

const messages = ruleMessages(RULE_NAME, {
  rejected: (code) => `Expected "${code}" to be inside the "@layer" block`,
});

const meta = { url: 'https://ymtech-labs.github.io/strateo-starter/guide/linting' };

/** At-rules that belong at the top level: module loading, members and the layer itself. */
const TOP_LEVEL_AT_RULES = Object.freeze(['use', 'forward', 'layer', 'function', 'mixin']);

const isAllowedAtTopLevel = (node) =>
  node.type === 'comment' ||
  (node.type === 'decl' && node.prop.startsWith('$')) ||
  (node.type === 'atrule' && TOP_LEVEL_AT_RULES.includes(node.name));

/** First line of a node, without its block: `@include meta.load-css("card")`, `.card`. */
const describe = (node) =>
  node.type === 'atrule' ? `@${node.name} ${node.params}`.trim() : (node.selector ?? node.prop);

/** @type {import('stylelint').Rule} */
const ruleFunction = (primary) => (root, result) => {
  if (!validateOptions(result, RULE_NAME, { actual: primary, possible: [true] })) return;

  root.nodes
    .filter((node) => !isAllowedAtTopLevel(node))
    .forEach((node) => {
      report({
        result,
        ruleName: RULE_NAME,
        message: messages.rejected,
        messageArgs: [describe(node)],
        node,
      });
    });
};

ruleFunction.ruleName = RULE_NAME;
ruleFunction.messages = messages;
ruleFunction.meta = meta;

export default createPlugin(RULE_NAME, ruleFunction);
