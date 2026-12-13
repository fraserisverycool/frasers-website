import json
import uuid
from datetime import datetime
from enum import Enum


class ContentType(Enum):
    GAME = 'data/games.json'
    FILM = 'data/films.json'
    ALBUM = "data/albums.json"
    PLAYLIST = "data/playlists.json"
    SOUNDTRACK = "data/soundtracks.json"
    CONCERT = "data/concerts.json"
    BOOK = "data/books.json"
    GALLERY = "data/photos.json"
    VIDEO = "data/videos.json"
    CD = "data/cds.json"
    DURSTLOESCHER = "data/durstloescher.json"
    CHARACTER_DECO = "data/characters.json"
    MARIOKART = "data/mariokart.json"
    STITCH = "data/stitches.json"
    MIX = "data/mixes.json"
    KK = "data/kk.json"
    NINTENDO_PLAYLIST = "data/nintendo-playlists.json"
    #DAILY_SOUNDTRACK = "data/daily-soundtracks.json"

class ContentTypeMapping:
    def __init__(self):
        self.map = {}

    def register(self, content_type, mapper_function):
        self.map[content_type] = mapper_function

    def get_mapper(self, content_type):
        return self.map[content_type]

def mapper_games(json_item):
    return json_item["name"], json_item["review"], "games/" + json_item["image"], "Vibes: " + json_item["vibes"] + ", Gameplay: " + json_item["gameplay"] + ", Platform: " + json_item["platform"] + ", Release: " + json_item["release"]

def mapper_playlists(json_item):
  return json_item["name"], [json_item["description"]], "music/playlists/art/" + json_item["image"], "For the tracklist, visit the playlists page!"

def mapper_films(json_item):
    spoiler = ""
    if json_item["spoiler"]:
        spoiler = ", for the spoiler discussion please visit the films page!"
    return json_item["title"], [json_item["description"]], "films/" + json_item["filename"], "Release: " + json_item["release"] + spoiler

def mapper_concerts(json_item):
    return json_item["artist"], [json_item["description"]], "music/concerts/" + json_item["image"], "Date: " + json_item["date"] + ", Venue: " + json_item["venue"]

def mapper_durstloescher(json_item):
    return json_item["name"], [json_item["description"]], "community/durstloescher/" + json_item["filename"], "Score: " + json_item["score"]

def mapper_books(json_item):
    return json_item["title"], [json_item["description"]], "books/" + json_item["filename"], "Author: " + json_item["author"] + ", Release: " + json_item["release"] + ", for the spoiler discussion please visit the books page!"

def mapper_gallery(json_item):
    return json_item["title"], None, "gallery/" + json_item["filename"], "For anecdotes about the pictures, please visit the gallery page!"

def mapper_videos(json_item):
    return json_item["title"], [json_item["description"]], None, "Link: " + json_item["link"]

def mapper_character_deco(json_item):
    return None, [json_item["description"]], "misc/characters/deco/" + json_item["filename"], None

def mapper_mariokart(json_item):
    return json_item["name"], [json_item["description"]], "misc/mariokart/" + json_item["image"], "Game: " + json_item["game"] + ", First Appearance: " + json_item["original"] + ", Fraser's ranking - music/vibes/track: " + json_item["music"] + "/" + json_item["vibes"] + "/" + json_item["track"]

def mapper_stitches(json_item):
    return None, [json_item["comment"]], "misc/stitch/" + json_item["filename"], None

def mapper_albums(json_item):
    return json_item["name"], json_item["description"], "music/albums/" + json_item["filename"], "Artist: " + json_item["artist"] + ", Release: " + json_item["releaseyear"] + ", for a list of favourite tracks, please visit the albums page!"

def mapper_cds(json_item):
    return json_item["album"], [json_item["description"]], "music/albums/" + json_item["image"], "Artist: " + json_item["artist"]

def mapper_mixes(json_item):
    return json_item["name"], [json_item["description"]], "music/mixes/art/" + json_item["image"], "For a download link, please visit the video game mixes page!"

def mapper_soundtracks(json_item):
    return json_item["name"], json_item["description"], "music/nintendo/" + json_item["filename"], "Platform: " + json_item["platform"] + ", for a list of favourite tracks, please visit the nintendo soundtracks page!"

