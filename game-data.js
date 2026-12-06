/**
 * game-data.js — the one place levels, enemies and challenges live.
 * Fixes B2 (desync/out-of-range) by making them a single structure.
 * Each challenge uses a STRUCTURED goal the grader can check, not a string.
 */
export const GAME_DATA = {
  chapters: [
    {
      id: 'ch1',
      title: 'Chapter I: CSS Foundations',
      bg: 'assets/background/f9cf59e3-aad4-4ed9-9372-81420baab176.png',
      stages: [
        {
          id: 's1-1',
          topic: 'flexbox-centering',
          enemy: {
            name: 'Box Model Beast', hp: 4, sprite: 'assets/enimies/3d3fea87-af77-45b0-9488-32adaa22e8f7.png',
            heart: '💜', speech: { intro: 'Your layout will collapse!', hit: 'Perfect specificity!', ouch: 'That style hurts!' }
          },
          xp: 100,
          challenge: {
            task: 'Center the magical ruby both horizontally and vertically.',
            // STRUCTURED GOAL: each entry is {prop, equals|oneOf|satisfies}
            goal: [
              { prop: 'display', equals: 'flex' },
              { prop: 'justify-content', equals: 'center' },
              { prop: 'align-items', equals: 'center' }
            ],
            hints: [
              'The container needs to become a flex container first.',
              'justify-content handles the horizontal axis; align-items the vertical.',
              'Try: display: flex; justify-content: center; align-items: center;'
            ],
            explain: 'Flexbox centers along two axes: `justify-content` on the main axis (horizontal by default) and `align-items` on the cross axis (vertical).',
            chips: ['display: flex;', 'justify-content: center;', 'align-items: center;', 'flex-direction: column;']
          }
        },
        {
          id: 's1-2',
          topic: 'flexbox-distribution',
          enemy: {
            name: 'Flexbox Fiend', hp: 4, sprite: 'assets/enimies/5c26c4a8-58b4-423d-8e37-92ce1ad1f296.png',
            heart: '💛', speech: { intro: 'Can you align under pressure?', hit: 'Impeccable alignment!', ouch: 'My flex lines break!' }
          },
          xp: 150,
          challenge: {
            task: 'Spread the three orbs with maximum space between them, vertically centered.',
            goal: [
              { prop: 'display', equals: 'flex' },
              { prop: 'justify-content', equals: 'space-between' },
              { prop: 'align-items', equals: 'center' }
            ],
            hints: [
              'Flex container again, but a different justify-content value.',
              'space-between pushes the first and last item to the edges.',
              'Try: display: flex; justify-content: space-between; align-items: center;'
            ],
            explain: '`space-between` places the first item at the start, the last at the end, and distributes remaining space evenly between the rest.',
            chips: ['display: flex;', 'justify-content: space-between;', 'align-items: center;']
          }
        },
        {
          id: 's1-boss',
          topic: 'borders-radius',
          enemy: {
            name: 'The Cascade Titan', hp: 6, sprite: 'assets/enimies/boss.png', isBoss: true,
            heart: '🧡', speech: { intro: '!important is child\u2019s play to me!', hit: 'My rules are overridden!', ouch: 'A true cascade counter!' }
          },
          xp: 300,
          challenge: {
            task: 'Forge a circular golden shield: round it fully and give it a 3px gold border.',
            goal: [
              { prop: 'border-radius', satisfies: 'fullRound' },      // 50% or >=9999px
              { prop: 'border', satisfies: { border: { width: '3px', style: 'solid', color: 'gold' } } }
            ],
            hints: [
              'A circle needs the corners fully rounded.',
              'border shorthand is width style color, in any order the browser accepts.',
              'Try: border-radius: 50%; border: 3px solid gold;'
            ],
            explain: '`border-radius: 50%` turns a square into a circle. The `border` shorthand sets width, style and color together — `gold`, `#ffd700` and `rgb(255,215,0)` are the same color.',
            chips: ['border-radius: 50%;', 'border: 3px solid gold;', 'box-shadow: 0 0 10px gold;']
          }
        }
      ]
    }
  ]
};

/** Flatten to an ordered stage list so navigation never indexes out of range (fixes B2). */
export function getStages() {
  return GAME_DATA.chapters.flatMap(ch =>
    ch.stages.map(st => ({ ...st, chapterId: ch.id, chapterTitle: ch.title, bg: ch.bg }))
  );
}
