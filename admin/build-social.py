#!/usr/bin/env python3
"""Writes docs/social-posts.md and checks each X post fits in 280 characters (a link counts as 23)."""
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://vividnova.com/kyt/guides/'
# date, page, WhatsApp, X, Instagram or LinkedIn caption
P = [
 ('Fri 8 Jan 2027', 'india-travel-passport', 'Quick game: how many places in India have you actually been to? Stamp them and watch your map light up. Beat my count!', 'How much of India have you seen?\n\nStamp the places you know and watch your map light up:', 'The school trip, the cousin’s wedding, that monsoon drive. You have travelled more than you think. Stamp it and see.'),
 ('Fri 15 Jan 2027', 'trip-ideas-across-india', 'Due a break? Where to? Some routes to borrow and places to fall for.', 'Due a break. Where to?\n\nRoutes to borrow and cities to fall for:', 'Skip the “you decide” loop. Pick a route or a city and start dreaming.'),
 ('Fri 22 Jan 2027', 'plan-a-trip-day-by-day', '“We should go sometime.” Here is how to give that trip a Day 1. Plan it and drop it in the family group.', 'That trip you keep talking about? Give it days:', 'From “sometime” to Day 1, Day 2, Day 3.'),
 ('Fri 5 Feb 2027', 'travel-bucket-list-quests', 'How many of the 12 Jyotirlingas have you visited? Or Rajasthan’s forts? Count yours.', 'A bucket list you can actually finish.\n\n12 Jyotirlingas, Char Dham, forts, toy trains:', 'Jyotirlingas, forts, toy trains, coasts. Count what you have done and plan the rest.'),
 ('Fri 19 Feb 2027', 'before-you-go-temples-monuments', 'Going to Tirupati, Kashi, Kedarnath or the Taj? Read this before you go. Booking, dress and ID notes with sources.', 'Know this before you reach the gate.\n\nBooking, dress and entry notes, with sources:', 'A few minutes now saves a long face at the counter.'),
 ('Fri 5 Mar 2027', 'offline-trip-companion', 'Holiday plan, tickets and maps in one place, even without network. Useful on the ghats!', 'No signal on the ghat road? Your trip is still with you:', 'Look out of the window. Your plan and tickets are already in your pocket.'),
 ('Fri 19 Mar 2027', 'travel-memories', 'Before summer holidays: an easy way to keep the story of a trip, not just 800 photos.', 'The photos are somewhere. The story deserves better:', 'Photos, stop by stop, turned into a memory book.'),
 ('Fri 2 Apr 2027', '', 'Summer holiday planning time. Everything in one place: ideas, plans, what to know, memories.', 'Where to next?\n\nDream it, plan it, live it, remember it:', 'Summer holidays are coming. Where to next?'),
]
out = ['# KYT social posts', '', 'Post only after the guide pages are live. Each link carries `?src=` so the visit counter shows which channel brought travellers.',
       'The picture appears by itself from the page on WhatsApp, X and LinkedIn. For Instagram, upload `guides/img/<page>.jpg` yourself.',
       'Check holiday dates and each place’s rules again in the week you post.', '']
for date, slug, wa, x, other in P:
    url = BASE + (slug + '.html' if slug else '')
    assert len(x) + 24 <= 280, slug
    out += [f'## {date}: {slug or "all guides"}', '', '**WhatsApp**', '```', f'{wa}\n{url}?src=whatsapp', '```',
            '**X**', '```', f'{x}\n{url}?src=x', '```', '**LinkedIn**', '```', f'{other}\n\n{url}?src=linkedin', '```',
            '**Instagram** (link in bio)', '```', other, '```', '']
open(os.path.join(ROOT, 'docs/social-posts.md'), 'w', encoding='utf-8').write('\n'.join(out))
print('ok')