def mapper_kk(json_item):
    return json_item["title"], [json_item["description"]], "music/nintendo/kk/" + json_item["filename"], "Tier: " + json_item["tier"]

def mapper_nintendo_playlists(json_item):
    return json_item["name"], [json_item["description"]], "music/nintendo-playlists/" + json_item["image"], "Link: " + json_item["link"]

# def mapper_daily_soundtracks(json_item):
#   metadata = "Day: " + json_item["day"] + ", Link: " + json_item["link"]
#   if json_item["game"]:
#     metadata = "Composer: " + json_item["artist"] + ", Game: " + json_item["album"] + ", " + metadata
#   else:
#     metadata = "Artist: " + json_item["artist"] + ", Album: " + json_item["album"] + ", " + metadata
#   return json_item["track"], [json_item["description"]], None, metadata

def get_content_data(content_type, content_data):
  if content_type == ContentType.GAME:
    return content_data['games']
  elif content_type == ContentType.FILM:
    return content_data['films']
  elif content_type == ContentType.CONCERT:
    return content_data['concerts']
  elif content_type == ContentType.PLAYLIST:
    return content_data['playlists']
  elif content_type == ContentType.DURSTLOESCHER:
    return content_data['durstloescher']
  elif content_type == ContentType.BOOK:
    return content_data['books']
  elif content_type == ContentType.GALLERY:
    return content_data['pictures']
  elif content_type == ContentType.MARIOKART:
    return content_data['tracks']
  elif content_type == ContentType.STITCH:
    return content_data['stitches']
  elif content_type == ContentType.ALBUM:
    return content_data['albums']
  elif content_type == ContentType.CD:
    return content_data['cds']
  elif content_type == ContentType.MIX:
    return content_data['mixes']
  elif content_type == ContentType.SOUNDTRACK:
    return content_data['soundtracks']
  elif content_type == ContentType.KK:
    return content_data['kkSongs']
  elif content_type == ContentType.VIDEO:
    return content_data['videos']
  elif content_type == ContentType.NINTENDO_PLAYLIST:
    return content_data['playlists']
  elif content_type == ContentType.CHARACTER_DECO:
    decos = []
    for character in content_data['characters']:
      decos.extend(character["deco"])
    return decos
  # elif content_type == ContentType.DAILY_SOUNDTRACK:
  #   return content_data['dailysoundtracks']

def write_to_file(newsletter, filename):
    with open('../../assets/newsletter/' + filename, 'w') as f:
        json.dump(newsletter, f, indent=4)
    with open('../../assets/data/newsletters.json', 'r') as f:
        data = json.load(f)
    if filename not in data['newsletters']:
        data['newsletters'].append(filename)
        with open('../../assets/data/newsletters.json', 'w') as f:
            json.dump(data, f, indent=4)
    else:
        print(f"The file '{filename}' is already in the list.")

def generate_newsletter(title, description):
    id = str(uuid.uuid4())
    time = datetime.now().strftime("%d-%m-%Y")
    newsletter = {
        "timestamp": time,
        "title": title,
        "description": description,
        "entries": [],
        "id": id
    }

    mappings = ContentTypeMapping()
    mappings.register(ContentType.GAME, mapper_games)
    mappings.register(ContentType.FILM, mapper_films)
    mappings.register(ContentType.CONCERT, mapper_concerts)
    mappings.register(ContentType.ALBUM, mapper_albums)
    mappings.register(ContentType.PLAYLIST, mapper_playlists)
    mappings.register(ContentType.SOUNDTRACK, mapper_soundtracks)
    mappings.register(ContentType.BOOK, mapper_books)
    mappings.register(ContentType.GALLERY, mapper_gallery)
    mappings.register(ContentType.VIDEO, mapper_videos)
    mappings.register(ContentType.CD, mapper_cds)
    mappings.register(ContentType.DURSTLOESCHER, mapper_durstloescher)
    mappings.register(ContentType.CHARACTER_DECO, mapper_character_deco)
    mappings.register(ContentType.MARIOKART, mapper_mariokart)
    mappings.register(ContentType.STITCH, mapper_stitches)
    mappings.register(ContentType.MIX, mapper_mixes)
    mappings.register(ContentType.KK, mapper_kk)
    mappings.register(ContentType.NINTENDO_PLAYLIST, mapper_nintendo_playlists)
    #mappings.register(ContentType.DAILY_SOUNDTRACK, mapper_daily_soundtracks)

    for content_type in ContentType:
        with open("../../assets/" + content_type.value, 'r', encoding='utf-8', errors='ignore') as f:
            data = json.load(f)
        data = get_content_data(content_type, data)
        mapper = mappings.get_mapper(content_type)
        for item in data:
            if item["newsletter"] is False:
                title, description, image, metadata = mapper(item)
                print(title)
                entry = {
                    "title": title,
                    "description": description,
                    "image": image,
                    "metadata": metadata,
                    "type": content_type.name
                }
                newsletter["entries"].append(entry)

    filename = "newsletter-" + time + ".json"
    write_to_file(newsletter, filename)

