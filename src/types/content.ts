export type ContentSection = {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export type ContentTopic = {
  id: string
  title: string
  summary: string
  sections: ContentSection[]
}

export type ShoppingItem = {
  name: string
  brand: string
  link: string
  comment: string
}
