/* =========================================================
   CHECK YOURSELF: the three-question quizzes on the topic pages (guides/pi.html and so on; one per topic that has one).
   Links are written from the site root (like posts/x.html); the quiz adds the ../ in front, because the topic pages sit in the guides folder.
   Every question is about something its guide says outright, and links back to that part of the guide.
   To change one: edit the text here. a = the number of the right option, counting from 0.
   The quizzes (assets/quiz.js) keep nothing and send nothing anywhere.
   ========================================================= */
window.DB_QUIZ = {
  pi: [
    { q: 'Which power plug does a Raspberry Pi 5 need?',
      o: ['Any phone charger', 'The official 27W power supply', 'A laptop battery'], a: 1,
      why: 'A phone charger is not strong enough for a Pi 5. A weak plug causes random crashes that look like software problems.',
      href: 'raspberry-pi.html#accHead', more: 'Which Raspberry Pi?: Power, adaptors, HATs and cameras' },
    { q: 'What should you do before taking the power out of a Pi?',
      o: ['Shut it down from the menu first', 'Nothing, just pull the plug', 'Wait until it has cooled down'], a: 0,
      why: 'Pulling the power out can wreck the memory card, so shut it down from the menu first.',
      href: 'pi-beginners.html#mistakeHead', more: 'Raspberry Pi for beginners: Beginner mistakes to skip' },
    { q: 'What is the difference between a Raspberry Pi and a Pico?',
      o: ['A Pico is the faster one', 'They are the same thing with different names', 'A Pi is a full computer with a desktop. A Pico is a tiny chip board that runs one small program'], a: 2,
      why: 'A Pi runs Linux and can drive a screen. A Pico runs one small program, for lights, buttons and sensors.',
      href: 'pi-beginners.html#basicsHead', more: 'Raspberry Pi for beginners: Three quick questions' }
  ],
  computer: [
    { q: 'What is a "live USB"?',
      o: ['A USB stick that backs up your files every night', 'A USB stick you start your computer from, to try Linux without changing anything on your drive', 'A USB stick that makes your computer faster'], a: 1,
      why: 'Your computer starts up from the stick instead of its own drive, so Windows and your files stay exactly as they are. Take the stick out, restart, and you are back to normal.',
      href: 'why-linux.html#tryHead', more: 'Why I use Linux: Try it without wiping anything' },
    { q: 'Does switching to Linux protect you from scam messages?',
      o: ['Yes, scam messages cannot reach Linux', 'No, a fake website or scam message works just as well on Linux as anywhere else', 'Only if you use the Xfce version'], a: 1,
      why: 'Fewer scams and viruses are aimed at Linux, but a fake website or a scam message works on any computer. Stay as careful as you would anywhere.',
      href: 'why-linux.html#honestHead', more: 'Why I use Linux: To be fair about it' },
    { q: 'Which version of Linux Mint is the one to grab for an older computer?',
      o: ['The Xfce version', 'The Cinnamon version', 'There is no version for older computers'], a: 0,
      why: 'The Which Linux? picker suggests the Cinnamon version for most computers, and the Xfce version for older ones.',
      href: 'tools/which-linux.html', more: 'Which Linux should you try?' }
  ],
  ai: [
    { q: 'What matters most when you run an AI model on your own computer?',
      o: ['Screen size', 'How fast your internet is', 'Memory: the whole model has to fit in it'], a: 2,
      why: 'The model has to fit in memory (RAM), with room left over for your computer to keep running.',
      href: 'ai-for-beginners.html#how-much-computer', more: 'AI for beginners: How much computer do you need?' },
    { q: 'In the engine and car picture, what is the "harness"?',
      o: ['The engine', 'The car: the program wrapped around the model that lets it do useful things', 'The road'], a: 1,
      why: 'The model is the engine. The harness is the car around it: it remembers your chat, reads files, searches the web or carries out steps.',
      href: 'ai-for-beginners.html#ai-harness', more: 'AI for beginners: What\'s an AI harness?' },
    { q: 'Should you paste passwords or bank details into an AI chat?',
      o: ['Yes, if the answer needs them', 'No, never, into any AI', 'Only if you delete the chat afterwards'], a: 1,
      why: 'Never paste passwords or bank details into any AI.',
      href: 'ai-for-beginners.html#the-rule', more: 'AI for beginners: The rule' }
  ]
};
