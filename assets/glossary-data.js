/* =========================================================
   GLOSSARY — plain-English explanations for newbies.
   Add a term: copy a line, keep it short, no jargon in the answer.
   cat: 'AI' | 'Linux' | 'Homelab' | 'Privacy' | 'Money'  (a new group also needs adding to CATS in glossary.js and a .gl-<name> colour in site.css)
   eg (optional): a real-world example or "think of it like…"
   ========================================================= */
window.DB_GLOSSARY = [
  // ---------- AI ----------
  { term: 'AI model', cat: 'AI', def: 'The trained “brain” behind an AI tool. Claude, GPT and Gemini are all models. The app you chat in is just the front door to one.', eg: 'Same model, different apps: the Claude website and a coding tool can both use the same Claude model.' },
  { term: 'LLM (large language model)', cat: 'AI', def: 'The kind of AI that chatbots use. It learned from a huge amount of writing, and it answers by guessing which words should come next, very, very well.' },
  { term: 'Chatbot', cat: 'AI', def: 'An app where you talk to an AI model by typing messages back and forth.' },
  { term: 'AI companion', cat: 'AI', def: 'A chatbot app made to feel like a friend. It has its own name and personality, remembers you and chats about anything. That’s different from a helper you ask for answers. Australia’s eSafety Commissioner says these apps are not designed for children.' },
  { term: 'Prompt', cat: 'AI', def: 'What you type to the AI: your question, your instructions and any extra details. A clearer prompt gets a better answer.', eg: 'Bad: "help with my site". Good: "My footer links break on /posts/ pages. Here’s the HTML. Show only the lines to change."' },
  { term: 'Token', cat: 'AI', def: 'The small chunks of text an AI reads and writes in, roughly three-quarters of a word each. Usage limits and prices are counted in tokens.' },
  { term: 'Context window', cat: 'AI', def: 'How much the AI can keep in mind at once: your messages, its replies and any files. Fill it up and the oldest bits get squeezed out.', eg: 'Why a really long chat starts "forgetting" what you said at the start.' },
  { term: 'Hallucination', cat: 'AI', def: 'When an AI states something made-up as if it were true. It isn’t lying on purpose: it’s guessing words that sound right. Always check important facts.' },
  { term: 'Agent', cat: 'AI', def: 'An AI that doesn’t just answer, it does things for you, like editing files or searching the web. It checks the result and keeps going until the job’s done.', eg: 'Chatbot: tells you how to rename 200 files. Agent: renames them.' },
  { term: 'Tool use', cat: 'AI', def: 'When an AI is allowed to use outside helpers (a calculator, web search, your files) instead of guessing. It’s what turns a chatbot into an agent.' },
  { term: 'API', cat: 'AI', def: 'A way for one program to talk to another. Instead of you typing in a chat window, a program sends the message and gets the answer back. (The letters stand for Application Programming Interface.)', eg: 'Like a restaurant’s takeaway window: you don’t go in the kitchen, you just order and collect.' },
  { term: 'API key', cat: 'AI', def: 'A long secret password that lets a program use an API, and bills your account. Treat it like a bank card: never share it or post it online.' },
  { term: 'MCP (Model Context Protocol)', cat: 'AI', def: 'A standard way to connect AI tools to other apps and files, so the AI can read them and use them.', eg: 'Like USB for AI: one plug shape, lots of devices.', link: 'ai-for-beginners.html' },
  { term: 'Fine-tuning', cat: 'AI', def: 'Extra training that makes an existing AI model better at one particular job or style.' },
  { term: 'AI harness', cat: 'AI', def: 'The app or program wrapped around an AI model that lets it do useful things, like remember your chat, read files or carry out steps. The model is the engine, the harness is the car.', link: 'ai-for-beginners.html' },
  { term: 'Local / open-weight model', cat: 'AI', def: 'An AI model you download and run on your own computer, so nothing leaves your house. It’s usually smaller and less clever than the big online ones, and needs a fairly powerful computer.', link: 'ai-for-beginners.html' },
  { term: 'Vibe coding', cat: 'AI', def: 'Building software by telling an AI what you want and letting it write the code. Fun and fast, but check what it built before you trust it with anything important.' },

  // ---------- Linux ----------
  { term: 'Linux', cat: 'Linux', def: 'A free operating system (the main program that runs a computer, like Windows or macOS). It runs most of the internet’s servers and Android phones, and you can put it on your own laptop too.' },
  { term: 'Distro', cat: 'Linux', def: 'Short for distribution: a ready-to-install version of Linux with its own look and apps. Mint, Ubuntu MATE, Debian and Fedora are all distros.', link: 'tools/which-linux.html' },
  { term: 'Desktop environment', cat: 'Linux', def: 'The look and feel of a Linux computer: the taskbar, menus and windows. MATE, Cinnamon, GNOME and KDE are popular ones.' },
  { term: 'Terminal', cat: 'Linux', def: 'A text window where you type commands instead of clicking. It looks scary, but in practice it’s mostly copy and paste.' },
  { term: 'sudo', cat: 'Linux', def: 'Goes in front of a command to run it as the admin. It will ask for your password. Only use it when a guide tells you to, and you trust the guide.' },
  { term: 'Package manager', cat: 'Linux', def: 'Linux’s built-in app store and updater. One command installs or updates software safely.', eg: 'sudo apt install vlc' },
  { term: 'Live USB', cat: 'Linux', def: 'Linux on a USB stick that you can start up and try without changing anything on your computer. Nothing changes until you click Install.' },
  { term: 'SSH', cat: 'Linux', def: 'A safe way to control another computer from yours over the network, like running your Raspberry Pi from your laptop.' },

  // ---------- Homelab ----------
  { term: 'HAT', cat: 'Homelab', def: 'An add-on board that sits on top of a Raspberry Pi and gives it a new skill: a fast SSD drive, better sound, sensors, or power through the network cable.', link: 'raspberry-pi.html' },
  { term: 'Homelab', cat: 'Homelab', def: 'Computers at home that run things for you: a media server, photo backup, an ad blocker. A playground for learning, and a way to ditch subscriptions.' },
  { term: 'Self-hosting', cat: 'Homelab', def: 'Running an app on your own computer instead of paying a company to run it for you. You own your data, and you’re also the IT department.' },
  { term: 'RAM (memory)', cat: 'Homelab', def: 'Your computer’s short-term memory, used by whatever is running right now. More RAM means it can juggle more at once. Measured in GB, like 8 GB or 16 GB.', link: 'ai-for-beginners.html' },
  { term: 'SSD', cat: 'Homelab', def: 'A fast storage drive with no moving parts. It holds your files and programs, like a hard drive but much quicker and quieter.' },
  { term: 'Server', cat: 'Homelab', def: 'A computer whose job is to serve things to other devices, like music, files or web pages. A Raspberry Pi can be a server.' },
  { term: 'Raspberry Pi', cat: 'Homelab', def: 'A cheap, low-power computer about the size of a credit card. Brilliant for projects that stay on all the time.', link: 'raspberry-pi.html' },
  { term: 'Emulator', cat: 'Homelab', def: 'A program that makes one computer act like another, so a Raspberry Pi or a PC can play games made for an old console.', eg: 'Batocera is a ready-made system full of emulators for old consoles.', link: 'retro-batocera.html' },
  { term: 'ROM', cat: 'Homelab', def: 'A game file copied from an old cartridge or disc, which an emulator can play. Only use ROMs for games you own: copying games you don’t own breaks copyright law in Australia.', link: 'retro-batocera.html#games' },
  { term: 'NAS', cat: 'Homelab', def: 'A box full of drives that every device in the house can save to and read from. The letters stand for Network Attached Storage.' },
  { term: 'Docker', cat: 'Homelab', def: 'A way to run apps in neat sealed boxes called containers, each with everything it needs. You can install, update or delete one without messing up the others.' },
  { term: 'Container', cat: 'Homelab', def: 'One of those sealed boxes Docker runs: an app plus everything it needs, kept separate from everything else.' },
  { term: 'Docker Compose', cat: 'Homelab', def: 'A small text file that lists the apps you want and their settings, so you can start the whole lot in one go.' },
  { term: 'Port', cat: 'Homelab', def: 'A numbered door on a computer that one app listens at. Your media server might use door number 8096, for example.' },
  { term: 'Backup (3-2-1 rule)', cat: 'Homelab', def: 'Keep 3 copies of anything important, on 2 different kinds of storage, with 1 copy somewhere other than your house. Running your own server without backups is gambling.' },

  // ---------- Privacy ----------
  { term: 'Tracker', cat: 'Privacy', def: 'Hidden code in apps and websites that tells other companies what you do, usually so they can show you ads.' },
  { term: 'Cookie', cat: 'Privacy', def: 'A small file a website saves in your browser. Some are handy (keeping you logged in); others follow you around the web for ads.' },
  { term: 'VPN', cat: 'Privacy', def: 'Sends your internet traffic through a private tunnel to another computer. It hides what you do from your internet provider, but now you’re trusting the VPN company instead.' },
  { term: 'Encryption', cat: 'Privacy', def: 'Scrambling information so only someone with the right key can read it. The padlock in your browser’s address bar means your connection is scrambled this way.' },
  { term: 'Two-factor authentication (2FA)', cat: 'Privacy', def: 'Logging in needs your password plus a second thing, like a code from an app on your phone. It stops most account takeovers, so turn it on everywhere.' },
  { term: 'Password manager', cat: 'Privacy', def: 'An app that makes and remembers a different strong password for every site, so you only have to remember one.' },
  { term: 'Open source', cat: 'Privacy', def: 'Software whose code anyone can read, check and improve. It’s harder to hide nasty surprises in, and it’s often free.' },

  // ---------- Money ----------
  { term: 'Bitcoin', cat: 'Money', def: 'The first and biggest crypto coin, started in 2009. It’s digital money that no bank or government runs, and its price can swing a lot.' },
  { term: 'Altcoin', cat: 'Money', def: 'Any crypto coin that isn’t Bitcoin. There are millions of them, and most are newer, smaller and much more likely to fade away.' },
  { term: 'Rug pull', cat: 'Money', def: 'A crypto scam where the people behind a new coin hype it up, wait for others to buy in, then sell all of theirs and vanish. The price crashes to almost nothing.' },
  { term: 'Seed phrase', cat: 'Money', def: 'A list of 12 or 24 words that unlocks a crypto wallet. Whoever has the words owns everything in it, so never type them into a website or give them to anyone.' },
  { term: 'Blockchain', cat: 'Money', def: 'A shared record book of every crypto transaction, copied onto thousands of computers. New entries are added in groups called blocks and linked in a chain, so no one person can quietly change the past.' },
  { term: 'Crypto wallet', cat: 'Money', def: 'An app or small device that holds the secret keys to your crypto. Your coins live on the blockchain; the wallet is what proves they’re yours and lets you send them.' },
  { term: 'Exchange (crypto)', cat: 'Money', def: 'A website or app where you buy, sell and swap crypto, a bit like a shop for coins. Most exchanges hold your coins for you unless you move them out to your own wallet.' },
  { term: 'Bag holder', cat: 'Money', def: 'Someone left holding a coin after the hype has gone, waiting for a price that may never come back. From the saying “left holding the bag”.' },
  { term: 'Finfluencer', cat: 'Money', def: 'A “financial influencer”: someone who talks about money, investing or crypto on social media. Giving advice on what to buy takes a licence in Australia, and popular doesn’t mean trustworthy.' },
  { term: 'ASIC', cat: 'Money', def: 'The Australian Securities and Investments Commission. It’s the government body that watches over financial services, including who is allowed to give financial advice. It also runs the Moneysmart website.' },
  { term: 'Chargeback', cat: 'Money', def: 'When your bank tries to reverse a card payment because you didn’t get what you paid for. It isn’t guaranteed, so ask your bank quickly.' }
];
