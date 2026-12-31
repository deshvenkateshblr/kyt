#!/usr/bin/env python3
"""Writes docs/social-posts.md and checks each X post fits in 280 characters (a link counts as 23)."""
import os
from urllib.parse import quote
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://vividnova.com/kyt/'
# date, page, WhatsApp, X, Instagram or LinkedIn caption
# date, page, message (the same words suit every channel)
P = [
 ('Fri 8 Jan 2027', 'guides/india-travel-passport.html', 'How much of India have you covered? Do check your count and tell me.'),
 ('Fri 15 Jan 2027', 'guides/trip-ideas-across-india.html', 'Long weekend plan still pending? Here are some good trip ideas to get started.'),
 ('Fri 22 Jan 2027', 'guides/plan-a-trip-day-by-day.html', '“We should go sometime.” Make it a proper plan, day by day, and put it on the family group.'),
 ('Fri 29 Jan 2027', 'quests/jyotirlinga.html', 'The 12 Jyotirlingas: how many darshans have you completed so far? Do check your count.'),
 ('Fri 5 Feb 2027', 'quests/char-dham.html', 'Char Dham is on many family wish lists. How many of the four have you covered?'),
 ('Fri 12 Feb 2027', 'quests/royal-rajasthan.html', 'Forts and palaces of Rajasthan: how many have you seen? Count and see.'),
 ('Fri 19 Feb 2027', 'guides/before-you-go-temples-monuments.html', 'Going to Tirupati, Kashi or Kedarnath? Please check the booking and dress notes before you leave.'),
 ('Fri 26 Feb 2027', 'quests/toy-trains.html', 'Who all remember the toy train ride? Four hill railways, count how many you have done.'),
 ('Fri 5 Mar 2027', 'guides/offline-trip-companion.html', 'Going out of station? Keep your itinerary and tickets handy, even when there is no network.'),
 ('Fri 19 Mar 2027', 'guides/travel-memories.html', 'Don’t let the trip photos just sit in the phone. Here is a nice way to keep the whole story.'),
 ('Fri 26 Mar 2027', 'quests/', 'Summer holidays are coming. Pick one travel quest as a family and start planning.'),
 ('Fri 2 Apr 2027', 'guides/', 'Planning your summer holiday? Here is a handy set of trip guides. Do have a look.'),
]
out = ['# KYT social posts', '', 'Post only after the pages are live. Each link carries `?src=` so the visit counter shows which channel brought travellers.',
       'On a phone, tap a share link below to open the app with the message filled in. The picture appears from the page itself.',
       'For Instagram, upload the matching picture from `guides/img/` yourself. Check holiday dates and place rules in the week you post.', '']
for date, path, msg in P:
    url = BASE + path
    assert len(msg) + 24 <= 280, path
    assert os.path.exists(os.path.join(ROOT, path + 'index.html' if path.endswith('/') else path)), path
    wa = 'https://wa.me/?text=' + quote(f'{msg} {url}?src=whatsapp', safe='')
    x = 'https://twitter.com/intent/tweet?text=' + quote(msg, safe='') + '&url=' + quote(url + '?src=x', safe='')
    li = 'https://www.linkedin.com/sharing/share-offsite/?url=' + quote(url + '?src=linkedin', safe='')
    out += [f'## {date}: {path}', '', f'[Share on WhatsApp]({wa}) · [Post on X]({x}) · [LinkedIn]({li})', '', '```', f'{msg}\n{url}', '```', '']
open(os.path.join(ROOT, 'docs/social-posts.md'), 'w', encoding='utf-8').write('\n'.join(out))
print('ok')
