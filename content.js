/* =====================================================================
   WHAT I CARRY: all of the site's writing lives in this one file.

   How to edit:
   - Change any text between the quotation marks. Keep the quotes, the
     commas and the brackets around it exactly as they are.
   - Simple HTML works inside text: <em>italic</em>, <strong>bold</strong>.
   - Anything written like [TODO: ...] shows up highlighted in yellow on
     the site, so you can find what's left. Replace the whole bracket,
     including [TODO: and ], with your own words.
   - A list of paragraphs looks like:  ["First paragraph.", "Second."]
     Add a paragraph by adding a comma and another "..." string.
   - Do not quote song lyrics anywhere (refer to songs by title/theme).
   ===================================================================== */

window.CONTENT = {

  site: {
    title: "What I Carry",
    tagline: "Everything I learned this semester, I’m still carrying.",
    author: "[TODO: your name]",
    course: "[TODO: course name · professor · semester]"
  },

  /* Shown at the start of the "Read as essay" page. */
  intro: [
    "This project is built around a single image: a backpack. Over the semester I kept picking up questions that I could not put down, so I packed each one as an object. The front pocket holds the questions about knowledge, the main compartment holds the questions about how to live, and a second backpack, clipped to the outside, holds the question about other people.",
    "[TODO: intro: in your own words, what this class was for you, why you chose a backpack, and what you hope a reader notices]"
  ],

  /* Shown on the final reflection page and at the end of the essay. */
  conclusion: [
    "[TODO: my conclusion: looking at the whole packing list, what has changed in how you think and live? What will you keep carrying after the semester ends?]"
  ],

  chapters: [
    { id: 1, place: "Front pocket",             title: "What Can I Know?" },
    { id: 2, place: "Main compartment",         title: "How Should I Live?" },
    { id: 3, place: "Clipped to the outside",   title: "What Do I Owe Other People?" }
  ],

  objects: [

    /* ---------------------------------------------------------------- 1 */
    {
      id: 1, chapter: 1, icon: "question",
      name: "Question mark",
      thinkersShort: "Socrates and Plato",
      question: "How do I know that I actually know something?",
      thinkers: [
        { name: "Socrates", note: "(c. 470–399 BCE), the Athenian who taught by asking questions and wrote nothing himself. We know him through his student’s dialogues." },
        { name: "Plato", note: "(c. 428–348 BCE), Socrates’ student, who wrote the <em>Theaetetus</em>, a whole dialogue about what knowledge is." }
      ],
      story: [
        "[TODO: set up your snow-day story in your own words: when it happened, who you were talking with, and what you predicted. The dialogue itself goes in the interaction below.]"
      ],
      idea: [
        "Socrates said that the only wisdom he could claim was knowing that he did not know. In Plato’s dialogues he talks with people who are sure they know what courage, justice or piety is, and with a few simple follow-up questions he shows that their confidence rests on much less than they thought. The point is not to embarrass anyone. It is to clear away false certainty so that real inquiry can begin.",
        "In the <em>Theaetetus</em>, Socrates and a young mathematician try to define knowledge itself. Knowledge cannot simply be perception, and it cannot simply be true belief: a jury talked into a verdict by a clever speaker might reach the right answer without knowing what really happened. So they try “true belief with an account” (a <em>logos</em>), meaning a reason that ties the belief to the truth. The dialogue ends without a definition that survives every objection, but it leaves a lasting lesson: being right is not the same as knowing.",
        "Later philosophers turned that lesson into a checklist. To know something, you must believe it, it must be true, and you must be justified in believing it. A lucky guess passes the first two tests and fails the third."
      ],
      also: [],
      carry: "Confidence is not the same as knowledge.",
      interaction: {
        type: "dialogue",
        essay: "In the interactive version, the snow-day conversation plays as chat bubbles. The reader then makes a prediction, which always comes true, and a checklist shows why it still isn’t knowledge.",
        intro: "Play the conversation. Then make a prediction of your own.",
        speakers: { a: "Me", b: "[TODO: name, or “My friend”]" },
        lines: [
          { who: "b", text: "[TODO: paste dialogue: line 1]" },
          { who: "a", text: "[TODO: line 2]" },
          { who: "b", text: "[TODO: line 3]" },
          { who: "a", text: "[TODO: line 4 (add or remove lines as needed)]" }
        ],
        prompt: "Your turn. Will school be cancelled tomorrow?",
        choices: [
          { label: "Snow day!", outcome: "Next morning: a foot of snow. School is cancelled. You were right." },
          { label: "No, school as usual.", outcome: "Next morning: clear skies. School is on. You were right." }
        ],
        checks: [
          { label: "Believed", ok: true,  note: "You believed it." },
          { label: "True",     ok: true,  note: "It turned out to be true." },
          { label: "Justified", ok: false, note: "But you had no good reason to expect it. You picked a button. That was luck, not knowledge." }
        ],
        conclusion: "A belief can be confident and correct and still not be knowledge. Knowledge needs the right connection to the truth, not just a lucky match."
      }
    },

    /* ---------------------------------------------------------------- 2 */
    {
      id: 2, chapter: 1, icon: "eye",
      name: "Dreaming eye",
      thinkersShort: "Descartes",
      question: "Could I be mistaken even when I feel certain?",
      thinkers: [
        { name: "René Descartes", note: "(1596–1650), French philosopher and mathematician, author of the <em>Meditations on First Philosophy</em> (1641)." }
      ],
      story: [
        "[TODO: my reflection: a time you felt completely certain and turned out to be wrong, and how Descartes changed the way you examine the foundations of your beliefs]"
      ],
      /* {{shift}} is replaced by the sentence in interaction.shift below.
         During the interaction it quietly changes. Keep {{shift}} somewhere. */
      idea: [
        "In the <em>Meditations</em>, Descartes decides that, once in his life, he will tear down everything he believes and rebuild from the foundations. Instead of checking every belief one by one, he tests the foundations they rest on. {{shift}}",
        "<strong>The dreaming argument.</strong> Descartes notices that he has often dreamed he was sitting by the fire, dressed, holding a sheet of paper, when he was actually asleep in bed. Since there is no sure sign that separates waking from dreaming, his senses cannot give him certainty that the world is the way it appears.",
        "<strong>The evil genius argument.</strong> Now suppose a powerful and deceptive being were feeding him false experiences, even making him wrong about simple arithmetic. Then almost everything could be doubted. What survives is the fact that he is thinking: even a deceived mind has to exist in order to be deceived. “I think, therefore I am” becomes the one foundation he can build on.",
        "The lasting lesson is the method more than the conclusion. Certainty is a feeling, and a feeling can be examined."
      ],
      also: [],
      carry: "Certainty should be questioned.",
      interaction: {
        type: "dream",
        essay: "In the interactive version, an “Are you awake?” switch blurs the page, and one sentence the reader has already read quietly changes.",
        intro: "Flip the switch. Pay attention to what you have already read.",
        label: "Are you awake?",
        shift: {
          original: "His rule was simple: if a belief could possibly be doubted, he would set it aside.",
          changed: "His rule was simple: if a belief felt certain, he would keep it."
        },
        notice: "Did you notice? While you were “dreaming”, one sentence you had already read on this page changed. It still looks perfectly reasonable. Would you have known if I hadn’t told you?",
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
        { name: "Friedrich Nietzsche", note: "(1844–1900), German philosopher, author of the essay “On Truth and Lies in a Nonmoral Sense” (1873)." }
      ],
      story: [
        "[TODO: my examples: labels that have been put on you, or that you have put on others, that started to feel like facts. What did they leave out?]",
        "[TODO: how “The Sound of Silence” connects to this for you. Refer to the song by title and theme only; don’t quote the lyrics.]"
      ],
      idea: [
        "In “On Truth and Lies in a Nonmoral Sense,” Nietzsche argues that words do not mirror things. A nerve stimulus becomes an image, the image becomes a sound, and the sound becomes a word, and each step is a leap, a kind of metaphor. When we call thousands of different leaves “leaf,” the word forgets everything that makes each one different.",
        "A community keeps using the same metaphors until it forgets they were ever metaphors. Nietzsche compares such truths to old coins that have been handled so long their picture has worn off, so they now count only as metal. Words are useful, even necessary. The danger is mistaking the label for the thing.",
        "Simon &amp; Garfunkel’s song “The Sound of Silence” circles the same worry. It pictures a crowd surrounded by words that no longer reach anyone, where people go through the motions of talking and listening without real contact. Social labels work the same way: repeated often enough, “the quiet one” or “the smart one” stops sounding like a description and starts sounding like a fact about who someone is."
      ],
      also: [
        { who: "Conrad", note: "[TODO: one line on how Conrad connects here (or move this note to another object)]" }
      ],
      carry: "Words help us understand reality, but they can also reduce it.",
      interaction: {
        type: "labels",
        essay: "In the interactive version, word labels are stuck onto a drawn figure; peeling each one off shows what it leaves out.",
        intro: "Hover over a label, or move to it with the Tab key, to peel it off. [TODO: replace these example labels with your own]",
        labels: [
          { word: "Quiet",     note: "Leaves out: the thinking, the listening, the whole conversation happening inside." },
          { word: "Smart",     note: "Leaves out: the effort, the confusion, the days when it doesn’t come easily." },
          { word: "Athlete",   note: "Leaves out: everything that happens off the field." },
          { word: "Fine",      note: "Leaves out: whatever “fine” is covering for today." },
          { word: "[TODO: label]", note: "[TODO: what this label leaves out]" }
        ],
        allPeeled: "With every label off, there’s just a person: more complicated, and more interesting, than any word for them."
      }
    },

    /* ---------------------------------------------------------------- 4 */
    {
      id: 4, chapter: 2, icon: "compass",
      name: "Compass",
      thinkersShort: "Aristotle",
      question: "What kind of person should I become?",
      thinkers: [
        { name: "Aristotle", note: "(384–322 BCE), Plato’s student and tutor to Alexander the Great, author of the <em>Nicomachean Ethics</em>." }
      ],
      story: [
        "[TODO: my reflection: your belief that morality can be bad, good, better and best, not only black and white, and an example of it from your own life]"
      ],
      idea: [
        "The <em>Nicomachean Ethics</em> begins by asking what everything we do is ultimately for. Aristotle’s answer is <em>eudaimonia</em>, usually translated “happiness” but closer to “flourishing” or “living well.” It is not a good mood that lasts an afternoon. It is a whole life lived in accordance with virtue.",
        "For Aristotle, virtue is a settled state of character, and it is built by practice: we become just by doing just acts, and brave by doing brave acts. Character is not something you either have or don’t. It is something your habits slowly make.",
        "Most virtues sit at a <strong>mean</strong> between two vices, one of deficiency and one of excess. Courage lies between cowardice and recklessness; generosity lies between stinginess and wastefulness. The mean is not a mathematical midpoint. It is “relative to us”: what courage asks of a person depends on who they are and what the situation is, and finding it takes practical wisdom (<em>phronesis</em>).",
        "Ethics on this picture is not a switch between right and wrong. It is a range that a person can keep moving along."
      ],
      also: [
        { who: "Riddle", note: "[TODO: one line on how Riddle connects here (or move this note to another object)]" }
      ],
      carry: "My repeated choices become my character.",
      interaction: {
        type: "compass",
        essay: "In the interactive version, a compass needle moves between deficiency, the mean and excess for several virtues, and a second dial moves from bad to best.",
        intro: "Drag the needle, or click the dial and use the arrow keys.",
        triads: [
          { name: "Facing fear", zones: [
            { label: "Cowardice", kind: "Deficiency", note: "Running from every danger, even the ones worth facing." },
            { label: "Courage", kind: "The mean", note: "Feeling the fear and acting well anyway, for the right reason, at the right time." },
            { label: "Recklessness", kind: "Excess", note: "Charging into danger without weighing what is actually at stake." } ] },
          { name: "Giving", zones: [
            { label: "Stinginess", kind: "Deficiency", note: "Holding on to everything, even when giving would cost little and help a lot." },
            { label: "Generosity", kind: "The mean", note: "Giving the right amount, to the right people, gladly." },
            { label: "Wastefulness", kind: "Excess", note: "Giving without thought, until there is nothing left for what matters." } ] },
          { name: "Talking about yourself", zones: [
            { label: "False modesty", kind: "Deficiency", note: "Pretending to be less than you are." },
            { label: "Truthfulness", kind: "The mean", note: "Being honest about yourself, neither shrinking nor inflating." },
            { label: "Boastfulness", kind: "Excess", note: "Claiming more than is true." } ] },
          { name: "Anger", zones: [
            { label: "Never angry", kind: "Deficiency", note: "Not even bothered when someone is treated unjustly." },
            { label: "Good temper", kind: "The mean", note: "Angry at the right things, to the right degree, for the right length of time." },
            { label: "Hot temper", kind: "Excess", note: "Angry too quickly, too much, and at the wrong people." } ] }
        ],
        meanNote: "Notice that the mean isn’t always the exact middle. For Aristotle it is “relative to us” and to the situation.",
        ladder: {
          intro: "Not only black and white. Turn the second dial. [TODO: replace this example with one of your own]",
          example: "Example: a friend asks for help moving on a busy weekend.",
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
        { name: "Immanuel Kant", note: "(1724–1804), German philosopher, author of the <em>Groundwork of the Metaphysics of Morals</em> (1785)." }
      ],
      story: [
        "[TODO: my questions in my words: is it wrong to lie to protect someone?]",
        "[TODO: does enjoying service make it less moral? (Kant says helping only because you enjoy it lacks true moral worth.) What do you think?]",
        "[TODO: if I act from duty and the results turn out badly, did I still do the right thing?]"
      ],
      idea: [
        "Kant argues that the moral worth of an action does not come from its results but from the principle behind it. A good will acts <em>from duty</em>: it does the right thing because it is right, not because it pays off. He even says that someone who helps others only because they enjoy it is acting kindly, but not yet from duty, so the action, though lovely, lacks true moral worth.",
        "The test for a principle is the <strong>categorical imperative</strong>. In its first form: act only on a maxim (a personal rule) that you could will to become a universal law. Imagine everyone following your rule. If it would undermine itself (if everyone made false promises, no one would believe a promise, so false promising would stop working), it fails.",
        "In its second form: treat humanity, in yourself and in others, always as an end and never merely as a means. People are not tools for my goals, even when the goals are good.",
        "Kant is famously strict. In a late essay he argues that you may not lie even to a murderer who asks where your friend is hiding. Many readers find that hard to accept, which makes it a good place to push on his theory."
      ],
      also: [],
      carry: "My choices should respect others and be defensible as universal rules.",
      interaction: {
        type: "universalize",
        essay: "In the interactive version, the reader picks a maxim and universalizes it across a crowd of small figures to see what happens to the world.",
        intro: "Choose a maxim, then make it a universal law.",
        maxims: [
          { maxim: "Lie to protect someone.", outcome: "broken",
            world: "If everyone lies whenever they think it protects someone, “they aren’t here” means nothing. Any answer might be a protective lie, so no one trusts any answer, and the lie can’t protect anyone anymore." },
          { maxim: "Break a promise when it becomes inconvenient.", outcome: "broken",
            world: "If everyone did this, “I promise” would only mean “unless I change my mind.” Promises would stop existing." },
          { maxim: "Use people when it helps me get ahead.", outcome: "broken",
            world: "Everyone becomes a tool for someone else. Even if the world kept running, it treats people merely as means, and fails Kant’s second test." },
          { maxim: "Help someone in need when I can.", outcome: "whole",
            world: "A world where everyone helps when they can holds together, and you would want to live in it yourself." },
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
        { name: "Søren Kierkegaard", note: "(1813–1855), Danish philosopher, author of <em>Either/Or</em> (1843) and <em>The Concept of Anxiety</em> (1844)." }
      ],
      story: [
        "[TODO: story: reaching the top of Schäfler, what you saw and felt there, and how quickly your mind jumped to the next adventure]"
      ],
      idea: [
        "Kierkegaard wrote about what it feels like to be a person who has to choose. In <em>The Concept of Anxiety</em> he describes anxiety as “the dizziness of freedom.” Standing at the edge of what is possible, you feel dizzy not because something is wrong, but because so much could happen.",
        "In <em>Either/Or</em> he describes the “aesthetic” way of life: moving from one interesting experience to the next, always chasing the next thing so as not to be bored. The trouble is that each new peak only postpones the question of who you are. An abundance of options doesn’t satisfy desire. It multiplies it.",
        "Kierkegaard’s answer is not to stop living fully. It is to choose yourself: to commit to something and become someone, instead of staying forever at the edge of the next possibility."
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
          alt: "[TODO: describe your photo from the top of Schäfler]",
          caption: "[TODO: photo caption, e.g. the view from Schäfler]"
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
        { name: "Lao Tzu", note: "(traditionally 6th century BCE), the sage to whom the <em>Tao Te Ching</em> is attributed." },
        { name: "Jon Kabat-Zinn", note: "(b. 1944), founder of Mindfulness-Based Stress Reduction and author of <em>Wherever You Go, There You Are</em> (1994)." }
      ],
      story: [
        "[TODO: my meditation experience]",
        "[TODO: my conversation with my left pinky toe: the light, human moment about noticing]"
      ],
      idea: [
        "The <em>Tao Te Ching</em> keeps returning to water. Nothing is softer or more yielding than water, yet nothing is better at wearing down what is hard. Water doesn’t fight the rock. It finds a way around, and over time it reshapes the canyon.",
        "This connects to <em>wu wei</em>, often translated “non-action” or “effortless action.” It does not mean doing nothing. It means acting without forcing, moving with the way things are going instead of against them. The flexible tree bends in the storm; the rigid one snaps.",
        "Jon Kabat-Zinn describes mindfulness as paying attention on purpose, in the present moment, without judging. In meditation the mind wanders again and again. The practice is not to stop it from wandering but to notice that it has, accept it, and gently return."
      ],
      also: [
        { who: "Weil", note: "[TODO: one line on how Weil connects to attention and noticing (or move this note to another object)]" }
      ],
      carry: "Notice, accept, and return instead of forcing everything.",
      interaction: {
        type: "river",
        essay: "In the interactive version, a stone can be dragged against an animated river (it slides back) or released to drift, and the haikus appear one line at a time.",
        intro: "Try to drag the stone upstream, against the current. Or just let go.",
        haikus: [
          ["[TODO: haiku 1, line 1]", "[TODO: haiku 1, line 2]", "[TODO: haiku 1, line 3]"],
          ["[TODO: haiku 2, line 1]", "[TODO: haiku 2, line 2]", "[TODO: haiku 2, line 3]"]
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
        { name: "Mahatma Gandhi", note: "(1869–1948), leader of India’s independence movement and of nonviolent resistance (<em>satyagraha</em>)." },
        { name: "Dietrich Bonhoeffer", note: "(1906–1945), German Lutheran pastor and theologian, author of <em>The Cost of Discipleship</em> (1937)." }
      ],
      story: [
        "[TODO: my fasting experience: what it cost you and what it showed you]"
      ],
      idea: [
        "For Gandhi, a belief was something you practiced with your body. He fasted many times, for self-purification and as nonviolent protest, including fasts to stop violence between communities. Fasting trained self-control, and it was a way of taking suffering on yourself instead of inflicting it on others.",
        "Bonhoeffer wrote <em>The Cost of Discipleship</em> while most of the German church was making its peace with the Nazi regime. He contrasted “cheap grace” (forgiveness without repentance, a faith that asks nothing) with “costly grace,” which calls a person to follow and changes how they live. Bonhoeffer lived what he wrote: he joined the resistance and was executed in 1945.",
        "Both of them treat love as active. It is not a feeling you have once but a choice you keep making, and it usually costs something: time, comfort, appetite, safety."
      ],
      also: [
        { who: "Hafen", note: "[TODO: one line on how Hafen connects to grace and sacrifice (or move this note to another object)]" }
      ],
      carry: "A belief becomes meaningful when I am willing to live it.",
      interaction: {
        type: "hold",
        essay: "In the interactive version, this passage only opens if the reader presses and holds a button for about three seconds: a small cost to get in.",
        intro: "This part costs something. Press and hold to open it.",
        locked: [
          "Cheap grace is believing something without letting it change anything. Costly grace is when the belief starts rearranging your day.",
          "Love works the same way. It isn’t proved once. It asks for repeated choices and small sacrifices, again and again.",
          "[TODO: what you would keep choosing even when it costs you]"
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
        { name: "Emmanuel Levinas", note: "(1906–1995), French philosopher who placed ethics in the face-to-face encounter, author of <em>Totality and Infinity</em> (1961)." },
        { name: "Robinson", note: "[TODO: full name, dates, and the work quoted]" }
      ],
      story: [
        "[TODO: story: the sauna conversation with your roommate. What did you disagree about, and what changed when you stopped trying to win?]"
      ],
      idea: [
        "Levinas argued that ethics begins before theory, in the encounter with another person’s face. The face of the other is not something I can fully understand or fit into my categories. It is exposed and vulnerable, and it makes a claim on me. That claim comes first: before I decide what I think, I am already responsible to this person.",
        "That makes real understanding a kind of hospitality. I don’t have to agree with someone to listen to them, and I don’t have to give up who I am. I only have to stop making the conversation about me for a while.",
        "Setting down my own context is not the same as throwing it away. It stays right beside me, and I can pick it up again afterwards."
      ],
      quote: { text: "We need not abandon or destroy them to make room for the other.", cite: "Robinson 161" },
      also: [
        { who: "Terry Warner", note: "[TODO: one line on how Warner connects to seeing someone as a person (or move this note to another object)]" }
      ],
      carry: "Understanding begins when I stop treating the conversation as something I must win.",
      interaction: {
        type: "secondBackpack",
        essay: "In the interactive version, the reader has to set down their own backpack before opening this one. It stays visible, dimmed, at the side. The conversation then appears under a “Who’s winning?” scoreboard; putting the scoreboard away opens up more of it.",
        gateText: "This backpack isn’t yours. To open it, you’ll have to set yours down first.",
        afterSetDown: "Your backpack is right there. You haven’t lost anything.",
        intro: "Play the conversation. Watch the scoreboard. Then decide whether you need it.",
        speakers: { a: "Me", b: "[TODO: roommate’s name]" },
        /* Lines shown while the scoreboard is out. Each one scores a "point". */
        scored: [
          { who: "b", text: "[TODO: something your roommate said]" },
          { who: "a", text: "[TODO: your comeback while trying to win]" },
          { who: "b", text: "[TODO: their counterpoint]" },
          { who: "a", text: "[TODO: your next point]" }
        ],
        /* Lines that only appear after the scoreboard is put away. */
        opened: [
          { who: "a", text: "[TODO: a question you asked once you stopped keeping score]" },
          { who: "b", text: "[TODO: what your roommate shared then]" },
          { who: "a", text: "[TODO: what you understood, even without agreeing]" }
        ],
        stuck: "Someone is ahead on points. Has anyone understood anything?",
        putAway: "With the scoreboard gone, more of the conversation opens up."
      }
    }
  ],

  /* Sources page (the tag sewn inside the backpack) and end of the essay.
     MLA 9: Author Last, First. Title. Translated by Name, Publisher, Year. */
  sources: {
    main: [
      "Plato. <em>Theaetetus</em>. Translated by [TODO: translator], [TODO: publisher, year].",
      "Descartes, René. <em>Meditations on First Philosophy</em>. Translated by [TODO: translator], [TODO: publisher, year].",
      "Nietzsche, Friedrich. “On Truth and Lies in a Nonmoral Sense.” [TODO: collection, translator, publisher, year, pages].",
      "Aristotle. <em>Nicomachean Ethics</em>. Translated by [TODO: translator], [TODO: publisher, year].",
      "Kant, Immanuel. <em>Groundwork of the Metaphysics of Morals</em>. Translated by [TODO: translator], [TODO: publisher, year].",
      "Kierkegaard, Søren. <em>The Concept of Anxiety</em>. Translated by [TODO: translator], [TODO: publisher, year]. [TODO: add <em>Either/Or</em> if you cite it]",
      "Lao Tzu. <em>Tao Te Ching</em>. Translated by [TODO: translator], [TODO: publisher, year].",
      "Kabat-Zinn, Jon. <em>Wherever You Go, There You Are</em>. [TODO: publisher, year].",
      "Gandhi, Mohandas K. [TODO: title of the work you used, e.g. his autobiography], [TODO: publisher, year].",
      "Bonhoeffer, Dietrich. <em>The Cost of Discipleship</em>. Translated by [TODO: translator], [TODO: publisher, year].",
      "Levinas, Emmanuel. [TODO: title], translated by [TODO: translator], [TODO: publisher, year].",
      "Robinson, [TODO: first name]. [TODO: title], [TODO: publisher, year]. (Quoted from p. 161.)",
      "Simon &amp; Garfunkel. “The Sound of Silence.” [TODO: album, label, year]."
    ],
    supporting: [
      "Weil, [TODO: full citation].",
      "Warner, Terry. [TODO: full citation].",
      "Riddle, [TODO: full citation].",
      "Conrad, [TODO: full citation].",
      "Hafen, [TODO: full citation]."
    ]
  }
};
