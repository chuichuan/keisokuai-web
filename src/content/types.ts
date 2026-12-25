export type DocCommand = { label: string; code: string }

export type DocSection = {
  id: string
  title: string
  paragraphs?: string[]
  bullets?: string[]
  commands?: DocCommand[]
  table?: { headers: string[]; rows: string[][] }
  note?: string
}

export type DocChapter = {
  id: string
  title: string
  summary: string
  sections: DocSection[]
}

export type WikiCategory = 'camera' | 'capsule' | 'bseq' | 'cluster' | 'integrate' | 'troubleshoot'

export type WikiArticle = {
  id: string
  category: WikiCategory
  title: string
  summary: string
  paragraphs: string[]
  bullets?: string[]
  commands?: DocCommand[]
}

export type CapsuleCard = {
  name: string
  detail: string
}

export type ModuleRow = {
  name: string
  code: string
}
