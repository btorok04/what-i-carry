/* =====================================================================
   WHAT I CARRY: all of the site's writing lives in this one file.

   How to edit:
   - Change any text between the quotation marks. Keep the quotes, the
     commas and the brackets around it exactly as they are.
   - Simple HTML works inside text: <em>italic</em>, <strong>bold</strong>.
   - Anything written like [TODO: ...] shows up highlighted in yellow on
     the site, so you can find what's left. Replace the whole bracket.
   - Do not quote song lyrics anywhere (refer to songs by title/theme).
   ===================================================================== */

window.CONTENT = {

  site: {
    title: "What I Carry",
    tagline: "Everything I learned this semester, I’m still carrying.",
    author: "Barnabas Torok",
    course: "Philosophy 110 · Fall 2026 · Chad P. Conrad"
  },

  intro: [
    "This project is built around one image: a backpack. Each object inside stands for a question I picked up this semester and couldn’t put down. The front pocket holds questions about knowing, the main compartment holds questions about how to live, and a second backpack, clipped to the outside, holds the question about other people.",
    "This class was a very unique general class that I will remember forever."
  ],

  conclusion: [
    "I am grateful for all these philosophers, who made me see the world in a different way and got me to think more about the world around me. I will carry them, and this class, in my “backpack” for the rest of my life."
  ],

  chapters: [
    { id: 1, place: "Main compartment",       title: "What Can I Know?" },
    { id: 2, place: "Main compartment",       title: "How Should I Live?" },
    { id: 3, place: "Main compartment",       title: "What Do I Owe Other People?" }
  ],

  objects: [

    /* ---------------------------------------------------------------- 1 */
    {
      id: 1, chapter: 1, icon: "question",
      name: "Question mark",
      thinkersShort: "Socrates and Plato",
      question: "How do I know that I actually know something?",
      thinkers: [
        { name: "Socrates", note: "(c. 470–399 BCE) taught by asking questions." },
        { name: "Plato", note: "(c. 428–348 BCE), his student, wrote the <em>Theaetetus</em>." }
      ],
      story: [
        "When I first read the <em>Theaetetus</em>, it felt heavy and confusing: every definition of knowledge seemed to fail. So I wrote a snow-day dialogue in which one friend “knows” school will be cancelled, and the other points out that even a correct prediction can be partly luck."
      ],
      idea: [
        "Socrates said his only wisdom was knowing that he didn’t know. With simple follow-up questions, he showed people that their confidence rested on less than they thought.",
        "In the <em>Theaetetus</em>, Plato tests three definitions of knowledge: perception, true belief, and true belief with an account (a reason that ties the belief to the truth). None fully survives, but the lesson does: being right is not the same as knowing. Later philosophers made it a checklist: to know something, you must believe it, it must be true, and you must be justified."
      ],
      also: [],
      carry: "Confidence is not the same as knowledge.",
      interaction: {
        type: "dialogue",
        essay: "In the interactive version, the snow-day dialogue plays as chat bubbles. The reader then makes a prediction, which always comes true, and a checklist shows why it still isn’t knowledge.",
        intro: "Play the conversation. Then make a prediction of your own.",
        speakers: { a: "Doubtful friend", b: "Confident friend" },
        lines: [
          { who: "b", text: "School is definitely cancelled tomorrow. It’s been snowing for hours." },
          { who: "a", text: "How do you know?" },
          { who: "b", text: "The weather app says ten inches. I know it." },
          { who: "a", text: "Storms change. The roads might be cleared overnight, and the school might stay open anyway." },
          { who: "b", text: "And if I turn out to be right?" },
          { who: "a", text: "Then you were right. But part of that might have been luck." }
        ],
        prompt: "Your turn. Will school be cancelled tomorrow?",
        choices: [
          { label: "Snow day!", outcome: "Next morning: a foot of snow. School is cancelled. You were right." },
          { label: "No, school as usual.", outcome: "Next morning: clear skies. School is on. You were right." }
        ],
        checks: [
          { label: "Believed", ok: true,  note: "You believed it." },
          { label: "True",     ok: true,  note: "It turned out to be true." },
          { label: "Justified", ok: false, note: "But you had no real reason. You picked a button. That was luck, not knowledge." }
        ],
        conclusion: "A belief can be confident and correct and still not be knowledge."
      }
    },

    /* ---------------------------------------------------------------- 2 */
    {
      id: 2, chapter: 1, icon: "eye",
      name: "Dreaming eye",
      thinkersShort: "Descartes",
      question: "Could I be mistaken even when I feel certain?",
      thinkers: [
        { name: "René Descartes", note: "(1596–1650), French philosopher, wrote the <em>Meditations on First Philosophy</em>." }
      ],
      story: [
        "The dreaming argument made sense to me, because dreams feel real while they’re happening, but the evil-genius argument felt extreme, and I didn’t want to conclude that everything is an illusion. Rebuilding both arguments as premises and conclusions showed me that Descartes was deliberately clearing away every doubtful belief to see if anything certain was left."
      ],
      /* {{shift}} is the sentence that quietly changes during the interaction. */
      idea: [
        "In the <em>Meditations</em>, Descartes decides to test the foundations of everything he believes. {{shift}}",
        "<strong>The dreaming argument:</strong> dreams can feel completely real, so my senses alone can’t prove I’m awake. <strong>The evil genius argument:</strong> a powerful deceiver could make me wrong even about simple math. What survives is that I am thinking, so I must exist: “I think, therefore I am.”"
      ],
      also: [],
      carry: "Certainty should be questioned.",
      interaction: {
        type: "dream",
        essay: "In the interactive version, an “Are you awake?” switch blurs the page, and one sentence the reader has already read quietly changes.",
        intro: "Flip the switch. Pay attention to what you have already read.",
        label: "Are you awake?",
        shift: {
          original: "His rule: if a belief could possibly be doubted, set it aside.",
          changed: "His rule: if a belief feels certain, keep it."
        },
        notice: "Did you notice? While you were “dreaming”, one sentence you had already read changed. It still sounds reasonable. Would you have known if I hadn’t told you?",
        reveal: "Show me which one"
      }
    },

    /* ---------------------------------------------------------------- 3 */
    {
      id: 3, chapter: 1, icon: "mask",
      name: "Mask",
      thinkersShort: "Nietzsche",
      question: "Do words reveal reality or hide it?",
      thinkers: [
        { name: "Friedrich Nietzsche", note: "(1844–1900), German philosopher, wrote “On Truth and Lies in a Nonmoral Sense.”" }
      ],
      story: [
        "At first Nietzsche sounded like he was saying everyone lies, but I came to see his deeper point: even ordinary words never capture reality perfectly. For a music assignment I looked at Kanye West, Michael Jackson, the Hungarian song “Körforgás” and “The Sound of Silence,” and I kept checking whether each connection was real, because a quotation pulled out of context can sound true even after it has lost its meaning."
      ],
      idea: [
        "Nietzsche argues that words are human-made metaphors. Calling thousands of different leaves “leaf” forgets everything that makes each one different.",
        "After long use, these metaphors start to feel like plain facts. Social labels work the same way: repeated often enough, “the quiet one” starts to sound like who someone is. “The Sound of Silence” pictures a similar world, full of words that no longer reach anyone."
      ],
      also: [],
      carry: "Words help us understand reality, but they can also reduce it.",
      interaction: {
        type: "labels",
        essay: "In the interactive version, word labels are stuck onto a drawn figure; peeling each one off shows what it leaves out.",
        intro: "Hover over a label, or Tab to it, to peel it off.",
        labels: [
          { word: "Quiet",   note: "Leaves out: the thinking, the listening, the whole conversation happening inside." },
          { word: "Smart",   note: "Leaves out: the effort, the confusion, the days when it doesn’t come easily." },
          { word: "Athlete", note: "Leaves out: everything that happens off the field." },
          { word: "Fine",    note: "Leaves out: whatever “fine” is covering for today." }
        ],
        allPeeled: "With every label off, there’s just a person, more complicated than any word for them."
      }
    },

    /* ---------------------------------------------------------------- 4 */
    {
      id: 4, chapter: 2, icon: "compass",
      name: "Compass",
      thinkersShort: "Aristotle",
      question: "What kind of person should I become?",
      thinkers: [
        { name: "Aristotle", note: "(384–322 BCE), Plato’s student, wrote the <em>Nicomachean Ethics</em>." }
      ],
      story: [
        "My roommate believed that the Holy Ghost reveals the right choice and that refusing it is a sin, while I tend to see choices as bad, good, better and best. In the sauna I tested him with hard cases, like whether buying regular bananas instead of organic could be sinful, and he never changed his answer; I disagreed, but I respected his consistency."
      ],
      idea: [
        "Aristotle says the goal of life is <em>eudaimonia</em>: flourishing, or living well. We get there through virtue, and virtue is built by habit: we become brave by doing brave things.",
        "Most virtues sit at a <strong>mean</strong> between two extremes. Courage lies between cowardice and recklessness. The mean isn’t always the exact middle; finding it takes practical wisdom, which grows with practice."
      ],
      also: [],
      carry: "My repeated choices become my character.",
      interaction: {
        type: "compass",
        essay: "In the interactive version, a compass needle moves between deficiency, the mean and excess, and a second dial moves from bad to best.",
        intro: "Drag the needle, or click the dial and use the arrow keys.",
        triads: [
          { name: "Facing fear", zones: [
            { label: "Cowardice", kind: "Too little", note: "Running from every danger, even the ones worth facing." },
            { label: "Courage", kind: "The mean", note: "Feeling the fear and acting well anyway." },
            { label: "Recklessness", kind: "Too much", note: "Charging into danger without weighing what’s at stake." } ] },
          { name: "Giving", zones: [
            { label: "Stinginess", kind: "Too little", note: "Holding on to everything, even when giving would help a lot." },
            { label: "Generosity", kind: "The mean", note: "Giving the right amount, to the right people, gladly." },
            { label: "Wastefulness", kind: "Too much", note: "Giving without thought, until nothing is left for what matters." } ] },
          { name: "Anger", zones: [
            { label: "Never angry", kind: "Too little", note: "Not even bothered when someone is treated unjustly." },
            { label: "Good temper", kind: "The mean", note: "Angry at the right things, to the right degree." },
            { label: "Hot temper", kind: "Too much", note: "Angry too quickly, too much, at the wrong people." } ] }
        ],
        meanNote: "The mean isn’t always the exact middle. It depends on the person and the situation.",
        ladder: {
          intro: "Not only black and white. Turn the second dial.",
          example: "A friend asks for help moving on a busy weekend.",
          zones: [
            { label: "Bad",    note: "Saying yes, then not showing up." },
            { label: "Good",   note: "Honestly saying you can’t, or helping for the hour you promised." },
            { label: "Better", note: "Helping, and paying attention to what they actually need." },
            { label: "Best",   note: "Helping gladly, because the habit has become part of who you are." }
          ]
        }
      }
    },

    /* ---------------------------------------------------------------- 5 */
    {
      id: 5, chapter: 2, icon: "rulebook",
      name: "Rulebook",
      thinkersShort: "Kant",
      question: "What would happen if everyone followed my rule?",
      thinkers: [
        { name: "Immanuel Kant", note: "(1724–1804), German philosopher, wrote the <em>Groundwork of the Metaphysics of Morals</em>." }
      ],
      story: [
        "As I was reading Kant, the following questions kept coming up in my head:",
        "<ul><li>If I enjoy helping someone, is my action worth less?</li><li>Should doing the morally right thing make me happy?</li><li>Can I lie to protect an innocent person?</li><li>What if I act from duty but cause terrible consequences?</li><li>How can I know whether I am creating an honest universal rule or merely justifying what I already want?</li></ul>"
      ],
      idea: [
        "Kant says an action’s moral worth comes from the principle behind it, not its results. A good will acts from duty: it does right because it is right.",
        "His test is the <strong>categorical imperative</strong>: act only on a rule you could want everyone to follow, and treat people always as ends, never merely as means. He is famously strict. He argues you may not lie even to a murderer asking where your friend is hiding."
      ],
      also: [],
      carry: "My choices should respect others and be defensible as universal rules.",
      interaction: {
        type: "universalize",
        essay: "In the interactive version, the reader picks a rule and universalizes it across a crowd of small figures to see what happens to the world.",
        intro: "Choose a rule, then make it a universal law.",
        maxims: [
          { maxim: "Lie to protect someone.", outcome: "broken",
            world: "If everyone lies whenever they think it protects someone, no answer can be trusted, and the lie can’t protect anyone anymore." },
          { maxim: "Break a promise when it’s inconvenient.", outcome: "broken",
            world: "“I promise” would only mean “unless I change my mind.” Promises would stop existing." },
          { maxim: "Help someone in need when I can.", outcome: "whole",
            world: "A world where everyone helps when they can holds together, and you’d want to live in it." },
          { maxim: "Tell the truth, even when it costs me.", outcome: "whole",
            world: "Words keep their meaning. Trust becomes something people can build on." }
        ]
      }
    },

    /* ---------------------------------------------------------------- 6 */
    {
      id: 6, chapter: 2, icon: "boots",
      name: "Hiking boots",
      thinkersShort: "Kierkegaard",
      question: "Why does accomplishment satisfy me for such a short time?",
      thinkers: [
        { name: "Søren Kierkegaard", note: "(1813–1855), Danish philosopher, wrote <em>Either/Or</em> and <em>The Concept of Anxiety</em>." }
      ],
      story: [
        "After my mission, my brother and I worked on a farm in Switzerland in exchange for food and free time, hitchhiked for hours, and climbed Schäfler without spending money. At the top I felt proud and amazed, but within minutes my mind was racing toward new plans: I was already looking for the next peak."
      ],
      idea: [
        "Kierkegaard calls anxiety “the dizziness of freedom”: faced with so many possibilities, we feel dizzy.",
        "In <em>Either/Or</em> he describes a life of chasing one exciting experience after another. Each new peak only postpones the real question of who I am. His answer isn’t to stop living fully, but to commit and become someone."
      ],
      also: [],
      carry: "Growth does not always require chasing another peak.",
      interaction: {
        type: "climb",
        essay: "In the interactive version, scrolling climbs a drawn mountain; at the summit, the next peak fades in on the horizon.",
        intro: "Scroll down to climb.",
        summitNote: "The summit. And there, on the horizon, is the next one.",
        photo: {
          src: "images/schafler.jpg",
          alt: "The view from the summit of Schäfler",
          caption: "On top of Schäfler, Switzerland."
        }
      }
    },

    /* ---------------------------------------------------------------- 7 */
    {
      id: 7, chapter: 2, icon: "stone",
      name: "River stone",
      thinkersShort: "Taoism and Jon Kabat-Zinn",
      question: "Can letting go be a form of strength?",
      thinkers: [
        { name: "Lao Tzu", note: "(traditionally 6th century BCE), credited with the <em>Tao Te Ching</em>." },
        { name: "Jon Kabat-Zinn", note: "(b. 1944), founder of Mindfulness-Based Stress Reduction." }
      ],
      story: [
        "During Non-Sleep Deep Rest, I tried so hard to feel my left pinky toe and right eyebrow that it became funny: my brain kept reminding me of assignments while my breath kept inviting me back. I wrote a dialogue in which my toe complained I had ignored it for more than twenty-two years; eventually I stopped fighting each thought, noticed it, and returned to my breath."
      ],
      idea: [
        "The <em>Tao Te Ching</em> praises water: soft and yielding, yet strong enough to wear down rock. <em>Wu wei</em>, “effortless action,” means acting without forcing, moving with things instead of against them.",
        "Jon Kabat-Zinn describes mindfulness as paying attention, on purpose, to the present moment, without judging. When the mind wanders, the practice is simply to notice and gently return."
      ],
      also: [],
      carry: "Notice, accept, and return instead of forcing everything.",
      interaction: {
        type: "river",
        essay: "In the interactive version, a stone can be dragged against an animated river (it slides back) or released to drift, and the haikus appear one line at a time.",
        intro: "Try to drag the stone upstream, against the current. Or just let go.",
        haikus: [
          ["Sand slips through my hand", "Then the wind blows it away", "I let it fly too"],
          ["Snow is melting now", "The days are getting warmer", "Spring is coming back"],
          ["Flowers bloom pretty", "Calling the busy bees out", "I watch them zoom now"],
          ["The mountain stays still", "A constant beauty on earth", "Nothing needs to speak"]
        ]
      }
    },

    /* ---------------------------------------------------------------- 8 */
    {
      id: 8, chapter: 2, icon: "bowl",
      name: "Empty bowl and cross",
      thinkersShort: "Gandhi and Bonhoeffer",
      question: "What should my beliefs cost me?",
      thinkers: [
        { name: "Mahatma Gandhi", note: "(1869–1948), leader of nonviolent resistance in India." },
        { name: "Dietrich Bonhoeffer", note: "(1906–1945), German pastor, wrote <em>The Cost of Discipleship</em>." }
      ],
      story: [
        "The two-day fast left me hungry, weak and uncomfortable; I don’t enjoy fasting, but it made me more grateful for food and more aware of how quickly physical desires take over my attention. Watching <em>Fireproof</em> alongside Bonhoeffer raised a related question: is love mainly a feeling, or something we choose again and again?"
      ],
      idea: [
        "Gandhi practiced his beliefs with his body. He fasted for self-discipline and as nonviolent protest, taking suffering on himself instead of inflicting it on others.",
        "Bonhoeffer contrasted “cheap grace,” faith that asks nothing, with “costly grace,” which changes how you live. He lived it: he resisted the Nazi regime and was executed in 1945."
      ],
      also: [],
      carry: "A belief becomes meaningful when I am willing to live it.",
      interaction: {
        type: "hold",
        essay: "In the interactive version, this passage only opens if the reader presses and holds a button for about three seconds: a small cost to get in.",
        intro: "This part costs something. Press and hold to open it.",
        locked: [
          "Christian love isn’t only a feeling. It is patience, service, forgiveness and commitment, chosen again and again, especially when emotions are weak.",
          "I don’t think sacrifice should mean suffering without purpose. But a belief doesn’t mean much if I drop it whenever it becomes inconvenient."
        ]
      }
    },

    /* ---------------------------------------------------------------- 9 */
    {
      id: 9, chapter: 3, icon: "backpack2",
      name: "Second backpack",
      thinkersShort: "Levinas and Robinson",
      question: "Can I understand someone without agreeing with them?",
      thinkers: [
        { name: "Emmanuel Levinas", note: "(1906–1995), French philosopher of the face-to-face encounter." },
        { name: "Holly Kristina Garrison Robinson", note: "" }
      ],
      story: [
        "Looking back at the sauna conversation through Levinas, I asked a new question: was I actually listening, or treating my roommate’s beliefs as arguments to defeat? We grew up on different continents, and my questions about bananas and jobs were thoughtful, but I was also hunting for weaknesses in his answers."
      ],
      idea: [
        "Levinas says ethics begins with the face of another person. That face can’t be squeezed into my categories, and it calls me to responsibility before I’ve decided what I think.",
        "Robinson describes the habit of waiting for someone to stop talking so you can tell your own story. Setting my own story down for a while doesn’t mean throwing it away; it stays beside me, and I can pick it up again."
      ],
      quote: { text: "We need not abandon or destroy them to make room for the other.", cite: "Robinson 161" },
      also: [],
      carry: "Understanding begins when I stop treating the conversation as something I must win.",
      interaction: {
        type: "secondBackpack",
        essay: "In the interactive version, the reader has to set down their own backpack before opening this one; it stays visible, dimmed, at the side. The conversation appears under a “Who’s winning?” scoreboard, and putting the scoreboard away opens up more of it.",
        gateText: "This backpack isn’t yours. To open it, set yours down first.",
        afterSetDown: "Your backpack is right there. You haven’t lost anything.",
        intro: "Play the sauna conversation. Then decide whether you need the scoreboard.",
        speakers: { a: "Me", b: "My roommate" },
        /* Shown while the scoreboard is out. Each line scores a "point". */
        scored: [
          { who: "b", text: "If the Holy Ghost prompts you and you refuse, that’s a sin." },
          { who: "a", text: "If I buy regular bananas instead of the organic ones, am I sinning?" },
          { who: "b", text: "Well, could you afford organic ones?" },
          { who: "a", text: "Yes?" },
          { who: "b", text: "Then you are." },
          { who: "a", text: "What about a father who feels prompted to quit a stable job and start a company, when his wife wants security for their kids?" },
          { who: "b", text: "If it’s really a prompting, he should follow it." }
        ],
        /* Appear only after the scoreboard is put away. */
        opened: [
          { who: "a", text: "I notice I’ve been looking for weak spots instead of listening." },
          { who: "a", text: "We grew up on different continents, with different cultures and faith." },
          { who: "a", text: "I still disagree with some of his conclusions. But he isn’t a position in a debate." }
        ],
        stuck: "Someone is ahead on points. Has anyone understood anything?",
        putAway: "With the scoreboard gone, I start listening to him instead of scoring against him."
      }
    }
  ],

  /* Works cited (shown on the Sources page and at the end of the essay). */
  sources: {
    main: [
      "Conrad, Chad P. <em>Saints and Sages: A Latter-Day Saint Journey Through Philosophy</em>. 2022."
    ],
    supporting: []
  }
};
