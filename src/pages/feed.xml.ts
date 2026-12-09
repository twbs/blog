import rss from '@astrojs/rss'
import type { APIContext } from 'astro'
import { decodeHTML, escapeAttribute, escapeText } from 'entities'
import { getConfig } from '../libs/config'
import { sortedPosts, getPostExcerpt, getPostSlug } from '../libs/content'

export async function GET(context: APIContext) {
  const config = getConfig()
  const posts = sortedPosts.slice(0, 10)
  const site = context.site!

  return rss({
    title: config.title,
    description: config.description,
    site,
    items: posts.map(post => {
      const link = `/${getPostSlug(post)}/`
      const url = new URL(link, site).href
      const excerpt = getPostExcerpt(post).map(paragraph => `<p>${escapeText(decodeHTML(paragraph))}</p>`)
      const readMore = `<p><a href="${escapeAttribute(url)}">Continue reading</a></p>`

      return {
        title: post.data.title,
        pubDate: new Date(post.data.date),
        link,
        description: [...excerpt, readMore].join('\n')
      }
    })
  })
}
