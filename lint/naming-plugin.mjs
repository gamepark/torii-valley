/**
 * Naming rules of the code standards (see CLAUDE.md > Code standards), which oxlint has no built-in rule for:
 * - enums and their members, and module-level constants that are not functions, are in UPPER_SNAKE_CASE;
 * - private class members start with `_`.
 */
const UPPER_SNAKE_CASE = /^[A-Z][A-Z0-9]*(_[A-Z0-9]+)*$/;

const isFunction = (node) => node?.type === 'ArrowFunctionExpression' || node?.type === 'FunctionExpression';

/** The names a binding pattern declares: `const { a, b: [c] } = …` declares a and c */
const boundIdentifiers = (pattern) => {
    if (!pattern) return [];
    if (pattern.type === 'Identifier') return [pattern];
    if (pattern.type === 'ObjectPattern')
        return pattern.properties.flatMap((property) => boundIdentifiers(property.type === 'RestElement' ? property.argument : property.value));
    if (pattern.type === 'ArrayPattern')
        return pattern.elements.flatMap((element) => boundIdentifiers(element?.type === 'RestElement' ? element.argument : element));
    if (pattern.type === 'AssignmentPattern') return boundIdentifiers(pattern.left);
    return [];
};

const upperSnakeCase = {
    meta: { type: 'suggestion', docs: { description: 'Enums, enum members and module-level constants in UPPER_SNAKE_CASE' } },
    create(context) {
        const check = (identifier, kind) => {
            if (identifier?.type === 'Identifier' && !UPPER_SNAKE_CASE.test(identifier.name)) {
                context.report({ node: identifier, message: `${kind} "${identifier.name}" must be in UPPER_SNAKE_CASE` });
            }
        };
        const checkConstants = (declaration) => {
            if (declaration?.type !== 'VariableDeclaration' || declaration.kind !== 'const') return;
            for (const declarator of declaration.declarations) {
                if (!isFunction(declarator.init)) boundIdentifiers(declarator.id).forEach((identifier) => check(identifier, 'Constant'));
            }
        };
        return {
            TSEnumDeclaration(node) {
                check(node.id, 'Enum');
                for (const member of node.body?.members ?? node.members ?? []) check(member.id, 'Enum member');
            },
            Program(program) {
                for (const statement of program.body) {
                    checkConstants(statement.type === 'ExportNamedDeclaration' ? statement.declaration : statement);
                }
            }
        };
    }
};

const privateUnderscore = {
    meta: { type: 'suggestion', docs: { description: 'Private class members start with an underscore' } },
    create(context) {
        const check = (node) => {
            const name = node.type === 'TSParameterProperty' ? (node.parameter?.left ?? node.parameter) : node.key;
            if (node.accessibility === 'private' && name?.type === 'Identifier' && !name.name.startsWith('_')) {
                context.report({ node: name, message: `Private member "${name.name}" must start with "_"` });
            }
        };
        return {
            PropertyDefinition: check,
            MethodDefinition: check,
            TSAbstractPropertyDefinition: check,
            TSAbstractMethodDefinition: check,
            TSParameterProperty: check
        };
    }
};

export default {
    meta: { name: 'torii' },
    rules: { 'upper-snake-case': upperSnakeCase, 'private-underscore': privateUnderscore }
};
