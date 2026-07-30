export type StudioNode =
  | StudioElementNode
  | StudioTextNode


export interface StudioElementNode {
  type: 'element'

  tag: string

  props: {
    class?: string[]
    style?: Record<string, any>
    attrs?: Record<string, string>
  }

  children: StudioNode[]
}


export interface StudioTextNode {
  type: 'text'

  value: string
}