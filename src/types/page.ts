export type PageStatus = 'draft' | 'published' | string

export interface BannerItem {
  imageUrl: string
  linkUrl: string
}

export interface GridItem {
  title: string
  linkUrl: string
}

export interface BannerBlock {
  id: string
  type: 'banner'
  props: {
    items: BannerItem[]
    aspectRatio: number
    borderRadius: number
  }
}

export interface ProductListBlock {
  id: string
  type: 'productList'
  props: {
    columns: number
    showPrice: boolean
  }
}

export interface TitleBlock {
  id: string
  type: 'title'
  props: {
    text: string
    align: 'left' | 'center' | 'right' | string
    level: number
  }
}

export interface ImageBlock {
  id: string
  type: 'image'
  props: {
    imageUrl: string
    linkUrl: string
    aspectRatio: number
    borderRadius: number
  }
}

export interface ButtonBlock {
  id: string
  type: 'button'
  props: {
    text: string
    variant: 'primary' | 'secondary' | 'outline' | string
    linkUrl: string
  }
}

export interface DividerBlock {
  id: string
  type: 'divider'
  props: {
    text: string
  }
}

export interface RichTextBlock {
  id: string
  type: 'richText'
  props: {
    content: string
  }
}

export interface GridBlock {
  id: string
  type: 'grid'
  props: {
    columns: number
    items: GridItem[]
  }
}

export interface TextBlock {
  id: string
  type: 'text'
  props: {
    text: string
  }
}

export type SchemaBlock =
  | BannerBlock
  | ProductListBlock
  | TitleBlock
  | ImageBlock
  | ButtonBlock
  | DividerBlock
  | RichTextBlock
  | GridBlock
  | TextBlock

export interface PageSchema {
  blocks: SchemaBlock[]
}

export interface PagePayload {
  id: string
  name: string
  description: string
  status: PageStatus
  schemaVersion: number
  schema: PageSchema
  createdAt: number
  updatedAt: number
  publishedAt?: number
}

export interface ApiPageResponse {
  code: number
  message: string
  data: PagePayload
}
