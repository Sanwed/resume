import type { Resume } from '@/data/resume'

type PdfLine = [text: string, size?: number, bold?: boolean, color?: string, indent?: number]

async function readFont(filename: string) {
  const response = await fetch(`${import.meta.env.BASE_URL}fonts/${filename}`)
  if (!response.ok) throw new Error('Could not load the PDF font.')
  const bytes = new Uint8Array(await response.arrayBuffer())
  let binary = ''
  for (let offset = 0; offset < bytes.length; offset += 32768) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 32768))
  }
  return btoa(binary)
}

// The PDF is generated from the same source as the website, so it stays in sync.
export async function downloadResume(resume: Resume) {
  const [{ jsPDF }, regular, bold] = await Promise.all([
    import('jspdf'),
    readFont('manrope-regular.ttf'),
    readFont('manrope-bold.ttf'),
  ])
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  doc.addFileToVFS('Manrope-Regular.ttf', regular)
  doc.addFileToVFS('Manrope-Bold.ttf', bold)
  doc.addFont('Manrope-Regular.ttf', 'Resume', 'normal')
  doc.addFont('Manrope-Bold.ttf', 'Resume', 'bold')
  const margin = 19
  const width = 172
  const bottom = 276
  let y = 22

  const plain = (text: string) =>
    text
      .replace(/[—–]/g, '-')
      .replace(/[‘’]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/·/g, ' / ')
      .replace(/…/g, '...')

  function newPageIfNeeded(height: number) {
    if (y + height > bottom) {
      doc.addPage()
      y = 22
    }
  }

  function line(text: string, size = 10, bold = false, color = '#384052', indent = 0) {
    doc.setFont('Resume', bold ? 'bold' : 'normal')
    doc.setFontSize(size)
    doc.setTextColor(color)
    const lines: string[] = doc.splitTextToSize(plain(text), width - indent)
    const lineHeight = size * 0.44
    for (const item of lines) {
      newPageIfNeeded(lineHeight)
      doc.text(item, margin + indent, y)
      y += lineHeight
    }
    y += 0.6
  }

  function blockHeight(rows: PdfLine[]) {
    return rows.reduce((height, [text, size = 10, bold = false, , indent = 0]) => {
      doc.setFont('Resume', bold ? 'bold' : 'normal')
      doc.setFontSize(size)
      const lines: string[] = doc.splitTextToSize(plain(text), width - indent)
      return height + lines.length * size * 0.44 + 0.6
    }, 3)
  }

  function block(rows: PdfLine[]) {
    // Keep ordinary entries together; allow exceptionally long entries to flow across pages.
    newPageIfNeeded(Math.min(blockHeight(rows), bottom - 22))
    for (const row of rows) line(...row)
    y += 3
  }

  function section(title: string, nextBlockHeight = 15) {
    newPageIfNeeded(Math.min(14 + nextBlockHeight, bottom - 22))
    y += 5
    doc.setDrawColor('#dce0e8')
    doc.line(margin, y - 4, margin + width, y - 4)
    line(title.toUpperCase(), 10, true, '#56507c')
    y += 2
  }

  doc.setProperties({ title: `${resume.name} - Resume`, subject: resume.role, author: resume.name })
  line(resume.name, 25, true, '#171a25')
  line(resume.role, 13, false, '#56507c')
  line(`${resume.location} | ${resume.workPreference} | ${resume.timezone}`, 9)
  line(resume.email, 9)
  for (const link of resume.links) if (link.url) line(`${link.label}: ${link.url}`, 9)
  line(resume.availability, 9)
  if (resume.isTemplate)
    line(
      'EDITABLE TEMPLATE - Replace example content and bracketed placeholders before sharing.',
      8,
      true,
      '#6b647c',
    )

  section('Professional summary')
  line(resume.summary)
  for (const highlight of resume.highlights)
    line(`${highlight.value} ${highlight.label} - ${highlight.detail}`, 9)

  if (resume.experience.length) {
    section('Work experience')
    for (const job of resume.experience) {
      newPageIfNeeded(35)
      line(`${job.role} | ${job.company}`, 11, true)
      line(`${job.period} | ${job.location} | ${job.type}`, 9)
      line(job.description)
      for (const achievement of job.achievements) line(`- ${achievement}`, 10, false, '#384052', 2)
      line(job.technologies.join(' / '), 9, false, '#686b7a')
      y += 4
    }
  }

  if (resume.projects.length) {
    const projectBlocks = resume.projects.map((project) => {
      const rows: PdfLine[] = [
        [`${project.name} | ${project.category} | ${project.year}`, 11, true],
        [project.description],
        [project.role, 9],
        [`Problem: ${project.problem}`],
        [`Contribution: ${project.contribution}`],
        [`Outcome: ${project.outcome}`],
        [project.technologies.join(' / '), 9, false, '#686b7a'],
      ]
      if (project.liveUrl) rows.push([`Live: ${project.liveUrl}`, 9])
      if (project.sourceUrl) rows.push([`Source: ${project.sourceUrl}`, 9])
      return rows
    })
    section('Selected projects', blockHeight(projectBlocks[0] ?? []))
    for (const rows of projectBlocks) block(rows)
  }

  if (resume.skills.length) {
    section('Technical skills')
    for (const group of resume.skills) line(`${group.title}: ${group.items.join(', ')}`)
  }

  for (const [title, items] of [
    ['Education', resume.education],
    ['Certifications', resume.certifications],
  ] as const) {
    if (!items.length) continue
    section(title)
    for (const item of items) {
      newPageIfNeeded(22)
      line(`${item.title} | ${item.organization}`, 10, true)
      line(item.period, 9)
      line(item.description)
      if (item.url) line(item.url, 9)
    }
  }

  for (const group of resume.additional) {
    if (!group.items.length) continue
    section(group.title)
    for (const item of group.items) {
      newPageIfNeeded(20)
      line(item.title, 10, true)
      line(item.detail)
      if (item.url) line(item.url, 9)
    }
  }

  if (resume.languages.length || resume.interests.length) {
    const title = [
      resume.languages.length ? 'Languages' : '',
      resume.interests.length ? 'Interests' : '',
    ]
      .filter(Boolean)
      .join(' & ')
    section(title)
    if (resume.languages.length) {
      line(
        resume.languages.map((language) => `${language.name}: ${language.proficiency}`).join(' | '),
      )
    }
    if (resume.interests.length) line(resume.interests.join(', '))
  }

  const pages = doc.getNumberOfPages()
  for (let page = 1; page <= pages; page++) {
    doc.setPage(page)
    doc.setFont('Resume', 'normal')
    doc.setFontSize(8)
    doc.setTextColor('#858997')
    doc.text(plain(resume.name), margin, 287)
    doc.text(`${page} / ${pages}`, 191, 287, { align: 'right' })
  }
  doc.save(`${resume.name.trim().replace(/\s+/g, '-')}-Resume.pdf`)
}