# def no_future_daily_soundtrack(content_type, item):
#     if content_type == ContentType.DAILY_SOUNDTRACK:
#         item_date = datetime.strptime(item["day"], '%d-%m-%Y').date()
#         today = datetime.today().date()
#         if item_date > today:
#             return False
#     return True


def main():
  generate_newsletter("Learning how to discover music",
                      [
                        "This month I've been playing a hell of a lot of Fire Emblem: Fortune's Weave, which I feel obliged to do because I am a \"Fire Emblem Fan\". However, it's a mammoth-sized game and I'm not ready to do my write up yet (it's gonna be a long one). So I found a list of free PC games and enjoyed sampling some other, smaller, bite-sized games (as well as two, short 10/10 games) and now I feel refreshed and ready to tackle part 3 of Fire Emblem. More on that soon.",
                        "For this newsletter I wanted to give you guys an update on my journey to de-techify my life. I don't want algorithms dictating what art I should consume, because even though the Spotify algorithm has treated me very well over the last 10 years, it's time to take matters into my own hands. Generative AI and capitalism seeping into the machine learning models has meant that I can no longer trust the algorithm to serve me music I want to hear. On top of that, Spotify, to which I have been subscribed since 2008 has let us all down by enshittifying their service, abusing their monopoly power and funding horrible military AI tech.",
                        "So, last year I left Spotify and used my already existing Youtube Premium subscription to do my streaming on Youtube Music. As a spoiler I've already started thinking about my post-Youtube life but I'm honestly not sure what to do about music streaming. None of the streaming services pay artists appropriately, but it's just so good being able to listen to whatever music you want. I'm not ready to give it up. So, for now, I've abandoned Spotify's vice-grip and clamped myself into Google's vice-grip instead. My CD collection is growing but we're not at the point where I can give up streaming just yet. We'll see.",
                        "One thing that has happened though is that I've immediately seen how Youtube's algorithm is dogshit compared to Spotify's. I was using Spotify radio and discover weekly to learn about so much new music. It was amazing, honestly. And now, I've straight up been discovering less music. My end of year playlist 2025 was half the size of 2024's! On Youtube Music I've just been listening to more of my saved library instead of new music and that is a problem. But I have at least made one major and significant change to my life which I'm really happy about: I'm now discovering new music in much more meaningful ways!",
                        "First, I subscribed to NTS Radio, a sick online radio which is super popular and music focused. Live DJs go on there and play the coolest shit. During the day you might have some lady in London chatting with people in the discord and playing bangers and I've honestly learned about so many gorgeous tracks from just listening to that. Other times you'll hear wild world music or dance music or chill music. They have radio shows for everything, as well as pre-recorded mixes that you can put on any time. Huge community vibes, I love it and highly recommend. NTS is just so cool.",
                        "Second, I've populated my RSS feed with dispatches from music outlets. Special thanks to Leo for recommending the Quietus for experimental music, and I also appreciate the Needle Drop (whose website is written by a team of writers, not that horrible youtube guy with the bad attitude). These outlets are always posting positive reviews of great music for you to listen to, as well as the latest music news. At the end of the year now we're getting top 50 lists for the year and they are a great source of new music. Genuinely, highly recommend.",
                        "Now I've been doing this for about half a year, I've discovered so much great new music and it feels even better than before, relying on the Spotify algorithm. Even if I may never get rid of streaming from my life, at least this is a step in the right direction. Anyway, thanks for reading and merry christmas!"
                      ]),


if __name__ == "__main__":
    main()
