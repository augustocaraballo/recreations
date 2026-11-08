import data from '../../tokens/figma/data-default.tokens.json'

// The screens' texts come straight from the Figma `data` collection (Default mode), so
// they are identical to its variables. Path without the `BusinessChecking/` prefix, as in
// docs/figma-archivo-design-system.md §3: text('ScreenRegister/Header/title').
type Node = { $value?: string } & { [key: string]: unknown }

export function text(path: string): string {
  let node = (data as unknown as Node).BusinessChecking as Node
  for (const key of path.split('/')) node = node?.[key] as Node
  if (typeof node?.$value !== 'string') throw new Error(`No data variable: ${path}`)
  return node.$value
}
