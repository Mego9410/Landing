import { S } from "./sources";
import type { Guide } from "./types";

// January 2027 batch: resolution-season searches about keeping weight off in general. These don't name any medicine, so
// they can be shared from Instagram, forums and press pitches under the UK rules on advertising prescription medicines.

const MOVE_SAFELY = "Check with your GP first if you have a health condition. Stop if anything hurts, you feel dizzy or have chest pain.";
const EATING_SUPPORT = "If thoughts about food or your body feel overwhelming, talk to your GP, or contact Beat, the UK's eating disorder charity.";

export const SCHEDULED_5: Guide[] = [
  {
    slug: "weight-creeping-back-after-christmas",
    title: "Weight creeping back after Christmas? A kind first week",
    metaTitle: "Weight gain after Christmas: a kind first week back",
    description: "Noticed the scales go up over Christmas? Why much of it may not be fat, and a gentle seven-day plan to get your usual routines going again.",
    category: "Keeping it off",
    keywords: ["weight gain after christmas", "put weight back on over christmas", "how to lose christmas weight", "weight creeping back up", "getting back into routine after christmas"],
    published: "2027-01-05", updated: "2027-01-05",
    summary: [
      "Weight can move by a kilo or more in a day with water, salt and sleep, so a post-Christmas number isn't the whole story.",
      "You don't need a detox or a strict January. Your usual meals and routines are enough to start.",
      "Pick one small thing a day for a week, beginning with breakfast.",
      "Look at the trend over a couple of weeks, or skip weighing altogether.",
    ],
    sections: [
      { heading: "What the scales are telling you", blocks: [
        "Rich food, salty snacks, a few drinks and late nights can all move the scales by a kilo or more, and much of that is water and food in your system rather than fat. It often settles as ordinary days return.",
        "Some of the change may be real, and that's fine too. A couple of weeks of celebrating is a small part of a year. What you do most days matters far more. If you weigh yourself, [a 7-day average](/guides/weight-after-stopping-glp-1) shows more than any single morning.",
      ] },
      { heading: "Why a strict January tends to be hard work", blocks: [
        "Cutting right back often makes people hungrier and more tired, which makes the plan harder to keep. When the rules are very tight, one off day can feel like the end of it.",
        "Going back to what already worked for you is calmer, and you can start with the next meal.",
      ] },
      { heading: "A kind first week", blocks: [
        "One small thing a day. Keep the ones that feel easy, and leave the rest for another week.",
        { list: [
          "**Day 1: breakfast with protein.** Eggs, Greek-style yoghurt or beans on toast. More ideas in [high-protein breakfasts](/guides/high-protein-breakfasts-uk).",
          "**Day 2: a ten-minute walk.** After a meal is an easy time to remember it.",
          "**Day 3: a proper food shop.** Enough for a few simple dinners, so you aren't deciding when you're hungry.",
          "**Day 4: one short strength session.** Sit-to-stands from a chair and wall press-ups are a good start. See [strength at home](/guides/strength-training-at-home-no-equipment).",
          "**Day 5: an earlier night.** Many people find hunger harder to manage after a short sleep.",
          "**Day 6: a meal you love.** Cook it, sit down and enjoy it. Favourite foods belong in an ordinary week.",
          "**Day 7: five quiet minutes.** What felt easy? What would you like to keep?",
        ], ordered: true },
        { note: MOVE_SAFELY, tone: "sage" },
      ] },
      { heading: "What to do with the leftover chocolate", blocks: [
        "Keep what you enjoy and give away what you don't. Putting it in a cupboard rather than on the side means you choose it, rather than pick at it in passing. Having some after a meal, on a plate, is often more satisfying than grazing.",
      ] },
      { heading: "If it keeps creeping up", blocks: [
        "Give your routines two or three weeks. If the trend is still rising and it bothers you, pick one thing to look at: protein at meals, regular mealtimes, movement or sleep. Your GP can also tell you what weight management support there is near you.",
        "Steadie, our app, is built for this: three small habits a week, easy meals and short strength sessions, with no telling-off.",
        { note: EATING_SUPPORT, tone: "sky" },
      ] },
    ],
    faqs: [
      { q: "How much of Christmas weight gain is water?", a: "It varies from person to person. Salty food, alcohol and short nights can shift weight by a kilo or more, so wait for a week or two of ordinary days before reading much into the number." },
      { q: "Should I do a detox in January?", a: "You don't need one. Regular meals with protein, vegetables and wholegrains, plus some movement and sleep, are a steadier way to start." },
      { q: "How long will it take to get my routine going again?", a: "There's no set time. Starting with one or two small habits, and adding more once they feel easy, tends to last better than changing everything at once." },
    ],
    sources: [S.eatwell, S.nhsActivity, S.nhsSleep, S.beat],
    related: ["new-year-without-a-diet", "how-to-keep-weight-off-after-losing-it", "small-habits-that-stick", "weight-after-stopping-glp-1"],
  },
  {
    slug: "how-to-keep-weight-off-after-losing-it",
    title: "How to keep weight off after losing it: a calm plan for the year",
    metaTitle: "How to keep weight off after losing it",
    description: "Keeping weight off is a different skill from losing it. A calm, practical plan for the first year: protein, strength, walking, regular meals and what to do if it drifts.",
    category: "Keeping it off",
    keywords: ["how to keep weight off", "how to keep weight off after losing it", "how to maintain weight loss", "weight maintenance plan", "maintaining weight after big weight loss"],
    published: "2027-01-08", updated: "2027-01-08",
    summary: [
      "Losing weight has an end point. Keeping it off is about ordinary weeks you can repeat.",
      "Build around protein at meals, strength exercise twice a week, walking and regular mealtimes.",
      "Some regain is common, and it's easier to steady when you notice it early.",
      "Aim for good enough on most days, rather than perfect on a few.",
    ],
    sections: [
      { heading: "Why keeping it off feels different", blocks: [
        "While you're losing weight, the changing number is its own encouragement. Once you're holding steady, nothing seems to happen, even though you're doing the work. Many people also find they're hungrier after losing weight than they were before.",
        "That isn't a lack of effort. It means you need a plan designed for staying put, with rewards that don't depend on the scales.",
      ] },
      { heading: "The four things to build around", blocks: [
        { list: [
          "**Protein at each meal.** It's filling, and it helps your body hold on to muscle. A palm-sized portion is a simple guide. See [how much protein you need](/guides/protein-after-glp-1).",
          "**Strength exercise twice a week.** UK guidelines suggest working all the major muscle groups on at least two days. Home sessions count. See [a beginner routine](/guides/strength-training-at-home-no-equipment).",
          "**Walking and everyday movement.** The guidelines suggest at least 150 minutes of moderate activity a week, in whatever amounts suit you. See [walking](/guides/walking-to-keep-weight-off).",
          "**Regular meals.** Eating at roughly the same times makes it less likely you'll arrive at dinner ravenous.",
        ] },
        { note: MOVE_SAFELY, tone: "sage" },
      ] },
      { heading: "The first three months: settle in", blocks: [
        "Choose two habits, not ten. Attach each one to something you already do: yoghurt while the kettle boils, a walk after lunch, a few sit-to-stands before your shower. When a habit feels automatic, add another.",
        "If you've been eating less in order to lose weight, you may need a little more to stay where you are. Our free [maintenance calorie calculator](/tools/maintenance-calories) gives a rough starting point if numbers help you.",
      ] },
      { heading: "Three to six months: make it yours", blocks: [
        "By now you'll know which days are tricky. Plan for those rather than for the good ones: a freezer meal for the late shift, a snack in your bag for the long commute, a default order for your usual takeaway.",
        "This is also a good time to step your strength sessions up a little, with an extra set or a slightly harder version of a move.",
      ] },
      { heading: "Six to twelve months: hold steady through real life", blocks: [
        "Holidays, illness, stress and birthdays will all turn up. Decide on a small version of your routine for those weeks: protein at breakfast and a ten-minute walk, say. Keeping something going makes it easier to pick up the rest.",
      ] },
      { heading: "If your weight starts to drift", blocks: [
        "Decide in advance what would prompt you to act, such as a 7-day average that sits a little above your usual range for two weeks. Then have one simpler week: regular meals, protein, walks, bed on time. No punishing yourself, and no skipping meals.",
        "If weighing doesn't suit you, use other signals. We've written about [staying steady without weighing yourself](/guides/maintain-weight-without-weighing-yourself).",
      ] },
      { heading: "Where Steadie fits", blocks: [
        "We make Steadie, an iPhone app with a 12-month plan built around these habits. It gives you three small habits a week, meals with one shopping list, and short strength sessions. You can also do everything in this guide without it.",
        { note: EATING_SUPPORT, tone: "sky" },
      ] },
    ],
    faqs: [
      { q: "What is the best way to keep weight off?", a: "There isn't one best way for everyone. Protein at meals, strength exercise, regular activity and mealtimes you can repeat are a sound base. The routine you can keep up matters most." },
      { q: "Is it normal to put some weight back on?", a: "Yes, some regain is common. Noticing it early and having one simpler week is usually easier than waiting until it feels like a big job." },
      { q: "Do I have to count calories to maintain my weight?", a: "No. Some people like the numbers and others don't. Regular meals built around protein, vegetables and wholegrains are an alternative." },
    ],
    sources: [S.nhsActivity, S.cmoGuidelines, S.eatwell, S.paddonJones, S.lundgren, S.beat],
    related: ["maintain-weight-without-weighing-yourself", "small-habits-that-stick", "protein-after-glp-1", "walking-to-keep-weight-off"],
  },
  {
    slug: "maintain-weight-without-weighing-yourself",
    title: "How to maintain your weight without weighing yourself",
    metaTitle: "How to maintain weight without weighing yourself",
    description: "The scales aren't for everyone. Other ways to tell how things are going, a five-minute weekly check-in, and what to do if your routines slip.",
    category: "Keeping it off",
    keywords: ["maintain weight without weighing", "should i stop weighing myself", "scales anxiety", "how to track progress without scales", "weight maintenance without scales"],
    published: "2027-01-12", updated: "2027-01-12",
    summary: [
      "Weighing yourself is optional. Some people find it useful, and others find it spoils the day.",
      "Clothes, energy, hunger and whether your routines are happening all tell you something.",
      "A five-minute check-in once a week is enough to notice a change.",
      "If your GP or care team has asked you to track your weight, keep doing that or ask them about it.",
    ],
    sections: [
      { heading: "Why some people put the scales away", blocks: [
        "Daily weight jumps about with water, salt, sleep and, for many women, the menstrual cycle. If a number that means very little can decide your mood by 7am, it's reasonable to want something else.",
        "Other people find a regular weigh-in calming, and that's just as reasonable. The question is whether it helps you look after yourself.",
        { note: "If your GP, nurse or care team has asked you to keep track of your weight, talk to them before you stop.", tone: "butter" },
      ] },
      { heading: "What to notice instead", blocks: [
        { list: [
          "**Clothes.** One pair of jeans that fits well tells you a lot over a couple of months.",
          "**Hunger.** Are you comfortable between meals, or ravenous by four o'clock?",
          "**Energy.** Stairs, shopping bags, getting through the afternoon.",
          "**Strength.** An extra sit-to-stand, or a heavier bag carried without thinking.",
          "**Your routines.** Did the breakfasts, walks and strength sessions mostly happen?",
        ] },
        "The last one is the most useful, because it's the one you can do something about.",
      ] },
      { heading: "A five-minute weekly check-in", blocks: [
        "Pick a regular moment, such as Sunday evening with a cup of tea, and ask yourself:",
        { list: [
          "Which habits happened on most days?",
          "How has my hunger been?",
          "How do my clothes feel compared with a month ago?",
          "What got in the way?",
          "What's one small thing I'd like to do this week?",
        ], ordered: true },
        "Write a line or two down. After a couple of months you'll have a much fuller picture than a list of numbers.",
      ] },
      { heading: "When things feel like they're slipping", blocks: [
        "If clothes are getting tighter over several weeks, or most of your routines have quietly stopped, have a simpler week. Regular meals, [protein at breakfast](/guides/high-protein-breakfasts-uk), a daily walk and a steady bedtime. Then check in again.",
        "You can always step on the scales now and then if you want to. It doesn't have to be all or nothing.",
      ] },
      { heading: "Hiding weight in an app", blocks: [
        "Many weight apps put the number front and centre. We built Steadie with a Habit Only mode that hides weight completely and bases your weekly score on habits and check-ins.",
        { note: EATING_SUPPORT, tone: "sky" },
      ] },
    ],
    faqs: [
      { q: "Is it OK to stop weighing yourself?", a: "For most people, yes. Weighing is optional, and other signals can tell you how things are going. If a health professional has asked you to track your weight, check with them first." },
      { q: "How do I know if I'm gaining weight without scales?", a: "Look for a change over several weeks: how your clothes fit, how hungry you are and whether your usual routines are happening. One tight waistband on one day doesn't mean much." },
      { q: "How can I stop worrying about the number?", a: "It can help to put the scales out of sight for a few weeks and track habits instead. If the worry is constant or affects how you eat, talk to your GP or contact Beat." },
    ],
    sources: [S.nhsActivity, S.nhsSleep, S.beat],
    related: ["how-to-keep-weight-off-after-losing-it", "body-image-after-weight-loss", "small-habits-that-stick", "weight-after-stopping-glp-1"],
  },
  {
    slug: "high-protein-meal-plan-uk",
    title: "A 7-day high-protein meal plan, with one UK shopping list",
    metaTitle: "7-day high-protein meal plan UK, with shopping list",
    description: "A free, easy week of high-protein breakfasts, lunches and dinners from ordinary UK supermarket food, with one shopping list for one person and simple swaps.",
    category: "Food",
    keywords: ["high protein meal plan uk", "7 day high protein meal plan", "high protein meal plan with shopping list", "easy high protein meals for one", "high protein diet plan uk"],
    published: "2027-01-15", updated: "2027-01-15",
    summary: [
      "Seven days of simple meals, each built around a palm-sized portion of protein.",
      "Everything comes from an ordinary UK supermarket, and several ingredients are used more than once.",
      "The shopping list is for one person. Double it for two.",
      "Move the days around, repeat the ones you like and swap anything you don't.",
    ],
    sections: [
      { heading: "How the plan works", blocks: [
        "Each meal has a source of protein, some vegetables or fruit, and a filling carbohydrate. A palm-sized portion of protein at each meal is a simple guide, and there's more in [how much protein you need](/guides/protein-after-glp-1).",
        "There are no calorie counts and nothing is banned. Have more if you're hungry. Leftovers are planned in, so you cook less than it looks.",
        { note: "If you have kidney disease, diabetes, are pregnant, or have been given advice about your diet, follow your healthcare team's advice over this plan. Check labels for allergens.", tone: "butter" },
      ] },
      { heading: "The week", blocks: [
        { list: [
          "**Monday.** Breakfast: Greek-style yoghurt, oats and berries. Lunch: tuna, sweetcorn and salad wrap. Dinner: chicken traybake with peppers, onion and potatoes (cook extra chicken).",
          "**Tuesday.** Breakfast: two eggs on wholemeal toast. Lunch: leftover chicken, salad and a wrap. Dinner: lentil and tomato pasta with grated cheese (make two portions).",
          "**Wednesday.** Breakfast: yoghurt, oats and berries. Lunch: leftover lentil pasta. Dinner: salmon, microwave rice and frozen peas.",
          "**Thursday.** Breakfast: cottage cheese and tomato on toast. Lunch: lentil soup with wholemeal toast. Dinner: egg fried rice with prawns and peas.",
          "**Friday.** Breakfast: yoghurt with a banana and oats. Lunch: cottage cheese jacket potato and salad. Dinner: a takeaway or meal out. Enjoy it.",
          "**Saturday.** Breakfast: scrambled eggs, beans and toast. Lunch: tuna and salad wrap. Dinner: turkey mince chilli with kidney beans and rice (make two portions).",
          "**Sunday.** Breakfast: yoghurt, berries and oats. Lunch: leftover chilli in a jacket potato. Dinner: omelette with peppers and cheese, plus salad.",
        ] },
        "If you want a snack, try fruit, a boiled egg, a handful of nuts or some yoghurt. See [high-protein snacks](/guides/high-protein-snacks-uk).",
      ] },
      { heading: "The shopping list (for one)", blocks: [
        { list: [
          "**Fridge:** 1 kg Greek-style yoghurt, 12 eggs, 300 g cottage cheese, a small block of cheddar, 2 to 3 chicken breasts, 1 salmon fillet, 250 g turkey mince",
          "**Freezer:** berries, peas, cooked prawns",
          "**Fruit and veg:** 3 peppers, 3 onions, tomatoes, 2 bags of salad, small potatoes for roasting, 2 baking potatoes, 1 banana, garlic",
          "**Cupboard:** oats, wholemeal bread, wholemeal wraps, pasta, 3 pouches of microwave rice, 2 tins of tuna, a small tin of sweetcorn, 2 tins of chopped tomatoes, 2 tins or pouches of lentils, 1 tin of kidney beans, 1 tin of baked beans, 1 tin of lentil soup",
          "**Check you have:** oil, chilli powder or a chilli spice mix, soy sauce, dried herbs, a stock cube",
        ] },
        "Own-brand versions are fine throughout. For more ways to save, see [cheap high-protein foods](/guides/budget-high-protein-foods-uk).",
        { note: "Put Tuesday's chicken in the fridge as soon as it has cooled, and freeze the turkey mince if its use-by date is before Saturday. Follow the pack's storage and cooking instructions.", tone: "sage" },
      ] },
      { heading: "Easy swaps", blocks: [
        { list: [
          "**Vegetarian:** tofu, Quorn or extra beans in place of the chicken, fish and turkey.",
          "**Dairy-free:** soya yoghurt and a dairy-free cheese. Soya usually has more protein than oat or coconut versions, so check the label.",
          "**Gluten-free:** gluten-free bread, wraps, pasta, oats and soy sauce.",
          "**No time to cook:** ready-cooked chicken and a bag of salad does the job.",
        ] },
      ] },
      { heading: "Next week", blocks: [
        "Keep three or four meals you liked and change the rest. Repeating meals is one of the easiest ways to make good food automatic. For more dinners, see [easy high-protein dinners](/guides/easy-high-protein-dinners-uk).",
        "Steadie, our app, plans the week for you from high-protein recipes and puts everything on one shopping list.",
      ] },
    ],
    faqs: [
      { q: "What does a high-protein day look like?", a: "For example, yoghurt with oats and berries at breakfast, a tuna wrap at lunch and chicken with roast vegetables and potatoes at dinner. Each meal has a palm-sized portion of protein." },
      { q: "Can I follow this plan if I'm vegetarian?", a: "Yes. Swap the meat and fish for tofu, Quorn, eggs, beans or lentils, and keep the rest the same." },
      { q: "Will this plan help me lose weight?", a: "It isn't a weight-loss plan and has no calorie target. It's a week of balanced, filling meals. Your GP can talk to you about losing weight." },
    ],
    sources: [S.eatwell, S.paddonJones, S.nhsFibre],
    related: ["easy-high-protein-dinners-uk", "high-protein-breakfasts-uk", "budget-high-protein-foods-uk", "protein-after-glp-1"],
  },
];
