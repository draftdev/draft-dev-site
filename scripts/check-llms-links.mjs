import { readFile } from 'node:fs/promises'

const origin = 'https://draft.dev'
const base = process.argv[2] ?? origin
const links = new Set()

const content = await readFile(
  new URL('../public/llms.txt', import.meta.url),
  'utf8',
)
const matches = [...content.matchAll(/\[[^\]\n]+\]\(([^)\s]+)\)/g)]
if (matches.length === 0) throw new Error('No Markdown links in llms.txt')
for (const [, href] of matches) {
  const url = new URL(href, origin)
  if (href.includes('#')) throw new Error('Use a direct page URL: ' + href)
  if (url.origin === origin) {
    links.add(new URL(url.pathname + url.search, base).href)
  } else {
    links.add(url.href)
  }
}

async function check(href) {
  try {
    const url = new URL(href)
    const response = await fetch(url, {
      redirect: 'manual',
      signal: AbortSignal.timeout(30000),
    })
    if (response.status !== 200) {
      await response.body?.cancel()
      throw new Error(
        'HTTP ' +
          response.status +
          ' ' +
          (response.headers.get('location') ?? ''),
      )
    }
    await response.body?.cancel()
  } catch (error) {
    console.error(href, error.cause?.message ?? error.message)
    process.exitCode = 1
  }
}

const paths = [...links]
for (let i = 0; i < paths.length; i += 4) {
  await Promise.all(paths.slice(i, i + 4).map(check))
}
console.log(
  'Checked ' + paths.length + ' distinct link targets against ' + base,
)
