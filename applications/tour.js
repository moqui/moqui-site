// The HTML is a complete tour with inline links to the original captures.
const reader = document.querySelector('#reader');
const stories = [...document.querySelectorAll('.walk')].map((walk) => ({
  walk,
  steps: [...walk.querySelectorAll('li')].map((item) => ({
    item,
    title: item.querySelector('h3').textContent,
    link: item.querySelector('a'),
    image: item.querySelector('img'),
  })),
}));
const screens = stories.flatMap((story) => story.steps);
const showScreen = setupReader(reader, screens);

// Wide layouts share one sticky picture per chapter. The step under the
// reading line selects the picture, or a reader can choose a step directly.
const wide = matchMedia('(min-width: 961px) and (min-height: 560px)');
function selectStep(story, step) {
  if (step === story.active) return;
  story.active = step;
  for (const entry of story.steps) {
    entry.item.classList.toggle('current', entry === step);
    entry.button?.setAttribute('aria-pressed', String(entry === step));
  }
  const image = story.monitor.querySelector('img');
  image.src = step.link.href;
  image.alt = step.image.alt;
  story.monitor.querySelector('.title').textContent = step.title;
  story.monitor.setAttribute('aria-label', t('Enlarge screenshot: {title}', { title: step.title }));
  story.monitor.setAttribute('aria-description', step.image.alt);
}

function followStory(story) {
  const box = story.walk.getBoundingClientRect();
  if (box.bottom < 0 || box.top > innerHeight) {
    story.manual = false;
    return;
  }
  const line = Math.min(innerHeight * 0.42, 360);
  const step = story.steps.find(({ item }) => item.getBoundingClientRect().bottom > line)
    || story.steps.at(-1);
  // Moving back toward the picture shouldn't undo a deliberate selection.
  // Resume following once the chosen paragraph reaches the line or leaves view.
  if (story.manual) {
    const active = story.active.item.getBoundingClientRect();
    if (step !== story.active && active.bottom > 0 && active.top < innerHeight) return;
    story.manual = false;
  }
  selectStep(story, step);
}

function setLayout() {
  for (const story of stories) {
    const { walk, steps } = story;
    walk.classList.toggle('enhanced', wide.matches);
    if (!wide.matches) {
      story.monitor?.remove();
      story.active = null;
      story.manual = false;
      for (const step of steps) {
        step.item.classList.remove('current');
        step.item.querySelector('h3').textContent = step.title;
      }
      continue;
    }
    const monitor = document.createElement('button');
    monitor.type = 'button';
    monitor.className = 'monitor';
    monitor.innerHTML = '<span class="bar"><span class="title"></span><span></span></span><img loading="lazy" alt="">';
    monitor.querySelector('.title + span').textContent = t('Enlarge ↗');
    monitor.onclick = () => showScreen(screens.indexOf(story.active));
    story.monitor = monitor;
    walk.append(monitor);
    if (steps.length > 1) {
      for (const step of steps) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = step.title;
        button.onclick = () => {
          story.manual = true;
          selectStep(story, step);
        };
        step.button = button;
        step.item.querySelector('h3').replaceChildren(button);
      }
    }
    selectStep(story, steps[0]);
    followStory(story);
  }
}

const outline = document.querySelector('.outline');
const chapters = [...outline.querySelectorAll('a:not([href="#top"])')].map((link) => ({
  link,
  section: document.querySelector(link.hash),
}));
let currentChapter;

function updateTour() {
  if (reader.open) return;
  const height = outline.offsetHeight;
  const visible = chapters[0].section.getBoundingClientRect().top <= height + 1;
  outline.classList.toggle('visible', visible);
  if (visible) {
    // A short final chapter can reach the bottom before it reaches the header.
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
    const chapter = atEnd ? chapters.at(-1) : chapters.findLast(
      ({ section }) => section.getBoundingClientRect().top <= height + innerHeight * 0.2,
    );
    if (chapter !== currentChapter) {
      currentChapter?.link.removeAttribute('aria-current');
      chapter.link.setAttribute('aria-current', 'location');
      currentChapter = chapter;
    }
  }
  if (wide.matches) stories.forEach(followStory);
}

wide.addEventListener('change', setLayout);
setLayout();
updateTour();
window.addEventListener('scroll', updateTour, { passive: true });
window.addEventListener('resize', updateTour);
