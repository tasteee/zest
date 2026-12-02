import { type as atomicoType } from 'atomico'

/*
 * Narrow string props.
 *
 * Atomico types a `{ type: String }` prop as `string`, so the declaration
 * file a consumer reads says `size: string` where the docs say
 * `sm | md | lg`, and `size="huge"` typechecks. `oneOf` keeps the runtime
 * exactly what `String` was — Atomico's `type()` is the identity — and makes
 * the declared type the literal union. scripts/build-cem.mjs reads the same
 * call, so the manifest carries the union too, and the API contract test
 * holds the two to each other.
 */
export const oneOf = <const Values extends readonly [string, ...string[]]>(...values: Values) =>
	atomicoType<Values[number]>(String)

/*
 * Typed array props.
 *
 * `{ type: Array }` reaches the declaration file and the JSX types as
 * `unknown`. `listOf<string>()` is still plain Array at runtime, but the
 * declared type is string[], and scripts/build-cem.mjs reads the type
 * argument, so the manifest and the React typings say string[] too.
 */
export const listOf = <Item>() => atomicoType<Item[]>(Array)

/*
 * Typed tuple props (fixed-length arrays such as [number, number]).
 *
 * Runtime stays plain Array; TypeScript declarations, custom-elements.json,
 * and dist/react.d.ts carry the exact tuple type.
 */
export const tupleOf = <Tuple extends readonly unknown[]>() => atomicoType<Tuple>(Array)

/*
 * Typed object props.
 *
 * Runtime stays plain Object; TypeScript declarations, custom-elements.json,
 * and dist/react.d.ts carry the exact object shape.
 */
export const objectOf = <Shape extends object>() => atomicoType<Shape>(Object)

/*
 * Typed function/callback props.
 *
 * Runtime stays plain Function; TypeScript declarations, custom-elements.json,
 * and dist/react.d.ts carry the exact function signature.
 */
export const fnOf = <Fn extends (...args: any[]) => any>() => atomicoType<Fn>(Function)
