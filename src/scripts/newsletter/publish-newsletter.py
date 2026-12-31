import os
import datetime
import json
import glob
from xml.dom.minidom import parseString

import pytz

RSS_FILENAME = "../../assets/newsletter.rss"
NEWSLETTERS_DIR = "../../assets/newsletter"

def prettify_xml(xml_str):
  dom = parseString(xml_str)
  return dom.toprettyxml(indent="  ")


def mapTitle(type):
  if type == "GAME":
    return "Game Review"
  elif type == "FILM":
      return "Film Review"
  elif type == "TVSHOW":
    return "TV Show Review"
  elif type == "ALBUM":
    return "Album Review"
  elif type == "SOUNDTRACK":
    return "Nintendo Soundtrack Review"
  elif type == "CONCERT":
    return "Concert Review"
  elif type == "BOOK":
    return "Book Review"
  elif type == "GALLERY":
    return "New Photo in the Gallery"
  elif type == "VIDEO":
    return "Fun video for your entertainment"
  elif type == "CD":
    return "New CD"
  elif type == "DURSTLOESCHER":
    return "Durstloescher Review from Anni"
  elif type == "MARIOKART":
    return "Mario Kart Track Review"
  elif type == "STITCH":
    return "New Cross Stitch"
  elif type == "MIX":
    return "New Mix"
  elif type == "KK":
    return "KK Song Review"
  elif type == "CHARACTER_DECO":
    return "Smash character decoration in my house"
  elif type == "DAILY_SOUNDTRACK":
    return "Soundtrack of the day"
  elif type == "NINTENDO_PLAYLIST":
    return "New Nintendo Playlist"
  elif type == "PLAYLIST":
    return "New Playlist"
  else:
    return type


def mapSectionTitle(type):
  if type == "GAME":
    return "Game Reviews"
  elif type == "FILM":
    return "Film Reviews"
  elif type == "TVSHOW":
    return "TV Show Reviews"
  elif type == "ALBUM":
    return "Album Reviews"
  elif type == "SOUNDTRACK":
    return "Nintendo Soundtrack Reviews"
  elif type == "CONCERT":
    return "Concert Reviews"
  elif type == "BOOK":
    return "Book Reviews"
  elif type == "GALLERY":
    return "New Photos in the Gallery"
  elif type == "VIDEO":
    return "Fun videos for your entertainment"
  elif type == "CD":
    return "New CDs"
  elif type == "DURSTLOESCHER":
    return "Durstloescher Reviews from Anni"
  elif type == "MARIOKART":
    return "Mario Kart Track Reviews"
  elif type == "STITCH":
    return "New Cross Stitches"
  elif type == "MIX":
    return "New Mixes"
  elif type == "KK":
    return "KK Song Reviews"
  elif type == "CHARACTER_DECO":
    return "Smash character decorations in my house"
  elif type == "DAILY_SOUNDTRACK":
    return "Soundtracks of the day"
  elif type == "NINTENDO_PLAYLIST":
    return "New Nintendo Playlists"
  elif type == "PLAYLIST":
    return "New Playlists"
  else:
    return mapTitle(type)


def create_feed_entry(newsletter):
  sections_map = {}
  entries = []
  for i, entry in enumerate(newsletter.get('entries', [])):
    entry_type = entry.get("type", "")
    type = mapTitle(entry_type)
    section_title = mapSectionTitle(entry_type)
    title = f'<h3>{entry["title"]}</h3>' if entry.get('title') else ''
    metadata = f'<p><em>{entry.get("metadata")}</em></p>' if entry.get('metadata') else ''
    if isinstance(entry.get('description', []), list):
      description = '<br>'.join(entry.get('description', []))
    else:
      description = entry.get('description', '')
    img_tag = f'<img src="https://worldpeace.services/images/{entry.get("image", "")}">' if entry.get('image') else ''

    toc_title = entry.get('title') if entry.get('title') else type
    if entry_type not in sections_map:
      sections_map[entry_type] = {
        'title': section_title,
        'items': []
      }
    sections_map[entry_type]['items'].append(f'<li><a href="#entry-{i}">{toc_title}</a></li>')

    entries.append(f'''
            <h2 id="entry-{i}">{type}</h2>
            {title}
            {metadata}
            <p>{description}</p>
            {img_tag}
        ''')

  toc_html = ""
  if sections_map:
    sections_html = []
    for section in sections_map.values():
      sections_html.append(f'''
            <h3>{section['title']}</h3>
            <ul>
                {''.join(section['items'])}
            </ul>
        ''')
    toc_html = f'''
            <h2>New content on the website</h2>
            {''.join(sections_html)}
        '''

  newsletter_description = '<br>'.join(newsletter.get('description', []))

  description = f'<p>{newsletter_description}</p>' + toc_html + '\n'.join(entries) + '\n<h3>And don\'t forget... an archive of "Soundtrack of the Day" updates are on the website!</h3>'

  # Use the date from the timestamp but the current time
  date_part = datetime.datetime.strptime(newsletter['timestamp'], "%d-%m-%Y").date()
  now = datetime.datetime.now()
  pubdate = datetime.datetime.combine(date_part, now.time())

  description = f"<![CDATA[{description}]]>"

  return {
    "title": newsletter['title'],
    "link": "https://your.newsletter.site/newsletters/newsletter-" + str(newsletter['timestamp']),
    "description": description,
    "pubdate": pubdate
  }


def get_newsletters():
  newsletter_files = glob.glob(os.path.join(NEWSLETTERS_DIR, "newsletter-*.json"))

  newsletters = []
  for file in newsletter_files:
    with open(file, "r") as f:
      newsletter = json.load(f)
      newsletters.append(create_feed_entry(newsletter))

  newsletters.sort(key=lambda x: x['pubdate'], reverse=True)

  return newsletters


def generate_rss_file(newsletters):
  rss_header = '<?xml version="1.0"?><rss xmlns:atom="http://www.w3.org/2005/Atom" version="2.0"><channel>'
  rss_header += '<title>Fraser\'s Newsletter</title>'
  rss_header += '<link>https://worldpeace.services/newsletter</link>'
  rss_header += '<description>Welcome to my newsletter! I started making this website at the start of 2025 and I\'ve enjoyed growing it to where it is today. I get that it\'s hard to constantly check the site for updates, so to make things easier for you guys, I\'ve prepared a newsletter which features all the new content from the website whenever I update it. If you\'re struggling to read the RSS feed it\'s fine, I get it. You can just read it directly on my website! https://worldpeace.services/newsletter</description>'
  rss_header += '<language>en</language>'

  rss_body = ""
  tz = pytz.timezone('Europe/Berlin')

  for newsletter in newsletters:
    rss_body += '<item>'
    rss_body += f'<title>{newsletter["title"]}</title>'
    rss_body += f'<link>{newsletter["link"]}</link>'
    rss_body += f'<description>{newsletter["description"]}</description>'
    rss_body += f'<pubDate>{newsletter["pubdate"].replace(tzinfo=tz).strftime("%a, %d %b %Y %H:%M:%S %z")}</pubDate>'
    rss_body += '</item>'

  rss_footer = '</channel></rss>'

  rss_feed = rss_header + rss_body + rss_footer

  with open(RSS_FILENAME, 'w', encoding='utf-8') as f:
    f.write(rss_feed)


def main():
  newsletters = get_newsletters()
  generate_rss_file(newsletters)


if __name__ == "__main__":
  main()
