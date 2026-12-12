(() => {
  const grid = document.getElementById('cloneVideoGrid')
  if (!grid) return

  const videos = [
    { id: 'n2RNcPRtAiY', title: 'Talking Tech and AI with Google CEO Sundar Pichai!', channel: 'Marques Brownlee', avatar: 'MKB', duration: '14:20' },
    { id: 'mP0RAo9SKZk', title: 'Try Not to Laugh Challenge #9', channel: 'Markiplier', avatar: 'M', duration: '8:22' },
    { id: 'FgjPQQeTh1w', title: 'Crazy Tik Toks Taken Moments Before DISASTER', channel: 'SSSniperWolf', avatar: 'SS', duration: '9:13' },
    { id: '094y1Z2wpJg', title: 'The Simplest Math Problem No One Can Solve - Collatz Conjecture', channel: 'Veritasium', avatar: 'V', duration: '22:09' },
    { id: '86CQq3pKSUw', title: "Kadane's Algorithm to Maximum Sum Subarray Problem", channel: 'CS Dojo', avatar: 'CS', duration: '11:17' },
    { id: 'yXWw0_UfSFg', title: "Anything You Can Fit In The Circle I'll Pay For", channel: 'MrBeast', avatar: 'MB', duration: '19:59' },
    { id: 'fNVa1qMbF9Y', title: "Why Planes Don't Fly Over Tibet", channel: 'RealLifeLore', avatar: 'RL', duration: '10:13' },
    { id: 'lFm4EM1juls', title: "Inside The World's Biggest Passenger Plane", channel: 'Tech Vision', avatar: 'TV', duration: '7:12' },
    { id: 'ixmxOlcrlUc', title: 'The SECRET to Super Human STRENGTH', channel: 'ThenX', avatar: 'TX', duration: '13:17' },
    { id: 'R2vXbFp5C9o', title: "How The World's Largest Cruise Ship Makes 30,000 Meals Every Day", channel: 'Business Insider', avatar: 'BI', duration: '7:53' },
    { id: '0nZuYyXET3s', title: "Dubai's Crazy Underwater Train and Other Things #Only in Dubai", channel: 'Destination Tips', avatar: 'DT', duration: '4:10' },
    { id: '9iMGFqMmUFs', title: "What would happen if you didn’t drink water? - Mia Nacamulli", channel: 'TED-Ed', avatar: 'TED', duration: '4:51' },
  ]

  const makeElement = (tag, className, text) => {
    const element = document.createElement(tag)
    if (className) element.className = className
    if (text) element.textContent = text
    return element
  }

  const cards = videos.map((video) => {
    const card = makeElement('button', 'clone-video')
    card.type = 'button'
    card.dataset.category = 'all'
    card.dataset.search = `${video.title} ${video.channel}`
    card.dataset.videoId = video.id
    card.dataset.videoTitle = video.title

    const thumbnail = makeElement('span', 'clone-thumbnail')
    const image = makeElement('img')
    image.src = `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`
    image.alt = ''
    image.loading = 'lazy'
    image.decoding = 'async'
    const duration = makeElement('span', 'clone-video-time', video.duration)
    duration.setAttribute('aria-label', `Video duration ${video.duration}`)
    const playMark = makeElement('span', 'clone-play-mark', '▶')
    playMark.setAttribute('aria-hidden', 'true')
    thumbnail.append(image, duration, playMark)

    const metadata = makeElement('span', 'clone-video-meta')
    const avatar = makeElement('span', 'clone-avatar', video.avatar)
    avatar.setAttribute('aria-hidden', 'true')
    const copy = makeElement('span', 'clone-video-copy')
    copy.append(makeElement('strong', '', video.title), makeElement('small', '', video.channel))
    metadata.append(avatar, copy)
    card.append(thumbnail, metadata)
    return card
  })

  grid.replaceChildren(...cards)
  window.setCloneCategory('all', document.querySelector('.clone-nav.active'))
})()
