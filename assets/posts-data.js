/* =========================================================
   GUIDES LIST: the data behind the RSS feed (feed.xml), the sitemap dates and the
   page date in each guide's search-engine preview. No page reads it directly.
   Easiest way to add a guide: write a draft and run scripts/new-post.py (it edits this file).
   topic is one of: pi, retro, print3d, ai, computer, crypto, safe   (the seven topics, each with a page in guides/)
   updated is optional: the date shown as "Updated ..." when it differs from date.
   Guide rows on the topic pages (guides/pi.html and so on) are written by hand.
   ========================================================= */
window.DB_POSTS = [
  {
    slug: 'home-server-setup',
    title: 'Set up your home server',
    date: '2026-10-26',
    topic: 'pi',
    excerpt: 'Set up a Raspberry Pi as a home server, step by step: put the system on the card, install OpenMediaVault, add your drive, and add Docker so you can run apps like Pi-hole and Jellyfin.'
  },
  {
    slug: '3d-printing-beginners',
    title: '3D printing for beginners',
    date: '2026-10-26',
    topic: 'print3d',
    excerpt: 'What a 3D printer does, what you need to start, where to find things to print, and how to do your first print, step by step.'
  },
  {
    slug: 'home-backups',
    title: 'Back up your home server',
    date: '2026-10-26',
    topic: 'pi',
    excerpt: 'A plain way to keep a second copy of your home server\'s files on a schedule, plus one copy away from home, and how to check it works.'
  },
  {
    slug: 'home-assistant',
    title: 'Home Assistant: a smart home without the cloud',
    date: '2026-10-26',
    topic: 'pi',
    excerpt: 'Set up Home Assistant on its own Raspberry Pi, make your first login, add a device and build a first automation, all running at home.'
  },
  {
    slug: 'immich',
    title: 'Immich: your own photo backup',
    date: '2026-10-26',
    topic: 'pi',
    excerpt: 'Back up the photos on your phone to your own home server with Immich, and browse them in an app or on the web, using Immich\'s official files.'
  },
  {
    slug: 'jellyfin',
    title: 'Jellyfin: your own movies and shows',
    date: '2026-10-26',
    topic: 'pi',
    excerpt: 'Put your own videos on your home server and play them on your TV, phone or computer with Jellyfin, using one copy-and-paste file.'
  },
  {
    slug: 'navidrome',
    title: 'Navidrome: your own music server',
    date: '2026-10-26',
    topic: 'pi',
    excerpt: 'Put the music you own on your home server and play it on your phone, laptop or TV with Navidrome, using one copy-and-paste file.'
  },
  {
    slug: 'pi-hole',
    title: 'Pi-hole: block ads for the whole house',
    date: '2026-10-26',
    topic: 'pi',
    excerpt: 'Set up Pi-hole on your home server so every phone, TV and computer in the house skips most ads and trackers, using one copy-and-paste file.'
  },
  {
    slug: 'home-server-basics',
    title: 'What a home server is',
    date: '2026-10-26',
    topic: 'pi',
    excerpt: 'What a home server is, what it can do for you, what you need to get started, and the plan. The first of eight step-by-step guides to running your own music, movies, photos and ad blocker at home.'
  },
  {
    slug: 'pi5-homelab',
    title: 'My Pi5 homelab: the apps I actually run (and what broke)',
    date: '2026-10-07',
    topic: 'pi',
    excerpt: 'A Raspberry Pi 5 and two USB drives now serve music, movies, photos, old-school TV channels and ad blocking to every device in the house. Here\'s what runs on it, how I add apps, and the mistakes along the way.'
  },
  {
    slug: 'ai-tokens-explained',
    title: 'AI tokens explained, and 10 prompt habits that save them',
    date: '2026-10-07',
    topic: 'ai',
    excerpt: 'What a token is, why long chats use up your limit faster and faster, and the habits that stretch it.'
  }
  // , { slug: 'pi5-omv-setup', title: '...', date: 'YYYY-MM-DD', topic: 'pi', excerpt: '...' }
];
