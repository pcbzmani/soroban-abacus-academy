/* ==========================================================================
   Complete 8-Level, 24-Lesson Soroban Curriculum (Basics to Advanced)
   Each lesson includes:
   - Clear conceptual explanation & takeaways
   - Formula callout (for complement rules & advanced techniques)
   - Interactive step-by-step bead walkthroughs (with target bead highlights & finger cues)
   - Mastery check problems solved directly on the Soroban
   ========================================================================== */

(function () {
  const LEVELS = [
    {
      id: 1,
      tier: 'beginner',
      title: 'Foundations & Number Sense',
      description: 'Understand the 1:4 Japanese Soroban layout, proper two-finger technique, and reading any multi-digit number.',
      lessons: [
        {
          id: 'L1-1',
          number: 1,
          title: 'Anatomy of the Soroban',
          subtitle: 'Heaven beads, Earth beads, the reckoning bar, and unit dots.',
          rods: 5,
          explanation: `
            <p>A Japanese <strong>Soroban</strong> uses a clean <strong>1:4 layout</strong> on every vertical rod: <strong>1 Heaven bead</strong> above the horizontal reckoning bar (worth <strong>5</strong>) and <strong>4 Earth beads</strong> below the bar (worth <strong>1 each</strong>).</p>
            <p><strong>The Golden Rule:</strong> A bead only counts when it is pushed <em>against</em> the central reckoning bar. When all Heaven beads are up and all Earth beads are down, the abacus reads <strong>0</strong>.</p>
            <p>Look at the red dot on the rightmost column's bar — that is the <strong>unit dot (teiten)</strong> marking the <strong>Ones (1s)</strong> column. Additional dots appear every 3 rods (Thousands, Millions) so your eyes can read large numbers instantly.</p>
          `,
          fingerTip: 'Finger Rule: Always push lower Earth beads UP with your right Thumb, and push them DOWN (or move the upper Heaven bead) with your right Index finger.',
          takeaways: [
            'Upper Heaven bead = 5 (counts when pushed DOWN to the bar).',
            'Lower Earth beads = 1 each (count when pushed UP to the bar).',
            'Red unit dot marks the Ones column.',
            'Click Reset (or sweep your index finger across the bar on a physical Soroban) to zero all beads.'
          ],
          steps: [
            {
              startValue: 0,
              targetValue: 1,
              finger: 'Thumb ↑',
              prompt: 'Push 1 Earth bead UP to the bar on the Ones column to make 1.',
              hint: 'Click the top lower bead on the rightmost rod (highlighted in terracotta).',
              targets: [{ rodFromRight: 0, type: 'earth', beadIndex: 0, dir: 'up' }]
            },
            {
              startValue: 1,
              targetValue: 5,
              finger: 'Index ↓',
              prompt: 'Now clear the 1 and pull the Heaven bead DOWN on the Ones column to make 5.',
              hint: 'Click the active Earth bead to push it down, then click the upper Heaven bead.',
              targets: [
                { rodFromRight: 0, type: 'earth', beadIndex: 0, dir: 'down' },
                { rodFromRight: 0, type: 'heaven', dir: 'down' }
              ]
            },
            {
              startValue: 5,
              targetValue: 0,
              finger: 'Index ↑',
              prompt: 'Clear the Soroban back to 0 by pushing the Heaven bead UP (or pressing Reset).',
              hint: 'Click the upper Heaven bead so it moves away from the reckoning bar.',
              targets: [{ rodFromRight: 0, type: 'heaven', dir: 'up' }]
            }
          ],
          quiz: [
            { prompt: 'Set 1 on the Soroban', start: 0, answer: 1, hint: 'Push 1 Earth bead up on the Ones rod.' },
            { prompt: 'Set 5 on the Soroban', start: 0, answer: 5, hint: 'Pull the upper Heaven bead down on the Ones rod.' },
            { prompt: 'Set 4 on the Soroban', start: 0, answer: 4, hint: 'Push all 4 Earth beads up on the Ones rod.' }
          ]
        },
        {
          id: 'L1-2',
          number: 2,
          title: 'Numbers 0–9 & Pinch Technique',
          subtitle: 'Form every single digit smoothly using Thumb, Index, and Pinch.',
          rods: 5,
          explanation: `
            <p>With 1 Heaven bead (5) and 4 Earth beads (1+1+1+1), a single Soroban rod cleanly represents every digit from <strong>0 to 9</strong>.</p>
            <p>Numbers <strong>1–4</strong> use only Earth beads. Number <strong>5</strong> uses only the Heaven bead. Numbers <strong>6, 7, 8, and 9</strong> combine the Heaven bead (5) plus 1, 2, 3, or 4 Earth beads.</p>
            <p>On a real Soroban, you form <strong>6, 7, 8, and 9 in one single pinch motion</strong>: your Index finger pulls 5 down at the exact same instant your Thumb pushes the Earth beads up!</p>
          `,
          formulas: {
            title: 'Single-Rod Combinations',
            items: ['6 = 5 + 1', '7 = 5 + 2', '8 = 5 + 3', '9 = 5 + 4']
          },
          fingerTip: 'Pinch Habit: For 6–9, practice imagining your thumb and index finger pinching together toward the reckoning bar simultaneously.',
          takeaways: [
            'Never count 1-2-3-4-5-6 one bead at a time — recognize 6 as "5 + 1" visually.',
            '7 is 5 + 2 beads; 8 is 5 + 3 beads; 9 is every bead touching the bar.',
            'Clearing 6–9 uses the reverse spread motion (Index pushes 5 up, Index sweeps Earth beads down).'
          ],
          steps: [
            {
              startValue: 0,
              targetValue: 6,
              finger: 'Pinch 🤏',
              prompt: 'Form the number 6 on the Ones rod (Heaven 5 + 1 Earth bead).',
              hint: 'Pull the Heaven bead down and push the top Earth bead up.',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 0, dir: 'up' }
              ]
            },
            {
              startValue: 0,
              targetValue: 8,
              finger: 'Pinch 🤏',
              prompt: 'Now set 8 on the Ones rod (Heaven 5 + 3 Earth beads).',
              hint: 'Click the Heaven bead and the 3rd Earth bead from the top.',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 2, dir: 'up' }
              ]
            },
            {
              startValue: 0,
              targetValue: 9,
              finger: 'Pinch 🤏',
              prompt: 'Set 9 — every bead on the Ones rod touching the reckoning bar.',
              hint: 'Pull Heaven bead down and click the bottom Earth bead to lift all 4.',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 3, dir: 'up' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Set 7 on the Soroban', start: 0, answer: 7, hint: '7 = Heaven (5) + 2 Earth beads.' },
            { prompt: 'Set 6 on the Soroban', start: 0, answer: 6, hint: '6 = Heaven (5) + 1 Earth bead.' },
            { prompt: 'Set 9 on the Soroban', start: 0, answer: 9, hint: 'All beads on the Ones column touch the bar.' },
            { prompt: 'Set 8 on the Soroban', start: 0, answer: 8, hint: '8 = Heaven (5) + 3 Earth beads.' }
          ]
        },
        {
          id: 'L1-3',
          number: 3,
          title: 'Multi-Digit Place Value (10–9,999)',
          subtitle: 'Reading and setting Tens, Hundreds, and Thousands left-to-right.',
          rods: 5,
          explanation: `
            <p>Each rod to the left is worth <strong>10 times more</strong>: Ones (1s), Tens (10s), Hundreds (100s), Thousands (1K), and Ten-Thousands (10K).</p>
            <p><strong>Crucial Soroban Rule:</strong> Unlike paper math (which works right-to-left), on a Soroban you ALWAYS set and read numbers <strong>LEFT-TO-RIGHT</strong> — just as you speak them! To set <strong>472</strong>, first set 4 on Hundreds, then 7 on Tens, then 2 on Ones.</p>
          `,
          fingerTip: 'Left-to-Right Flow: Say "four hundred — seventy — two" out loud as your hand glides smoothly from left to right.',
          takeaways: [
            'Always enter multi-digit numbers from the highest place value (left) to Ones (right).',
            'A zero digit simply means leaving that rod untouched (cleared).',
            'Use the unit dot on the 1K rod as a visual anchor for 4-digit numbers.'
          ],
          steps: [
            {
              startValue: 0,
              targetValue: 30,
              finger: 'Thumb ↑',
              prompt: 'First, set 30 by pushing 3 Earth beads up on the Tens (10s) rod.',
              hint: 'The Tens rod is immediately to the left of the Ones rod.',
              targets: [{ rodFromRight: 1, type: 'earth', beadIndex: 2, dir: 'up' }]
            },
            {
              startValue: 30,
              targetValue: 37,
              finger: 'Pinch 🤏',
              prompt: 'Now add 7 on the Ones rod to complete 37.',
              hint: 'Pull the Heaven bead down and push 2 Earth beads up on the 1s rod.',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 1, dir: 'up' }
              ]
            },
            {
              startValue: 0,
              targetValue: 504,
              finger: 'Index ↓ + Thumb ↑',
              prompt: 'Set 504: put 5 on Hundreds, skip Tens (0), and put 4 on Ones.',
              hint: 'Heaven bead down on 100s rod, leave 10s empty, 4 Earth beads up on 1s rod.',
              targets: [
                { rodFromRight: 2, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 3, dir: 'up' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Set 64 on the Soroban', start: 0, answer: 64, hint: '6 on the 10s rod, 4 on the 1s rod.' },
            { prompt: 'Set 209 on the Soroban', start: 0, answer: 209, hint: '2 on 100s, 0 on 10s, 9 on 1s.' },
            { prompt: 'Set 1,580 on the Soroban', start: 0, answer: 1580, hint: '1 on 1K, 5 on 100s, 8 on 10s, 0 on 1s.' }
          ]
        }
      ]
    },
    {
      id: 2,
      tier: 'beginner',
      title: 'Direct Addition & Subtraction',
      description: 'Add and subtract when enough beads are immediately available — no complement formulas needed yet.',
      lessons: [
        {
          id: 'L2-1',
          number: 4,
          title: 'Direct Single-Digit Addition',
          subtitle: 'Adding beads directly toward the reckoning bar.',
          rods: 5,
          explanation: `
            <p>Whenever the rod already has enough unused beads available, you perform <strong>Direct Addition</strong> — simply push the extra beads toward the bar.</p>
            <p>For example, starting from <strong>2</strong>, to add <strong>6</strong>, you have the Heaven bead (5) and 2 remaining Earth beads available — so pinch 5 down and 1 Earth bead up to reach <strong>8</strong>!</p>
          `,
          fingerTip: 'Watch the bar: Push beads UP with Thumb (1–4) and DOWN with Index (5). Keep your wrist relaxed and hovering slightly over the frame.',
          takeaways: [
            'Check if enough unused beads remain on the rod before applying any formula.',
            'Direct addition is fast and builds confidence for multi-step chains.',
            'Practice reading the new bead pattern immediately instead of counting.'
          ],
          steps: [
            {
              startValue: 2,
              targetValue: 4,
              finger: 'Thumb ↑',
              prompt: 'The Soroban shows 2. Add 2 directly to reach 4.',
              hint: 'Push 2 more Earth beads up on the Ones rod (click the 4th Earth bead).',
              targets: [{ rodFromRight: 0, type: 'earth', beadIndex: 3, dir: 'up' }]
            },
            {
              startValue: 4,
              targetValue: 9,
              finger: 'Index ↓',
              prompt: 'Now add 5 directly to 4 to reach 9.',
              hint: 'Pull the Heaven bead down on the Ones rod.',
              targets: [{ rodFromRight: 0, type: 'heaven', dir: 'down' }]
            },
            {
              startValue: 1,
              targetValue: 8,
              finger: 'Pinch 🤏',
              prompt: 'Starting from 1, add 7 directly (5 + 2) to reach 8.',
              hint: 'Pull Heaven (5) down and push 2 more Earth beads up.',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 2, dir: 'up' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Calculate 3 + 5', start: 3, answer: 8, hint: 'Start from 3 (already set) and pull the Heaven bead down.' },
            { prompt: 'Calculate 2 + 7', start: 2, answer: 9, hint: 'Add 5 (Heaven) and 2 more Earth beads.' },
            { prompt: 'Calculate 1 + 2 + 6', start: 0, answer: 9, hint: 'Set 1, push 2 more up (3), then pinch 6 (5 + 1).' }
          ]
        },
        {
          id: 'L2-2',
          number: 5,
          title: 'Direct Subtraction & Clearing',
          subtitle: 'Moving active beads away from the reckoning bar.',
          rods: 5,
          explanation: `
            <p><strong>Direct Subtraction</strong> is the mirror image of direct addition: move active beads <em>away</em> from the reckoning bar.</p>
            <p>Starting from <strong>8</strong> (5 + 3), subtracting <strong>6</strong> means pushing the Heaven bead UP (removing 5) and pushing 1 Earth bead DOWN (removing 1), leaving <strong>2</strong>.</p>
          `,
          fingerTip: 'Index Finger Sweep: Your Index finger handles ALL subtraction moves — pushing lower beads down and flicking the Heaven bead up.',
          takeaways: [
            'To subtract 1–4 directly, push that many active Earth beads downward.',
            'To subtract 5 directly, push the active Heaven bead upward.',
            'To subtract 6–9 directly, clear both the Heaven bead and the extra Earth beads.'
          ],
          steps: [
            {
              startValue: 9,
              targetValue: 6,
              finger: 'Index ↓',
              prompt: 'The Soroban shows 9. Subtract 3 directly to leave 6.',
              hint: 'Click the 2nd Earth bead from the top to drop the bottom 3 beads down.',
              targets: [{ rodFromRight: 0, type: 'earth', beadIndex: 1, dir: 'down' }]
            },
            {
              startValue: 6,
              targetValue: 1,
              finger: 'Index ↑',
              prompt: 'Now subtract 5 from 6 by pushing the Heaven bead UP.',
              hint: 'Click the Heaven bead on the Ones rod.',
              targets: [{ rodFromRight: 0, type: 'heaven', dir: 'up' }]
            },
            {
              startValue: 8,
              targetValue: 1,
              finger: 'Index ↑↓',
              prompt: 'Starting from 8, subtract 7 (5 + 2) directly to leave 1.',
              hint: 'Push Heaven bead UP and drop 2 Earth beads DOWN (leave only 1 Earth bead).',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'up' },
                { rodFromRight: 0, type: 'earth', beadIndex: 1, dir: 'down' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Calculate 9 − 4', start: 9, answer: 5, hint: 'Drop all 4 Earth beads down, leaving the 5 bead.' },
            { prompt: 'Calculate 8 − 6', start: 8, answer: 2, hint: 'Remove Heaven (5) and 1 Earth bead.' },
            { prompt: 'Calculate 7 − 5 + 2', start: 7, answer: 4, hint: 'Push 5 up (leaves 2), then push 2 Earth beads up.' }
          ]
        },
        {
          id: 'L2-3',
          number: 6,
          title: 'Two-Digit Direct Calculations',
          subtitle: 'Always calculate left-to-right: Tens first, then Ones.',
          rods: 5,
          explanation: `
            <p>When adding or subtracting multi-digit numbers like <strong>23 + 56</strong>, always work <strong>from left to right</strong>:</p>
            <p>1) Set <strong>23</strong> (2 on Tens, 3 on Ones).<br/>2) Add <strong>50</strong> on the Tens rod (2 → 7).<br/>3) Add <strong>6</strong> on the Ones rod (3 → 9). Answer: <strong>79</strong>!</p>
            <p>Left-to-right calculation is the secret behind fast mental math (Anzan) because it matches how you read and hear numbers.</p>
          `,
          fingerTip: 'Never jump right-to-left! Train your hand to glide from Tens → Ones on every single number.',
          takeaways: [
            'Add or subtract the highest column first, then move rightward.',
            'Each column works independently during direct calculations.',
            'Check your final beads visually before looking at the digit readout.'
          ],
          steps: [
            {
              startValue: 23,
              targetValue: 73,
              finger: 'Index ↓',
              prompt: 'Start from 23. To add 56, FIRST add 5 on the Tens rod (23 → 73).',
              hint: 'Pull the Heaven bead down on the 10s rod.',
              targets: [{ rodFromRight: 1, type: 'heaven', dir: 'down' }]
            },
            {
              startValue: 73,
              targetValue: 79,
              finger: 'Pinch 🤏',
              prompt: 'SECOND, add 6 on the Ones rod (73 → 79).',
              hint: 'Pull Heaven (5) down and push the 4th Earth bead up on the 1s rod.',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 3, dir: 'up' }
              ]
            },
            {
              startValue: 79,
              targetValue: 24,
              finger: 'Index ↑↓',
              prompt: 'Now subtract 55 from 79: remove 5 from Tens, then 5 from Ones.',
              hint: 'Push the Heaven bead UP on the 10s rod, then UP on the 1s rod.',
              targets: [
                { rodFromRight: 1, type: 'heaven', dir: 'up' },
                { rodFromRight: 0, type: 'heaven', dir: 'up' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Calculate 14 + 35', start: 14, answer: 49, hint: 'Add 3 on Tens (44), then 5 on Ones (49).' },
            { prompt: 'Calculate 87 − 62', start: 87, answer: 25, hint: 'Subtract 6 on Tens (27), then 2 on Ones (25).' },
            { prompt: 'Calculate 21 + 57 − 16', start: 21, answer: 62, hint: '21 + 57 = 78; then subtract 1 on Tens and 6 on Ones.' }
          ]
        }
      ]
    },
    {
      id: 3,
      tier: 'intermediate',
      title: 'Small Friends (5-Complement Rules)',
      description: 'Unlock the power of the Heaven bead when Earth beads run out using pairs that add to 5.',
      lessons: [
        {
          id: 'L3-1',
          number: 7,
          title: 'Small Friends Addition (+4, +3, +2, +1)',
          subtitle: 'When Earth beads run out, bring down 5 and subtract the Small Friend.',
          rods: 5,
          explanation: `
            <p>Suppose your rod shows <strong>3</strong> and you need to add <strong>4</strong>. Only 1 Earth bead is left — not enough! Look up: the <strong>Heaven bead (5)</strong> is waiting to help.</p>
            <p>Pairs that add up to 5 are called <strong>Small Friends</strong>: <strong>(4 &amp; 1)</strong> and <strong>(3 &amp; 2)</strong>.</p>
            <p>To add 4 when Earth beads aren't enough, add 5 and take away 4's Small Friend (1): <strong>+4 = +5 − 1</strong>. Starting from 3: pull 5 down and push 1 down → <strong>7</strong>!</p>
          `,
          formulas: {
            title: 'Small Friends Addition Formulas',
            items: ['+4 = +5 − 1', '+3 = +5 − 2', '+2 = +5 − 3', '+1 = +5 − 4']
          },
          fingerTip: 'Smooth Double-Down Motion: Both 5 and the subtracted Earth beads move DOWNWARD — your Index finger sweeps them down in one crisp rhythm!',
          takeaways: [
            'Small Friends always sum to 5: 4↔1 and 3↔2.',
            'Use Small Friends Addition when adding 1–4, Earth beads are insufficient, and Heaven (5) is still UP.',
            'Always add 5 FIRST, then subtract its friend.'
          ],
          steps: [
            {
              startValue: 3,
              targetValue: 7,
              finger: 'Index ↓ ↓',
              prompt: 'Solve 3 + 4 using Small Friends (+4 = +5 − 1).',
              hint: 'Pull Heaven (5) down, then push 1 Earth bead down (leaving 2 Earth beads). Result: 7.',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 2, dir: 'down' }
              ]
            },
            {
              startValue: 4,
              targetValue: 7,
              finger: 'Index ↓ ↓',
              prompt: 'Solve 4 + 3 using Small Friends (+3 = +5 − 2).',
              hint: 'Pull Heaven (5) down, then push 2 Earth beads down (leaving 2 Earth beads).',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 2, dir: 'down' }
              ]
            },
            {
              startValue: 4,
              targetValue: 5,
              finger: 'Index ↓ ↓',
              prompt: 'Solve 4 + 1 using Small Friends (+1 = +5 − 4).',
              hint: 'Pull Heaven (5) down and clear all 4 Earth beads down.',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 0, dir: 'down' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Calculate 2 + 4', start: 2, answer: 6, hint: '+4 = +5 − 1 (pull 5 down, push 1 Earth down).' },
            { prompt: 'Calculate 3 + 3', start: 3, answer: 6, hint: '+3 = +5 − 2 (pull 5 down, push 2 Earth down).' },
            { prompt: 'Calculate 4 + 2', start: 4, answer: 6, hint: '+2 = +5 − 3 (pull 5 down, push 3 Earth down).' },
            { prompt: 'Calculate 24 + 32', start: 24, answer: 56, hint: 'Tens: +3 = +5−2 (2→5). Ones: +2 = +5−3 (4→6).' }
          ]
        },
        {
          id: 'L3-2',
          number: 8,
          title: 'Small Friends Subtraction (−4, −3, −2, −1)',
          subtitle: 'When Earth beads are too few to subtract, push 5 up and add the Small Friend.',
          rods: 5,
          explanation: `
            <p>Suppose your rod shows <strong>6</strong> (5 + 1) and you need to subtract <strong>3</strong>. You only have 1 Earth bead active — not enough! Because the Heaven bead (5) is active, you can break it apart.</p>
            <p>To subtract 3, take away 5 and give back 3's Small Friend (2): <strong>−3 = −5 + 2</strong>. Push the Heaven bead UP and push 2 Earth beads UP → <strong>3</strong>!</p>
          `,
          formulas: {
            title: 'Small Friends Subtraction Formulas',
            items: ['−4 = −5 + 1', '−3 = −5 + 2', '−2 = −5 + 3', '−1 = −5 + 4']
          },
          fingerTip: 'Smooth Double-Up Motion: Your Thumb pushes the friend Earth beads UP while your Index flicks the Heaven bead UP!',
          takeaways: [
            'Small Friends Subtraction reverses addition: push 5 UP and add the friend.',
            'Memorize: −1 gives +4, −2 gives +3, −3 gives +2, −4 gives +1.',
            'Both moves go UPWARD on the rod.'
          ],
          steps: [
            {
              startValue: 6,
              targetValue: 3,
              finger: 'Thumb ↑ + Index ↑',
              prompt: 'Solve 6 − 3 using Small Friends (−3 = −5 + 2).',
              hint: 'Push Heaven (5) UP and lift 2 more Earth beads UP (total 3 Earth beads).',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'up' },
                { rodFromRight: 0, type: 'earth', beadIndex: 2, dir: 'up' }
              ]
            },
            {
              startValue: 5,
              targetValue: 1,
              finger: 'Thumb ↑ + Index ↑',
              prompt: 'Solve 5 − 4 using Small Friends (−4 = −5 + 1).',
              hint: 'Push Heaven (5) UP and lift 1 Earth bead UP.',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'up' },
                { rodFromRight: 0, type: 'earth', beadIndex: 0, dir: 'up' }
              ]
            },
            {
              startValue: 5,
              targetValue: 4,
              finger: 'Thumb ↑ + Index ↑',
              prompt: 'Solve 5 − 1 using Small Friends (−1 = −5 + 4).',
              hint: 'Push Heaven (5) UP and lift all 4 Earth beads UP.',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'up' },
                { rodFromRight: 0, type: 'earth', beadIndex: 3, dir: 'up' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Calculate 7 − 4', start: 7, answer: 3, hint: '−4 = −5 + 1.' },
            { prompt: 'Calculate 6 − 2', start: 6, answer: 4, hint: '−2 = −5 + 3.' },
            { prompt: 'Calculate 5 − 3', start: 5, answer: 2, hint: '−3 = −5 + 2.' },
            { prompt: 'Calculate 65 − 24', start: 65, answer: 41, hint: 'Tens: 6−2 = −5+3 (4). Ones: 5−4 = −5+1 (1).' }
          ]
        },
        {
          id: 'L3-3',
          number: 9,
          title: 'Small Friends Fluency Mix',
          subtitle: 'Chain addition and subtraction smoothly across two-digit numbers.',
          rods: 5,
          explanation: `
            <p>Real fluency happens when you stop pausing to recite formulas and let your fingers recognize the bead pattern automatically.</p>
            <p>In this lesson, you will chain direct moves with Small Friends Addition and Subtraction on two-digit numbers. Keep working <strong>left-to-right</strong> on every number!</p>
          `,
          formulas: {
            title: 'Quick Decision Check',
            items: ['Need more 1s? → +5 − friend', 'Need fewer 1s? → −5 + friend']
          },
          fingerTip: 'Pause-free rhythm: Try to finish each column in one fluid motion before moving to the next rod.',
          takeaways: [
            'Check if direct movement is possible first.',
            'If blocked by the 4-bead limit (and 5 is free), use +5 − friend.',
            'If blocked by 0–3 active Earth beads (and 5 is active), use −5 + friend.'
          ],
          steps: [
            {
              startValue: 34,
              targetValue: 54,
              finger: 'Index ↓ ↓',
              prompt: 'Chain: 34 + 23 − 14. Step 1: Add 20 on Tens (+2 = +5 − 3).',
              hint: 'On the 10s rod: pull 5 down and push 3 Earth beads down.',
              targets: [
                { rodFromRight: 1, type: 'heaven', dir: 'down' },
                { rodFromRight: 1, type: 'earth', beadIndex: 0, dir: 'down' }
              ]
            },
            {
              startValue: 54,
              targetValue: 57,
              finger: 'Index ↓ ↓',
              prompt: 'Step 2: Add 3 on Ones (+3 = +5 − 2) to get 57.',
              hint: 'On the 1s rod: pull 5 down and drop 2 Earth beads (leaving 2 Earth beads).',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 2, dir: 'down' }
              ]
            },
            {
              startValue: 57,
              targetValue: 43,
              finger: 'Thumb ↑ + Index ↑',
              prompt: 'Step 3: Subtract 14 (Tens: −1 = −5+4; Ones: −4 = −5+1) → 43!',
              hint: 'On 10s: push 5 up, lift 4 up. On 1s: push 5 up, lift 1 more up (total 3).',
              targets: [
                { rodFromRight: 1, type: 'heaven', dir: 'up' },
                { rodFromRight: 1, type: 'earth', beadIndex: 3, dir: 'up' },
                { rodFromRight: 0, type: 'heaven', dir: 'up' },
                { rodFromRight: 0, type: 'earth', beadIndex: 2, dir: 'up' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Calculate 43 + 24 − 32', start: 43, answer: 35, hint: '43 + 24 = 67 (both Small Friends); then 67 − 32 = 35.' },
            { prompt: 'Calculate 22 + 44 − 13', start: 22, answer: 53, hint: '22 + 44 = 66; then −1 on Tens (56) and −3 on Ones (−5+2 → 53).' },
            { prompt: 'Calculate 54 − 23 + 32', start: 54, answer: 63, hint: '54−23: Tens 5−2=3 (−5+3), Ones 4−3=1 → 31. Then +32: Tens 3+3=6 (+5−2), Ones 1+2=3 → 63.' }
          ]
        }
      ]
    },
    {
      id: 4,
      tier: 'intermediate',
      title: 'Big Friends (10-Complement Rules)',
      description: 'Carry and borrow across adjacent rods using pairs that sum to 10.',
      lessons: [
        {
          id: 'L4-1',
          number: 10,
          title: 'Big Friends Addition (+9 down to +1)',
          subtitle: 'When a rod overflows 9, subtract the Big Friend and carry +10 to the left rod.',
          rods: 5,
          explanation: `
            <p>What happens when you show <strong>7</strong> and need to add <strong>8</strong>? Even with the Heaven bead, one rod can only hold 9! It's time to carry to the next rod on the left using <strong>Big Friends</strong> (pairs that sum to <strong>10</strong>).</p>
            <p>The Big Friend pairs are: <strong>9↔1, 8↔2, 7↔3, 6↔4, 5↔5</strong>.</p>
            <p>To add <strong>8</strong> when you need a carry: <strong>+8 = +10 − 2</strong>. Subtract 2 from the current rod and add 1 on the Tens rod to the left! (7 + 8 → drop 2 to get 5, add 10 on Tens → <strong>15</strong>.)</p>
          `,
          formulas: {
            title: 'Big Friends Addition (Carry Left)',
            items: ['+9 = +10 − 1', '+8 = +10 − 2', '+7 = +10 − 3', '+6 = +10 − 4', '+5 = +10 − 5', '+4 = +10 − 6', '+3 = +10 − 7', '+2 = +10 − 8', '+1 = +10 − 9']
          },
          fingerTip: 'Subtract First, Carry Left: Many masters clear the Big Friend on the current rod with Index, then flick +1 on the left rod with Thumb in one swift left-shift.',
          takeaways: [
            'Big Friends always sum to 10: 9↔1, 8↔2, 7↔3, 6↔4, 5↔5.',
            'Adding +10 simply means pushing +1 up on the rod immediately to the left.',
            'Notice +5 = +10 − 5 whenever the Heaven bead is already down!'
          ],
          steps: [
            {
              startValue: 4,
              targetValue: 13,
              finger: 'Index ↓ + Thumb ↑',
              prompt: 'Solve 4 + 9 using Big Friends (+9 = +10 − 1).',
              hint: 'Drop 1 Earth bead on Ones (4→3) and push 1 Earth bead up on Tens (+10). Result: 13.',
              targets: [
                { rodFromRight: 0, type: 'earth', beadIndex: 3, dir: 'down' },
                { rodFromRight: 1, type: 'earth', beadIndex: 0, dir: 'up' }
              ]
            },
            {
              startValue: 7,
              targetValue: 15,
              finger: 'Index ↓ + Thumb ↑',
              prompt: 'Solve 7 + 8 using Big Friends (+8 = +10 − 2).',
              hint: 'Drop 2 Earth beads on Ones (7→5) and push 1 up on Tens (+10). Result: 15.',
              targets: [
                { rodFromRight: 0, type: 'earth', beadIndex: 0, dir: 'down' },
                { rodFromRight: 1, type: 'earth', beadIndex: 0, dir: 'up' }
              ]
            },
            {
              startValue: 6,
              targetValue: 11,
              finger: 'Index ↑ + Thumb ↑',
              prompt: 'Solve 6 + 5 using Big Friends (+5 = +10 − 5).',
              hint: 'Push Heaven (5) UP on Ones (6→1) and add 1 on Tens (+10). Result: 11.',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'up' },
                { rodFromRight: 1, type: 'earth', beadIndex: 0, dir: 'up' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Calculate 8 + 7', start: 8, answer: 15, hint: '+7 = +10 − 3 (drop 3 on Ones, add 1 on Tens).' },
            { prompt: 'Calculate 9 + 4', start: 9, answer: 13, hint: '+4 = +10 − 6 (remove 5 and 1 on Ones, add 1 on Tens).' },
            { prompt: 'Calculate 26 + 18', start: 26, answer: 44, hint: 'Tens: 2+1=3 (36). Ones: 6+8 → +10−2 (44).' }
          ]
        },
        {
          id: 'L4-2',
          number: 11,
          title: 'Big Friends Subtraction (−9 down to −1)',
          subtitle: 'Borrow 10 from the left rod and add the Big Friend back.',
          rods: 5,
          explanation: `
            <p>When a rod is too small to subtract (like <strong>12 − 8</strong>), borrow <strong>10</strong> from the rod to the left (−1 on Tens) and add the <strong>Big Friend</strong> back on the current rod!</p>
            <p>For <strong>12 − 8</strong>: use <strong>−8 = −10 + 2</strong>. Remove 1 from Tens (12 → 2), then push 2 Earth beads up on Ones (2 → 4). Answer: <strong>4</strong>!</p>
          `,
          formulas: {
            title: 'Big Friends Subtraction (Borrow Left)',
            items: ['−9 = −10 + 1', '−8 = −10 + 2', '−7 = −10 + 3', '−6 = −10 + 4', '−5 = −10 + 5', '−4 = −10 + 6', '−3 = −10 + 7', '−2 = −10 + 8', '−1 = −10 + 9']
          },
          fingerTip: 'Borrow Left, Then Add Right: Clear −1 on the left rod with Index, then push the Big Friend up on the right rod with Thumb/Pinch.',
          takeaways: [
            'Always borrow from the left rod FIRST, then add the Big Friend on the current rod.',
            '−5 = −10 + 5 is super fast: drop 1 left, pull 5 down right.',
            'Check your result: the tens digit decreases by 1 while the ones digit increases.'
          ],
          steps: [
            {
              startValue: 12,
              targetValue: 4,
              finger: 'Index ↓ + Thumb ↑',
              prompt: 'Solve 12 − 8 using Big Friends (−8 = −10 + 2).',
              hint: 'Drop 1 on Tens (12→2), then lift 2 Earth beads on Ones (2→4).',
              targets: [
                { rodFromRight: 1, type: 'earth', beadIndex: 0, dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 3, dir: 'up' }
              ]
            },
            {
              startValue: 13,
              targetValue: 8,
              finger: 'Index ↓ + Index ↓',
              prompt: 'Solve 13 − 5 using Big Friends (−5 = −10 + 5).',
              hint: 'Drop 1 on Tens (13→3), then pull Heaven (5) down on Ones (3→8).',
              targets: [
                { rodFromRight: 1, type: 'earth', beadIndex: 0, dir: 'down' },
                { rodFromRight: 0, type: 'heaven', dir: 'down' }
              ]
            },
            {
              startValue: 21,
              targetValue: 17,
              finger: 'Index ↓ + Pinch 🤏',
              prompt: 'Solve 21 − 4 using Big Friends (−4 = −10 + 6).',
              hint: 'Drop 1 on Tens (21→11), then add 6 (5 + 1) on Ones (11→17).',
              targets: [
                { rodFromRight: 1, type: 'earth', beadIndex: 1, dir: 'down' },
                { rodFromRight: 0, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 1, dir: 'up' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Calculate 15 − 9', start: 15, answer: 6, hint: '−9 = −10 + 1 (drop 1 on Tens, lift 1 on Ones).' },
            { prompt: 'Calculate 11 − 3', start: 11, answer: 8, hint: '−3 = −10 + 7 (drop 1 on Tens, add 7 on Ones).' },
            { prompt: 'Calculate 42 − 17', start: 42, answer: 25, hint: 'Tens: 4−1=3 (32). Ones: −7 = −10+3 → 25.' }
          ]
        },
        {
          id: 'L4-3',
          number: 12,
          title: 'Cascade Carries & Borrows (99 + 1, 100 − 1)',
          subtitle: 'Handle chain reactions across 9s and 0s effortlessly.',
          rods: 5,
          explanation: `
            <p>What if you need to carry +10 onto a rod that ALREADY shows <strong>9</strong> (like <strong>99 + 1</strong>)? You trigger a <strong>cascade carry</strong>: clear the 9 to 0 and carry +1 to the next rod left!</p>
            <p>Similarly, for <strong>100 − 1</strong>, you can't borrow from an empty 0 on Tens — so borrow 1 from Hundreds, turn the empty Tens rod into <strong>9</strong>, and add 9 on Ones → <strong>99</strong>!</p>
          `,
          formulas: {
            title: 'Cascade Shortcuts',
            items: ['99 + 1 → clear 9s, +1 left = 100', '100 − 1 → −1 left, fill 9s = 99', '50 − 1 → −50 + 40 + 9 = 49']
          },
          fingerTip: 'Ripple Effect: Whenever you borrow across empty 0 rods, every crossed 0 turns into 9!',
          takeaways: [
            'Carrying onto a 9 clears it to 0 and carries +1 further left.',
            'Borrowing across a 0 turns that 0 into 9 and borrows from the first non-zero rod left.',
            '50 − 1 combines Small Friends on Tens (−1 = −5+4) with Big Friends on Ones (+9).'
          ],
          steps: [
            {
              startValue: 99,
              targetValue: 100,
              finger: 'Sweep + Thumb ↑',
              prompt: 'Solve 99 + 1: clear both 9s to 0 and push 1 up on the Hundreds rod.',
              hint: 'Clear Ones (9→0), clear Tens (9→0), add 1 on Hundreds.',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'up' },
                { rodFromRight: 1, type: 'heaven', dir: 'up' },
                { rodFromRight: 2, type: 'earth', beadIndex: 0, dir: 'up' }
              ]
            },
            {
              startValue: 100,
              targetValue: 99,
              finger: 'Index ↓ + Pinch 🤏',
              prompt: 'Now reverse it! Solve 100 − 1: borrow 1 from Hundreds, set 9 on Tens, set 9 on Ones.',
              hint: 'Drop 1 on 100s, set 9 on 10s, set 9 on 1s.',
              targets: [
                { rodFromRight: 2, type: 'earth', beadIndex: 0, dir: 'down' },
                { rodFromRight: 1, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'heaven', dir: 'down' }
              ]
            },
            {
              startValue: 50,
              targetValue: 48,
              finger: 'Thumb ↑ + Pinch 🤏',
              prompt: 'Solve 50 − 2: borrow 10 via Small Friends on Tens (5→4), then add 8 on Ones.',
              hint: 'On 10s: push 5 up, lift 4 up (40). On 1s: pinch 8 (5 + 3).',
              targets: [
                { rodFromRight: 1, type: 'heaven', dir: 'up' },
                { rodFromRight: 1, type: 'earth', beadIndex: 3, dir: 'up' },
                { rodFromRight: 0, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 2, dir: 'up' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Calculate 98 + 5', start: 98, answer: 103, hint: '+5 = +10−5; carrying +10 onto 9 rolls to 100 → 103.' },
            { prompt: 'Calculate 100 − 7', start: 100, answer: 93, hint: 'Borrow from 100 → 90, then add Big Friend 3 on Ones → 93.' },
            { prompt: 'Calculate 50 − 6', start: 50, answer: 44, hint: '50→40 (Small Friend on Tens), then +4 on Ones → 44.' }
          ]
        }
      ]
    },
    {
      id: 5,
      tier: 'intermediate',
      title: 'Combination Friends (Family Rules)',
      description: 'Master the 8 advanced complement rules where Small Friends (5) and Big Friends (10) work together.',
      lessons: [
        {
          id: 'L5-1',
          number: 13,
          title: 'Combination Addition (+6, +7, +8, +9)',
          subtitle: 'When carrying +10 requires breaking the Heaven (5) bead at the same time.',
          rods: 5,
          explanation: `
            <p>Try solving <strong>5 + 6</strong> on your Soroban. Big Friends says <code>+6 = +10 − 4</code> — wait! On the Ones rod you only have the 5 bead (zero Earth beads), so you can't subtract 4 directly!</p>
            <p>Combine BOTH friend rules into one fluid move: <code>−4</code> is <code>−5 + 1</code>, so:</p>
            <p><strong>+6 = +10 − 5 + 1</strong>! Push the 5 bead UP, push 1 Earth bead UP, and push 1 up on Tens (+10). Result: <strong>11</strong>!</p>
            <p>Notice the beauty: <strong>EVERY bead moves UPWARD!</strong></p>
          `,
          formulas: {
            title: 'Combination Addition (All Beads Move UP!)',
            items: ['+6 = +10 − 5 + 1', '+7 = +10 − 5 + 2', '+8 = +10 − 5 + 3', '+9 = +10 − 5 + 4']
          },
          fingerTip: 'Triple-Up Rhythm: On +6, +7, +8, +9 combinations, first lift the friend Earth beads UP with Thumb, flick 5 UP with Index, then lift +1 on the left rod with Thumb!',
          takeaways: [
            'Use Combination Addition when adding 6–9 onto a rod showing 5, 6, 7, or 8 without enough Earth beads to subtract directly.',
            'Memory trick: 6 pairs with +1, 7 with +2, 8 with +3, 9 with +4 (the amount ABOVE 5!).',
            'Every single bead movement goes UP.'
          ],
          steps: [
            {
              startValue: 5,
              targetValue: 11,
              finger: 'All UP ↑ ↑ ↑',
              prompt: 'Solve 5 + 6 using Combination Addition (+6 = +10 − 5 + 1).',
              hint: 'On Ones: push 5 UP and lift 1 Earth bead UP. On Tens: lift 1 bead UP. Result: 11.',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'up' },
                { rodFromRight: 0, type: 'earth', beadIndex: 0, dir: 'up' },
                { rodFromRight: 1, type: 'earth', beadIndex: 0, dir: 'up' }
              ]
            },
            {
              startValue: 6,
              targetValue: 13,
              finger: 'All UP ↑ ↑ ↑',
              prompt: 'Solve 6 + 7 using Combination Addition (+7 = +10 − 5 + 2).',
              hint: 'On Ones: push 5 UP and lift 2 more Earth beads UP (total 3). On Tens: lift 1 bead UP.',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'up' },
                { rodFromRight: 0, type: 'earth', beadIndex: 2, dir: 'up' },
                { rodFromRight: 1, type: 'earth', beadIndex: 0, dir: 'up' }
              ]
            },
            {
              startValue: 5,
              targetValue: 14,
              finger: 'All UP ↑ ↑ ↑',
              prompt: 'Solve 5 + 9 using Combination Addition (+9 = +10 − 5 + 4).',
              hint: 'On Ones: push 5 UP and lift all 4 Earth beads UP. On Tens: lift 1 bead UP.',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'up' },
                { rodFromRight: 0, type: 'earth', beadIndex: 3, dir: 'up' },
                { rodFromRight: 1, type: 'earth', beadIndex: 0, dir: 'up' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Calculate 5 + 7', start: 5, answer: 12, hint: '+7 = +10 − 5 + 2 (all beads move UP).' },
            { prompt: 'Calculate 6 + 8', start: 6, answer: 14, hint: '+8 = +10 − 5 + 3.' },
            { prompt: 'Calculate 25 + 16', start: 25, answer: 41, hint: 'Tens: +1 (35). Ones: +6 = +10−5+1 → 41.' }
          ]
        },
        {
          id: 'L5-2',
          number: 14,
          title: 'Combination Subtraction (−6, −7, −8, −9)',
          subtitle: 'Borrowing 10 while bringing down 5 and dropping the extra Earth beads.',
          rods: 5,
          explanation: `
            <p>Now try <strong>11 − 6</strong>. Big Friends says <code>−6 = −10 + 4</code>, but the Ones rod already has 1 Earth bead (only 3 left — can't add 4 directly!).</p>
            <p>Replace <code>+4</code> with its Small Friend <code>+5 − 1</code>:</p>
            <p><strong>−6 = −10 + 5 − 1</strong>! Drop 1 on Tens (−10), pull 5 DOWN on Ones, and drop 1 Earth bead DOWN on Ones. Result: <strong>5</strong>!</p>
            <p>Notice the mirror symmetry: <strong>EVERY bead moves DOWNWARD!</strong></p>
          `,
          formulas: {
            title: 'Combination Subtraction (All Beads Move DOWN!)',
            items: ['−6 = −10 + 5 − 1', '−7 = −10 + 5 − 2', '−8 = −10 + 5 − 3', '−9 = −10 + 5 − 4']
          },
          fingerTip: 'Triple-Down Rhythm: Drop −1 on the left rod, pull Heaven 5 DOWN, and drop the extra Earth beads DOWN — all using your Index finger!',
          takeaways: [
            'Combination Addition = ALL beads move UP; Combination Subtraction = ALL beads move DOWN.',
            '−6 drops 1 Earth bead; −7 drops 2; −8 drops 3; −9 drops 4.',
            'You now know 100% of all addition and subtraction rules on the Soroban!'
          ],
          steps: [
            {
              startValue: 11,
              targetValue: 5,
              finger: 'All DOWN ↓ ↓ ↓',
              prompt: 'Solve 11 − 6 using Combination Subtraction (−6 = −10 + 5 − 1).',
              hint: 'Drop 1 on Tens, pull Heaven (5) down on Ones, drop 1 Earth bead on Ones.',
              targets: [
                { rodFromRight: 1, type: 'earth', beadIndex: 0, dir: 'down' },
                { rodFromRight: 0, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 0, dir: 'down' }
              ]
            },
            {
              startValue: 13,
              targetValue: 6,
              finger: 'All DOWN ↓ ↓ ↓',
              prompt: 'Solve 13 − 7 using Combination Subtraction (−7 = −10 + 5 − 2).',
              hint: 'Drop 1 on Tens, pull 5 down on Ones, drop 2 Earth beads (leaving 1 Earth bead).',
              targets: [
                { rodFromRight: 1, type: 'earth', beadIndex: 0, dir: 'down' },
                { rodFromRight: 0, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 1, dir: 'down' }
              ]
            },
            {
              startValue: 14,
              targetValue: 5,
              finger: 'All DOWN ↓ ↓ ↓',
              prompt: 'Solve 14 − 9 using Combination Subtraction (−9 = −10 + 5 − 4).',
              hint: 'Drop 1 on Tens, pull 5 down on Ones, drop all 4 Earth beads.',
              targets: [
                { rodFromRight: 1, type: 'earth', beadIndex: 0, dir: 'down' },
                { rodFromRight: 0, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 0, dir: 'down' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Calculate 12 − 7', start: 12, answer: 5, hint: '−7 = −10 + 5 − 2 (all beads move DOWN).' },
            { prompt: 'Calculate 13 − 8', start: 13, answer: 5, hint: '−8 = −10 + 5 − 3.' },
            { prompt: 'Calculate 31 − 16', start: 31, answer: 15, hint: 'Tens: 3−1=2 (21). Ones: −6 = −10+5−1 → 15.' }
          ]
        },
        {
          id: 'L5-3',
          number: 15,
          title: 'Complete Add/Subtract Mastery',
          subtitle: 'Combine all three friend families across 3-digit numbers.',
          rods: 6,
          explanation: `
            <p>Congratulations! You now hold the complete toolkit for adding and subtracting ANY numbers of ANY length on the Soroban — whether 3 digits or 12 digits.</p>
            <p>Remember the <strong>4-Step Decision Tree</strong> for every single digit:</p>
            <p>1) Can I move beads <strong>directly</strong>?<br/>2) Can I use a <strong>Small Friend (5)</strong>?<br/>3) Can I use a <strong>Big Friend (10)</strong>?<br/>4) Use a <strong>Combination Friend (5 &amp; 10)</strong>!</p>
          `,
          formulas: {
            title: 'Master Decision Tree',
            items: ['1. Direct', '2. Small Friend (5)', '3. Big Friend (10)', '4. Combination (5 & 10)']
          },
          fingerTip: 'Stay calm on 3-digit chains: process Hundreds → Tens → Ones cleanly for each number.',
          takeaways: [
            'Every column follows the exact same 4-step decision tree.',
            'Accuracy always beats speed — speed arrives naturally from clean finger habits.',
            'Visit the Practice Dojo (5-Number Chains) daily for 5 minutes to lock in muscle memory.'
          ],
          steps: [
            {
              startValue: 156,
              targetValue: 226,
              finger: 'Left → Right',
              prompt: 'Solve 156 + 78. Step 1: Add 70 on Tens (5 + 7 → +10 − 5 + 2 on Tens!).',
              hint: 'On 10s: push 5 UP, lift 2 UP; on 100s: lift 1 UP. Result: 226.',
              targets: [
                { rodFromRight: 1, type: 'heaven', dir: 'up' },
                { rodFromRight: 1, type: 'earth', beadIndex: 1, dir: 'up' },
                { rodFromRight: 2, type: 'earth', beadIndex: 1, dir: 'up' }
              ]
            },
            {
              startValue: 226,
              targetValue: 234,
              finger: 'All UP ↑ ↑ ↑',
              prompt: 'Step 2: Add 8 on Ones (6 + 8 → +10 − 5 + 3) to reach 234!',
              hint: 'On 1s: push 5 UP, lift 3 more Earth beads (total 4). On 10s: lift 1 bead UP.',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'up' },
                { rodFromRight: 0, type: 'earth', beadIndex: 3, dir: 'up' },
                { rodFromRight: 1, type: 'earth', beadIndex: 2, dir: 'up' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Calculate 157 + 68', start: 157, answer: 225, hint: 'Add 60 on Tens (217), then add 8 on Ones (+10−5+3 → 225).' },
            { prompt: 'Calculate 312 − 167', start: 312, answer: 145, hint: '−100 (212), −60 (152), −7 (−10+5−2 → 145).' },
            { prompt: 'Calculate 85 + 67 − 48', start: 85, answer: 104, hint: '85+67=152; then 152−48=104.' }
          ]
        }
      ]
    },
    {
      id: 6,
      tier: 'advanced',
      title: 'Soroban Multiplication',
      description: 'Multiply multi-digit numbers left-to-right by accumulating two-digit partial products directly on the rods.',
      lessons: [
        {
          id: 'L6-1',
          number: 16,
          title: '2-Digit × 1-Digit Multiplication',
          subtitle: 'Compute partial products left-to-right and add them seamlessly.',
          rods: 6,
          explanation: `
            <p>Multiplication on the Soroban is simply <strong>times tables + Soroban addition</strong>! Best of all, you never have to write down carrying digits.</p>
            <p>To solve <strong>34 × 7</strong>:</p>
            <p>1) Multiply the Tens digit first: <strong>3 × 7 = 21</strong> → because 3 is in the Tens place, this is <strong>210</strong> (set 2 on Hundreds, 1 on Tens).<br/>2) Multiply the Ones digit: <strong>4 × 7 = 28</strong> → add <strong>28</strong> onto Tens and Ones (210 + 28 = <strong>238</strong>)!</p>
          `,
          formulas: {
            title: '2-Digit × 1-Digit Pattern',
            items: ['ab × c = (a×c)×10 + (b×c)', 'Always treat single-digit products as 2 digits (e.g., 2×3 = 06)']
          },
          fingerTip: 'Pad Single-Digit Products with Zero: Think "2 × 4 = 08" so your rods never shift off by one column!',
          takeaways: [
            'Work strictly left-to-right: highest digit of the multiplicand first.',
            'Every single-digit multiplication occupies 2 adjacent rods (06, 21, 56).',
            'Each next partial product shifts 1 rod to the right and adds onto the existing beads.'
          ],
          steps: [
            {
              startValue: 0,
              targetValue: 210,
              finger: 'Left → Right',
              prompt: 'Solve 34 × 7. Step 1: 3 × 7 = 21 (Tens place → set 210).',
              hint: 'Set 2 on Hundreds and 1 on Tens.',
              targets: [
                { rodFromRight: 2, type: 'earth', beadIndex: 1, dir: 'up' },
                { rodFromRight: 1, type: 'earth', beadIndex: 0, dir: 'up' }
              ]
            },
            {
              startValue: 210,
              targetValue: 238,
              finger: 'Thumb ↑ + Pinch 🤏',
              prompt: 'Step 2: 4 × 7 = 28. Add 2 on Tens and 8 on Ones → 238!',
              hint: 'Push 2 more up on 10s (1→3), and pinch 8 on 1s.',
              targets: [
                { rodFromRight: 1, type: 'earth', beadIndex: 2, dir: 'up' },
                { rodFromRight: 0, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 2, dir: 'up' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Calculate 46 × 3', start: 0, answer: 138, hint: '4×3=12 (set 120), then add 6×3=18 → 138.' },
            { prompt: 'Calculate 78 × 4', start: 0, answer: 312, hint: '7×4=28 (set 280), then add 8×4=32 → 312.' },
            { prompt: 'Calculate 59 × 6', start: 0, answer: 354, hint: '5×6=30 (set 300), then add 9×6=54 → 354.' }
          ]
        },
        {
          id: 'L6-2',
          number: 17,
          title: '2-Digit × 2-Digit Multiplication',
          subtitle: 'Master four partial products cleanly across 4 columns.',
          rods: 6,
          explanation: `
            <p>To multiply <strong>23 × 46</strong>, count total digits: 2 + 2 = <strong>4 rods</strong> wide (starting on the Thousands column).</p>
            <p>Multiply the first digit of 23 (<strong>2</strong>) by both digits of 46, then the second digit (<strong>3</strong>) by both digits of 46:</p>
            <p>• <strong>2 × 4 = 08</strong> (rods 1K–100s → 800)<br/>• <strong>2 × 6 = 12</strong> (rods 100s–10s → +120 = 920)<br/>• <strong>3 × 4 = 12</strong> (rods 100s–10s → +120 = 1,040)<br/>• <strong>3 × 6 = 18</strong> (rods 10s–1s → +18 = <strong>1,058</strong>)!</p>
          `,
          formulas: {
            title: '2×2 Digit Placement',
            items: ['(a×c)×100', '+ (a×d)×10', '+ (b×c)×10', '+ (b×d)×1']
          },
          fingerTip: 'Keep your left index finger resting lightly on the starting rod of the current multiplier digit as a bookmark!',
          takeaways: [
            'Total maximum width = (digits in A) + (digits in B).',
            'Multiply each digit of A across every digit of B left-to-right.',
            'Because Soroban accumulates as you go, you never lose track of carries.'
          ],
          steps: [
            {
              startValue: 0,
              targetValue: 800,
              finger: 'Pinch 🤏',
              prompt: 'Solve 23 × 46. Step 1: 2 × 4 = 08 on 1K–100s (set 800).',
              hint: 'Set 8 on the Hundreds rod (0 on 1K, 8 on 100s).',
              targets: [
                { rodFromRight: 2, type: 'heaven', dir: 'down' },
                { rodFromRight: 2, type: 'earth', beadIndex: 2, dir: 'up' }
              ]
            },
            {
              startValue: 800,
              targetValue: 920,
              finger: 'Thumb ↑ ↑',
              prompt: 'Step 2: 2 × 6 = 12 on 100s–10s (+120 → 920).',
              hint: 'Add 1 on 100s (8→9) and 2 on 10s.',
              targets: [
                { rodFromRight: 2, type: 'earth', beadIndex: 3, dir: 'up' },
                { rodFromRight: 1, type: 'earth', beadIndex: 1, dir: 'up' }
              ]
            },
            {
              startValue: 920,
              targetValue: 1058,
              finger: 'Carry + Add',
              prompt: 'Step 3: Add 3×4=12 on 100s–10s (+120→1,040), then 3×6=18 on 10s–1s → 1,058!',
              hint: 'Add 120 to 920 (=1,040), then add 18 (=1,058).',
              targets: [
                { rodFromRight: 3, type: 'earth', beadIndex: 0, dir: 'up' },
                { rodFromRight: 0, type: 'heaven', dir: 'down' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Calculate 14 × 23', start: 0, answer: 322, hint: '200 + 30 + 80 + 12 = 322.' },
            { prompt: 'Calculate 32 × 25', start: 0, answer: 800, hint: '600 + 150 + 40 + 10 = 800.' },
            { prompt: 'Calculate 45 × 16', start: 0, answer: 720, hint: '400 + 240 + 50 + 30 = 720.' }
          ]
        },
        {
          id: 'L6-3',
          number: 18,
          title: '3-Digit Multiplication Mastery',
          subtitle: 'Scale effortlessly to 3-digit × 1-digit and 3-digit × 2-digit products.',
          rods: 7,
          explanation: `
            <p>Once 2×2 clicks, 3-digit multiplication uses the <strong>exact same shifting rhythm</strong> — just one rod further left!</p>
            <p>For <strong>245 × 6</strong>:</p>
            <p>• <strong>2 × 6 = 12</strong> (set 1,200)<br/>• <strong>4 × 6 = 24</strong> (add 240 → 1,440)<br/>• <strong>5 × 6 = 30</strong> (add 30 → <strong>1,470</strong>)!</p>
          `,
          formulas: {
            title: '3-Digit × 1-Digit Pattern',
            items: ['abc × d = (a×d)×100 + (b×d)×10 + (c×d)']
          },
          fingerTip: 'Say each partial product rhythmically ("twelve... twenty-four... thirty") as your hand shifts one rod right per step.',
          takeaways: [
            'Count total digits first so you place the opening partial product on the exact rod.',
            'Zero digits inside a number (like 304 × 7) simply skip one rod rightward.',
            'Great mental warm-up for real-world price, area, and percentage math.'
          ],
          steps: [
            {
              startValue: 0,
              targetValue: 1200,
              finger: 'Thumb ↑ ↑',
              prompt: 'Solve 245 × 6. Step 1: 2 × 6 = 12 → set 1,200.',
              hint: 'Set 1 on 1K and 2 on 100s.',
              targets: [
                { rodFromRight: 3, type: 'earth', beadIndex: 0, dir: 'up' },
                { rodFromRight: 2, type: 'earth', beadIndex: 1, dir: 'up' }
              ]
            },
            {
              startValue: 1200,
              targetValue: 1470,
              finger: 'Shift Right →',
              prompt: 'Step 2: Add 4×6 = 240 (→1,440), then add 5×6 = 30 (→1,470)!',
              hint: 'Add 2 on 100s and 4 on 10s (1,440), then add 3 on 10s (+5−2 → 1,470).',
              targets: [
                { rodFromRight: 2, type: 'earth', beadIndex: 3, dir: 'up' },
                { rodFromRight: 1, type: 'heaven', dir: 'down' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Calculate 135 × 4', start: 0, answer: 540, hint: '400 + 120 + 20 = 540.' },
            { prompt: 'Calculate 308 × 7', start: 0, answer: 2156, hint: '2,100 + 0 + 56 = 2,156.' },
            { prompt: 'Calculate 124 × 15', start: 0, answer: 1860, hint: '124×10=1,240; + 124×5=620 → 1,860.' }
          ]
        }
      ]
    },
    {
      id: 7,
      tier: 'advanced',
      title: 'Soroban Division & Decimals',
      description: 'Master step-by-step division quotients, remainder subtraction, and decimal unit-dot placement.',
      lessons: [
        {
          id: 'L7-1',
          number: 19,
          title: 'Single-Digit Division',
          subtitle: 'Estimate each quotient digit, place it left, and subtract the multiple.',
          rods: 6,
          explanation: `
            <p>Division on the Soroban is the mirror image of multiplication: work <strong>left-to-right</strong>, estimate how many times the divisor fits into the leading digits, set that quotient digit, and subtract the product from the remainder.</p>
            <p>For <strong>156 ÷ 6</strong>:</p>
            <p>1) Does 6 fit into 1? No — look at <strong>15</strong>. 6 fits <strong>2</strong> times (2 × 6 = 12). Quotient Tens = <strong>2</strong>; remainder = 15 − 12 = <strong>3</strong>, leaving <strong>36</strong>.<br/>2) How many 6s in 36? Exactly <strong>6</strong>! Quotient Ones = <strong>6</strong>; remainder = 0. Answer: <strong>26</strong>!</p>
          `,
          formulas: {
            title: 'Division Cycle',
            items: ['1. Estimate quotient digit', '2. Multiply quotient × divisor', '3. Subtract from leading remainder', '4. Shift 1 rod right']
          },
          fingerTip: 'On a 17-column physical Soroban, you keep the quotient on the left rods and the shrinking dividend on the right rods. Here we build the final quotient right on the Soroban!',
          takeaways: [
            'Division uses the exact same times tables in reverse.',
            'Always check that the remainder after subtracting is smaller than the divisor.',
            'Exact division leaves zero remainder at the end.'
          ],
          steps: [
            {
              startValue: 0,
              targetValue: 20,
              finger: 'Thumb ↑',
              prompt: 'Solve 156 ÷ 6. Step 1: 6 goes into 15 two times (remainder 3 → 36). Set 2 on Tens.',
              hint: 'Push 2 Earth beads up on the 10s rod.',
              targets: [{ rodFromRight: 1, type: 'earth', beadIndex: 1, dir: 'up' }]
            },
            {
              startValue: 20,
              targetValue: 26,
              finger: 'Pinch 🤏',
              prompt: 'Step 2: 6 goes into the remaining 36 six times. Set 6 on Ones → 26!',
              hint: 'Pinch 5 + 1 on the 1s rod.',
              targets: [
                { rodFromRight: 0, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 0, dir: 'up' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Calculate 84 ÷ 4', start: 0, answer: 21, hint: '8÷4 = 2 (Tens), 4÷4 = 1 (Ones) → 21.' },
            { prompt: 'Calculate 195 ÷ 5', start: 0, answer: 39, hint: '19÷5 = 3 rem 4; 45÷5 = 9 → 39.' },
            { prompt: 'Calculate 432 ÷ 8', start: 0, answer: 54, hint: '43÷8 = 5 rem 3; 32÷8 = 4 → 54.' }
          ]
        },
        {
          id: 'L7-2',
          number: 20,
          title: 'Two-Digit Divisors & Trial Adjustments',
          subtitle: 'Estimate using the leading digit and revise quickly if you overshoot.',
          rods: 6,
          explanation: `
            <p>Dividing by a 2-digit number like <strong>768 ÷ 24</strong> looks intimidating on paper, but on the Soroban it follows a simple estimation trick:</p>
            <p>1) Compare leading digits: <strong>7 ÷ 2 ≈ 3</strong>. Test 3 × 24 = 72. Subtract 72 from 76 → remainder <strong>4</strong> (bringing down 8 gives <strong>48</strong>).<br/>2) Compare <strong>48 ÷ 24 = 2</strong>! Exact fit → Quotient: <strong>32</strong>.</p>
            <p>What if your first estimate is 1 too high? On a Soroban you simply flick the quotient down by 1 and add the divisor back — no erasing!</p>
          `,
          formulas: {
            title: 'Trial Quotient Tip',
            items: ['Estimate using divisor’s first digit', 'Too big? Reduce quotient by 1', 'Too small? Increase quotient by 1']
          },
          fingerTip: 'Never fear an overestimate — revising a bead takes half a second, which is why Soroban division is faster than long division.',
          takeaways: [
            'Use the divisor’s Tens digit (or round up when Ones is 7–9) to guess fast.',
            'Subtract Tens×quotient first, then Ones×quotient.',
            'Verify by multiplying quotient × divisor mentally.'
          ],
          steps: [
            {
              startValue: 0,
              targetValue: 30,
              finger: 'Thumb ↑',
              prompt: 'Solve 768 ÷ 24. Step 1: 24 fits into 76 three times (3×24=72, rem 48). Set 3 on Tens.',
              hint: 'Push 3 Earth beads up on the 10s rod.',
              targets: [{ rodFromRight: 1, type: 'earth', beadIndex: 2, dir: 'up' }]
            },
            {
              startValue: 30,
              targetValue: 32,
              finger: 'Thumb ↑',
              prompt: 'Step 2: 24 fits into 48 exactly 2 times. Set 2 on Ones → 32!',
              hint: 'Push 2 Earth beads up on the 1s rod.',
              targets: [{ rodFromRight: 0, type: 'earth', beadIndex: 1, dir: 'up' }]
            }
          ],
          quiz: [
            { prompt: 'Calculate 375 ÷ 15', start: 0, answer: 25, hint: '15×2=30 (rem 75); 75÷15=5 → 25.' },
            { prompt: 'Calculate 864 ÷ 36', start: 0, answer: 24, hint: '36×2=72 (rem 144); 144÷36=4 → 24.' },
            { prompt: 'Calculate 945 ÷ 21', start: 0, answer: 45, hint: '21×4=84 (rem 105); 105÷21=5 → 45.' }
          ]
        },
        {
          id: 'L7-3',
          number: 21,
          title: 'Decimals & Currency on the Soroban',
          subtitle: 'Use any unit dot as a decimal point for money and exact math.',
          rods: 6,
          decimalPlaces: 2,
          explanation: `
            <p>The Soroban handles decimals effortlessly! Simply choose one of the <strong>unit dots (teiten)</strong> as your <strong>Ones / Decimal Point rod</strong>.</p>
            <p>Every rod to the right of the red dot now becomes <strong>Tenths (0.1)</strong> and <strong>Hundredths (0.01)</strong> — perfect for dollars &amp; cents or metric measurements!</p>
            <p>All addition, subtraction, multiplication, and division rules work <strong>identically</strong> — you just read the decimal point at the red dot.</p>
          `,
          formulas: {
            title: 'Decimal Rod Assignment',
            items: ['Red dot rod = Ones (1)', '1 rod right = Tenths (0.1)', '2 rods right = Hundredths (0.01)']
          },
          fingerTip: 'Look at the red dot on the beam below — it has shifted 2 columns left so the rightmost two rods represent cents (.01)!',
          takeaways: [
            'Choose a unit dot near the center of a physical Soroban when working with decimals.',
            'Line up decimal points on the same red dot rod during addition & subtraction.',
            'Every Small, Big, and Combination Friend rule works identically across the decimal point.'
          ],
          steps: [
            {
              startValue: 0,
              targetValue: 12.5,
              finger: 'Left → Right',
              prompt: 'Set $12.50: 1 on 10s, 2 on 1s (red dot), 5 on Tenths (0.1), 0 on Hundredths.',
              hint: 'Set 1 on 10s, 2 on 1s, and pull Heaven (5) down on 0.1s.',
              targets: [
                { rodFromRight: 3, type: 'earth', beadIndex: 0, dir: 'up' },
                { rodFromRight: 2, type: 'earth', beadIndex: 1, dir: 'up' },
                { rodFromRight: 1, type: 'heaven', dir: 'down' }
              ]
            },
            {
              startValue: 12.5,
              targetValue: 16.25,
              finger: 'Carry + Add',
              prompt: 'Now add $3.75 to $12.50 → $16.25! (+3 on 1s, +0.7 on 0.1s, +0.05 on 0.01s).',
              hint: '1s: 2+3=5 (+5−2). 0.1s: 5+7=+10−5+2 → carry 1 to 1s (6) & leave 2 on 0.1s. 0.01s: +5.',
              targets: [
                { rodFromRight: 2, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'heaven', dir: 'down' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Calculate 4.25 + 3.50', start: 4.25, answer: 7.75, hint: 'Add 3 on 1s (7), 5 on 0.1s (7), 0 on 0.01s.' },
            { prompt: 'Calculate 9.80 − 4.35', start: 9.80, answer: 5.45, hint: '9−4=5; 0.8−0.3=0.5; 0.00−0.05 borrows 0.1 → 5.45.' },
            { prompt: 'Calculate 15.60 + 8.75', start: 15.60, answer: 24.35, hint: '15.60 + 8 = 23.60; + 0.75 = 24.35.' }
          ]
        }
      ]
    },
    {
      id: 8,
      tier: 'advanced',
      title: 'Anzan (Mental Abacus) & Certification',
      description: 'Internalize the Soroban into your mind’s eye for rapid mental arithmetic and exam-level fluency.',
      lessons: [
        {
          id: 'L8-1',
          number: 22,
          title: 'Visualizing the Mental Soroban',
          subtitle: 'Transition from physical beads to a clear mental picture.',
          rods: 5,
          hideDigitsInQuiz: true,
          explanation: `
            <p><strong>Anzan (暗算 — "dark/mental calculation")</strong> is the crowning superpower of abacus training. Instead of doing noisy verbal math in your head, you <strong>picture a 2- or 3-rod Soroban</strong> floating in front of you and move the imaginary beads with slight finger twitches!</p>
            <p><strong>Step 1 of Anzan:</strong> Stop relying on printed digits above the rods! In this lesson's quiz, the rod digits are <em>hidden</em> so your brain reads bead shapes directly as numbers.</p>
          `,
          formulas: {
            title: '3 Keys to Building Mental Imagery',
            items: ['1. Close your eyes & picture 1 cleared rod', '2. Move fingers lightly in the air ("air abacus")', '3. Start with 1-digit chains of 3–5 numbers']
          },
          fingerTip: 'Air Abacus: Gently tap your thumb and index finger on your desk as you visualize each bead sliding — motor memory stabilizes the mental picture!',
          takeaways: [
            'Mental Soroban uses the visual-spatial cortex, freeing up working memory.',
            'Start with just 1–2 imaginary rods before expanding to 3 rods.',
            'Practice reading bead snapshots without digits every day.'
          ],
          steps: [
            {
              startValue: 0,
              targetValue: 74,
              finger: 'Visualize 👁️',
              prompt: 'Picture 74 clearly (7 = 5+2 on Tens; 4 = four beads on Ones), then set it.',
              hint: 'Set 7 on 10s and 4 on 1s.',
              targets: [
                { rodFromRight: 1, type: 'heaven', dir: 'down' },
                { rodFromRight: 1, type: 'earth', beadIndex: 1, dir: 'up' },
                { rodFromRight: 0, type: 'earth', beadIndex: 3, dir: 'up' }
              ]
            },
            {
              startValue: 74,
              targetValue: 92,
              finger: 'Mental Shift',
              prompt: 'Picture adding 18 to 74 (+10 → 84; +8 → 92), then mirror it on the beads.',
              hint: 'Add 1 on 10s (84), then +8 on 1s (+10−2 → 92).',
              targets: [
                { rodFromRight: 1, type: 'earth', beadIndex: 3, dir: 'up' },
                { rodFromRight: 0, type: 'earth', beadIndex: 1, dir: 'down' }
              ]
            }
          ],
          quiz: [
            { prompt: 'No digits shown! Set 68', start: 0, answer: 68, hint: '6 (5+1) on 10s, 8 (5+3) on 1s.' },
            { prompt: 'No digits shown! Solve 37 + 46', start: 37, answer: 83, hint: 'Tens: 3+4=7 (+5−2); Ones: 7+6=+10−5+1 → 83.' },
            { prompt: 'No digits shown! Solve 91 − 36', start: 91, answer: 55, hint: '91−30=61; 61−6 (−10+5−1) → 55.' }
          ]
        },
        {
          id: 'L8-2',
          number: 23,
          title: 'Flash Anzan Speed Technique',
          subtitle: 'Train instant visual capture with rapid number flashes.',
          rods: 5,
          explanation: `
            <p>In <strong>Flash Anzan</strong>, numbers flash on screen one after another. You don't read them aloud in sentences — you immediately convert each flash into bead motion on your mental Soroban.</p>
            <p><strong>Training Progression:</strong></p>
            <p>• <strong>Week 1–2:</strong> 1-digit, 3–5 numbers at 1.6s (Gentle).<br/>• <strong>Week 3–4:</strong> 1-digit, 8 numbers at 1.1s (Steady).<br/>• <strong>Month 2+:</strong> 2-digit, 5 numbers at 1.1s → 0.75s (Brisk).<br/>• <strong>Advanced:</strong> 2-digit &amp; 3-digit chains under 0.5s!</p>
            <p>After this quick warm-up, head straight to the <strong>Flash Anzan tab</strong> at the top to train daily!</p>
          `,
          formulas: {
            title: 'Flash Anzan Golden Rules',
            items: ['Never repeat numbers silently in words', 'Keep eyes softly centered on screen', 'Move fingers subtly on your lap/desk']
          },
          fingerTip: 'If you lose the mental picture mid-sequence, finish calmly, see the answer, and drop one speed level until you score 4/5 consistently.',
          takeaways: [
            'Short 5-minute daily Flash Anzan sessions beat 1-hour weekend cramming.',
            'Speed climbs automatically once accuracy hits 90%+ at the current pace.',
            'Use the Flash Anzan tab anytime to track your personal speed record.'
          ],
          steps: [
            {
              startValue: 0,
              targetValue: 18,
              finger: 'Mental Chain',
              prompt: 'Warm-up chain: picture 4 → +5 → +3 → +6 in your head, then set the final answer (18).',
              hint: '4 + 5 = 9; 9 + 3 = 12; 12 + 6 = 18. Set 1 on Tens and 8 on Ones.',
              targets: [
                { rodFromRight: 1, type: 'earth', beadIndex: 0, dir: 'up' },
                { rodFromRight: 0, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 2, dir: 'up' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Mental chain: 6 + 7 + 4 + 8', start: 0, answer: 25, hint: '6+7=13, +4=17, +8=25.' },
            { prompt: 'Mental chain: 9 + 8 − 5 + 7', start: 0, answer: 19, hint: '9+8=17, −5=12, +7=19.' },
            { prompt: 'Mental chain: 14 + 27 + 19', start: 0, answer: 60, hint: '14+27=41, +19=60.' }
          ]
        },
        {
          id: 'L8-3',
          number: 24,
          title: 'Grandmaster Certification Check',
          subtitle: 'Prove mastery across addition, subtraction, multiplication, and division.',
          rods: 6,
          hideDigitsInQuiz: true,
          explanation: `
            <p>Welcome to your <strong>Soroban Studio Graduation Challenge</strong>! This final check combines every skill from Levels 1 through 8 — with rod digits hidden just like a real wooden Soroban.</p>
            <p>Take a calm breath, use clean left-to-right finger habits, and solve all 4 mixed problems accurately to complete the full curriculum!</p>
          `,
          formulas: {
            title: 'Graduation Scope',
            items: ['3-Digit Add/Subtract', 'Combination Friends', '2×2 Multiplication', '2-Digit Division']
          },
          fingerTip: 'Treat this like an official Japanese Kyu certification exam: steady pace, zero rushed guesses.',
          takeaways: [
            'Completing all 24 lessons gives you the complete Soroban foundation.',
            'Continue sharpening daily in the Practice Dojo and Flash Anzan tabs.',
            'Pair this app with a 17- or 23-column physical Soroban for true tactile mastery.'
          ],
          steps: [
            {
              startValue: 0,
              targetValue: 2026,
              finger: 'Salute!',
              prompt: 'Before the final 4 problems, set 2,026 on your Soroban as your master warm-up.',
              hint: '2 on 1K, 0 on 100s, 2 on 10s, 6 on 1s.',
              targets: [
                { rodFromRight: 3, type: 'earth', beadIndex: 1, dir: 'up' },
                { rodFromRight: 1, type: 'earth', beadIndex: 1, dir: 'up' },
                { rodFromRight: 0, type: 'heaven', dir: 'down' },
                { rodFromRight: 0, type: 'earth', beadIndex: 0, dir: 'up' }
              ]
            }
          ],
          quiz: [
            { prompt: 'Final 1/4 (Add/Sub): 256 + 178 − 89', start: 0, answer: 345, hint: '256 + 178 = 434; 434 − 89 = 345.' },
            { prompt: 'Final 2/4 (Multiply): 36 × 24', start: 0, answer: 864, hint: '30×24=720; 6×24=144; 720+144=864.' },
            { prompt: 'Final 3/4 (Divide): 672 ÷ 16', start: 0, answer: 42, hint: '16×4=64 (rem 32); 32÷16=2 → 42.' },
            { prompt: 'Final 4/4 (Chain): 58 + 67 + 49 − 36', start: 0, answer: 138, hint: '58+67=125; +49=174; −36=138.' }
          ]
        }
      ]
    }
  ];

  // Flatten helper
  const ALL_LESSONS = [];
  LEVELS.forEach((lvl) => {
    lvl.lessons.forEach((lsn) => {
      ALL_LESSONS.push({ ...lsn, levelId: lvl.id, levelTitle: lvl.title, tier: lvl.tier });
    });
  });

  window.SorobanCurriculum = {
    LEVELS,
    ALL_LESSONS,
    getLessonById(id) {
      return ALL_LESSONS.find((l) => l.id === id) || ALL_LESSONS[0];
    }
  };
})();
