(function () {
const { add, sec, q, tf, pick, find, order, run, ALL33 } = REV;

add('june', 'english', [
  sec('1. Follow the instructions', [
    { q: 'Circle the red star.', a: 'The middle star (number 2)', v: { pick: [[{ shape: 'star', c: '#0aa860' }, '1', 0], [{ shape: 'star', c: '#e8112d' }, '2', 1], [{ shape: 'star', c: '#f28c1c' }, '3', 0]] }, n: 'The colours are green, red and orange.' },
    { q: 'Circle the purple flower.', a: 'The first flower (number 1)', v: { pick: [[{ shape: 'flower', c: '#8060d8' }, '1', 1], [{ shape: 'flower', c: '#e619c8' }, '2', 0], [{ shape: 'flower', c: '#f28c1c' }, '3', 0]] }, n: 'The colours are purple, pink and orange.' },
    { q: 'Circle the yellow sun.', a: 'The middle sun (number 2)', v: { pick: [[{ shape: 'sun', c: '#222222' }, '1', 0], [{ shape: 'sun', c: '#f9b500' }, '2', 1], [{ shape: 'sun', c: '#27a3dd' }, '3', 0]] }, n: 'The colours are black, yellow and blue.' }
  ]),
  sec('2. Colour the body parts of Roby the Robot', [
    ['nose', 'pink', ['pink', 'blue', 'green']], ['mouth', 'white', ['white', 'red', 'brown']], ['head', 'blue', ['blue', 'yellow', 'pink']], ['eyes', 'yellow', ['yellow', 'black', 'purple']],
    ['ears', 'purple', ['purple', 'orange', 'white']], ['arms', 'green', ['green', 'grey', 'red']], ['hands', 'brown', ['brown', 'blue', 'pink']], ['knees', 'black', ['black', 'yellow', 'green']],
    ['legs', 'orange', ['orange', 'purple', 'white']], ['feet', 'black', ['black', 'pink', 'blue']], ['body', 'grey', ['grey', 'orange', 'yellow']]
  ].map(([p, c, o]) => {
    const many = /s$|feet/.test(p), be = many ? 'are' : 'is';
    return { q: 'What colour ' + be + ' Roby’s ' + p + '?', a: 'My ' + p + ' ' + be + ' ' + c + '.', key: c, v: { robot: p }, o };
  }), { cls: 'small' }),
  sec('3. Complete the missing letter', [
    q('e __ e', 'y', 'eye', { full: 'eye', o: ['y', 'a', 's'] }), q('el __ ow', 'b', null, { full: 'elbow', o: ['b', 'd', 'p'], v: { body: 'elbow' } }), q('ne __ k', 'c', null, { full: 'neck', o: ['c', 's', 't'], v: { body: 'neck' } }),
    q('thi __ h', 'g', null, { full: 'thigh', o: ['g', 'c', 's'], v: { body: 'thigh' } }), q('t ____ th', 'oo', '~tooth', { full: 'tooth', o: ['oo', 'ai', 'ou'], n: 'One tooth, two teeth. “teeth” (ee) is also a real word.' }), q('a __ kle', 'n', null, { full: 'ankle', o: ['n', 'm', 'r'], v: { body: 'ankle' }, n: 'The ankle joins the leg and the foot.' })
  ]),
  sec('4. Look at the picture. Circle the correct answer', [
    q('I am happy / sad.', 'happy', '~happy', { full: 'I am happy.', o: ['happy', 'sad'] }), q('I am thirsty / hungry.', 'thirsty', ['~girl', 'glass'], { full: 'I am thirsty.', o: ['thirsty', 'hungry'], n: 'She is drinking water.' }),
    q('I am angry / sleepy.', 'sleepy', '~yawn', { full: 'I am sleepy.', o: ['angry', 'sleepy'], n: 'A yawn means you want to sleep.' }), q('I am tired / surprised.', 'tired', '~tired', { full: 'I am tired.', o: ['tired', 'surprised'] })
  ]),
  sec('5. Match the words and pictures', [['woman', 'Mother'], ['man', 'Father'], ['girl', 'Sister'], ['boy', 'Brother'], ['grandfather', 'Grandfather'], ['grandmother', 'Grandmother']].map(x => q('Who is this?', x[1], '~' + x[0], { o: { Mother: ['Mother', 'Brother', 'Grandfather'], Father: ['Father', 'Sister', 'Grandmother'], Sister: ['Sister', 'Father', 'Grandmother'], Brother: ['Brother', 'Mother', 'Grandfather'], Grandfather: ['Grandfather', 'Sister', 'Mother'], Grandmother: ['Grandmother', 'Brother', 'Father'] }[x[1]] }))),
  sec('6. Family tree', [
    { q: 'Write the names of the family members.', a: 'Top: Grandfather, Grandmother.  Middle: Father, Mother, Aunt, Uncle.  Bottom: Brother, Sister, Cousin.', v: { family: 1 }, wide: 1, open: true },
    q('My mother’s sister is my ____.', 'Aunt', '~woman', { o: ['Aunt', 'Uncle', 'Cousin'] }), q('My aunt’s husband is my ____.', 'Uncle', '~man', { o: ['Uncle', 'Father', 'Brother'] }), q('My aunt’s child is my ____.', 'Cousin', '~boy', { o: ['Cousin', 'Sister', 'Uncle'] })
  ]),
  sec('7. Look at the picture and write the correct answer', [
    q('I like to ____. (run / cycle)', 'run', '~run', { o: ['run', 'cycle'], full: 'I like to run.' }), q('My father likes to ____. (read / write)', 'read', ['~man', '~reading'], { o: ['read', 'write'], full: 'My father likes to read.' }), q('My mother likes to ____. (bake / sing)', 'bake', '~cook', { o: ['bake', 'sing'], full: 'My mother likes to bake.' }),
    q('My uncle likes to ____. (swim / dance)', 'swim', '~swim', { o: ['swim', 'dance'], full: 'My uncle likes to swim.' }), q('My brother likes to ____. (play / sleep)', 'play', ['~boy', 'swing'], { o: ['play', 'sleep'], full: 'My brother likes to play.' })
  ]),
  sec('8. Circle the correct answer', [
    q('I use my ____ to see.', 'eyes', 'eye', { o: ['eyes', 'nose', 'mouth'] }), q('I use my ____ to hear music.', 'ears', 'ear', { o: ['ears', 'hands', 'neck'] }), q('I use my ____ to smell flowers.', 'nose', ['~nose', 'flower'], { o: ['chin', 'nose', 'ears'] }),
    q('I use my ____ to taste banana.', 'tongue', ['~tongue', 'banana'], { o: ['ankle', 'tongue', 'finger'] }), q('I use my ____ to feel.', 'skin', 'hand', { o: ['skin', 'tooth', 'toenail'] })
  ])
]);

const W10 = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const cap = s => s[0].toUpperCase() + s.slice(1);
const cnt = (q, g, a, n, x) => Object.assign({ q, a, v: { grp: g }, n }, x || {});
add('june', 'maths', [
  sec('1. Write the numbers from 1 to 10', [{ q: 'Write the numbers from 1 to 10.', a: '1, 2, 3, 4, 5, 6, 7, 8, 9, 10', v: { row: W10.map((_, i) => '?' + (i + 1)) }, t: W10.map((_, i) => String(i + 1)), wide: 1 }]),
  sec('2. Write the numbers in words', W10.map((w, i) => ({ q: 'Write ' + (i + 1) + ' in words.', a: w, v: { dots: [i + 1] } })), { cls: 'small' }),
  sec('3. Match the numbers with the number words', [5, 3, 1, 4, 2, 6, 8, 10, 7, 9].map(n => ({ q: cap(W10[n - 1]), a: String(n), v: { dots: [n] } })), { cls: 'small' }),
  sec('4. Count the objects and write the number', [cnt('How many balls?', [['~beachball', 3]], '3'), cnt('How many sweets?', [['~candy', 5]], '5'), cnt('How many cars?', [['~car', 4]], '4'), cnt('How many teddy bears?', [['~teddy', 7]], '7')]),
  sec('5. Count and match', [cnt('How many perfume bottles?', [['~perfume', 8]], '8'), cnt('How many bags?', [['~handbag', 6]], '6'), cnt('How many racing cars?', [['~sportcar', 9]], '9')]),
  sec('6. Count and circle the correct number', [
    cnt('Balloons:   4    6    3', [['~balloon', 3]], '3', null, { o: ['4', '6', '3'] }), cnt('Balls:   3    2    4', [['~beachball', 2]], '2', null, { o: ['3', '2', '4'] }),
    cnt('Cookies:   6    7    5', [['~cookie', 6]], '6', null, { o: ['6', '7', '5'] }), cnt('Apples:   5    7    9', [['~apple', 5]], '5', null, { o: ['5', '7', '9'] })]),
  sec('7. Circle the group that has more', [cnt('Which group has more?', [['~icecream', 4, 'ice creams'], ['~donut', 3, 'donuts']], 'ice creams', '4 is more than 3.', { o: ['ice creams', 'donuts'] }), cnt('Which group has more?', [['~star', 5, 'stars'], ['~moon', 7, 'moons']], 'moons', '7 is more than 5.', { o: ['stars', 'moons'] })]),
  sec('8. Circle the group that has less', [cnt('Which group has less?', [['~book', 3, 'books'], ['~pencil', 2, 'pencils']], 'pencils', '2 is less than 3.', { o: ['books', 'pencils'] }), cnt('Which group has less?', [['~banana', 8, 'bananas'], ['~snack', 6, 'lollipops']], 'lollipops', '6 is less than 8.', { o: ['bananas', 'lollipops'] })]),
  sec('9. Add and write the answers in the boxes', [{ q: 'Count the school bags and add.', a: '1 + 3 = 4', key: '4', v: { grp: [['~backpack', 1], ['~backpack', 3]], row: ['?1', '+', '?3', '=', '?4'] }, o: ['3', '4', '5'] }, { q: 'Count the crayons and add.', a: '3 + 3 = 6', key: '6', v: { grp: [['~crayon', 3], ['~crayon', 3]], row: ['?3', '+', '?3', '=', '?6'] }, o: ['6', '5', '7'], n: 'The worksheet shows glue sticks.' }]),
  sec('10. Add', [[3, 2], [5, 3], [6, 4], [2, 5], [7, 2], [9, 1], [8, 2], [4, 3], [5, 5], [1, 8]].map(([a, b]) => ({ q: a + ' + ' + b + ' = ?', a: String(a + b), v: { dots: [a, b] } })), { cls: 'small' }),
  sec('11. Solve the word problems', [
    { q: 'There are 2 blue balls in the basket. Mat puts in 6 green balls. How many balls are there altogether?', a: '8', full: 'There are 8 balls altogether.', v: { grp: [['~blue', 2], ['~green', 6]], row: ['?2', '+', '?6', '=', '?8'] } },
    { q: 'Zac has 4 pencils. His mother gives him 2 more pencils. How many pencils does Zac have altogether?', a: '6', full: 'Zac has 6 pencils altogether.', v: { grp: [['~pencil', 4], ['~pencil', 2]], row: ['?4', '+', '?2', '=', '?6'] }, n: 'The worksheet asks “How many … left?”. That is a small mistake. “2 more” means we add.', check: 1 },
    { q: 'There are 3 small fish in the water. If 3 more fish come along, how many fish are there altogether?', a: '6', full: 'There are 6 fish altogether.', v: { grp: [['~fish', 3], ['~fish', 3]], row: ['?3', '+', '?3', '=', '?6'] } }]),
  sec('12. Subtract. Write the correct answer in the boxes', [
    { q: '4 donuts. Take away 1. How many donuts are left?', a: '3', full: 'There are 3 donuts left.', v: { grp: [['~donut', 4, '', 1]], row: ['?4', '−', '?1', '=', '?3'] } }, { q: '2 erasers. Take away 1. How many erasers are left?', a: '1', full: 'There is 1 eraser left.', v: { grp: [['eraser', 2, '', 1]], row: ['?2', '−', '?1', '=', '?1'] } },
    { q: '4 starfish. Take away 2. How many starfish are left?', a: '2', full: 'There are 2 starfish left.', v: { grp: [['starfish', 4, '', 2]], row: ['?4', '−', '?2', '=', '?2'] } }]),
  sec('13. Cross out and subtract', [{ q: '6 − 2 = ?', a: '4', v: { grp: [['~heart', 6, '', 2]] } }, { q: '3 − 1 = ?', a: '2', v: { grp: [['~circle', 3, '', 1]] } }, { q: '5 − 4 = ?', a: '1', v: { grp: [['~triangle', 5, '', 4]] } }]),
  sec('14. Subtract', [[10, 2], [4, 1], [7, 3], [6, 5], [8, 6], [9, 5], [5, 3], [3, 3], [6, 4], [7, 1]].map(([a, b]) => ({ q: a + ' − ' + b + ' = ?', a: String(a - b), v: { dots: [a, -b] } })), { cls: 'small' }),
  sec('15. Solve the word problems', [
    { q: 'There are 5 apples in the basket. Su Su takes away 2 apples. How many apples are left?', a: '3', full: 'There are 3 apples left.', v: { grp: [['~apple', 5, '', 2]], row: ['?5', '−', '?2', '=', '?3'] } },
    { q: 'There are 8 stars in the sky. 5 stars disappear. How many stars are left?', a: '3', full: 'There are 3 stars left.', v: { grp: [['~star', 8, '', 5]], row: ['?8', '−', '?5', '=', '?3'] } },
    { q: 'There are 7 balloons. 4 balloons fly away. How many balloons are left?', a: '3', full: 'There are 3 balloons left.', v: { grp: [['~balloon', 7, '', 4]], row: ['?7', '−', '?4', '=', '?3'] } }])
]);

add('june', 'science', [
  sec('1. True or False', [
    tf('Bones are hard.', 1, '~bone', 'Hard bones hold our body up.'), tf('We have 4 limbs.', 1, ['hand', '~leg'], '2 arms and 2 legs make 4 limbs.'), tf('We use our eyes to hear.', 0, 'eye', 'We use our eyes to see. We use our ears to hear.'), tf('We use our nose to smell.', 1, ['~nose', 'flower']),
    tf('The tongue helps us to taste food.', 1, '~tongue'), tf('We have 5 senses.', 1, ['eye', 'ear', '~nose', '~tongue'], 'See, hear, smell, taste and touch.'), tf('Ears help us to hear.', 1, 'ear'), tf('All people have the same eye color.', 0, 'eye', 'Eyes can be brown, blue, green or grey.'),
    tf('There are 205 bones in human body.', 0, 'bones', 'An adult has 206 bones.'), tf('The smallest bones are in ears.', 1, 'ear', 'They are deep inside the ear.')]),
  sec('2. Colour the things that you can taste', [pick('Which things can you taste?', [['sofa', 'chair', 0], ['hamburger', 'burger', 1], ['drum', 'drum', 0], ['pizza', 'pizza', 1], ['airport', 'airplane', 0], ['icecream', 'ice cream', 1]], 'We can taste food.')]),
  sec('3. Complete the sentences with the words from the box', [q('I can ____ with my nose.', 'smell', ['~nose', 'flower']), q('I can ____ with my eyes.', 'see', 'eye'), q('I can ____ with my ears.', 'hear', 'ear'), q('I can ____ with my tongue.', 'taste', '~tongue'), q('I can ____ with my hands.', 'touch', 'hand')], { box: 'see, smell, hear, touch, taste' }),
  sec('4. Rearrange the letters to form the correct words', [['y e e', 'eye', 'eye'], ['l g e', 'leg', '~leg'], ['n l e a k', 'ankle', null, 'ankle'], ['n s o e', 'nose', '~nose'], ['o b e s n', 'bones', 'bones'], ['e n k c', 'neck', null, 'neck']].map(x => q(x[0], x[1], x[2], { t: x[1].split(''), join: '', v: x[3] ? { body: x[3] } : null }))),
  sec('5. Match the pictures with the correct senses', [q('What do we do with our eyes?', 'see', 'eye'), q('What do we do with our nose?', 'smell', '~nose'), q('What do we do with our ears?', 'hear', 'ear'), q('What do we do with our tongue?', 'taste', '~tongue'), q('What do we do with our hands?', 'touch', 'hand')]),
  sec('6. Circle the correct answer', [
    q('Are bones hard or soft?', 'Hard', '~bone', { o: ['Hard', 'Soft'] }), q('How many limbs do you have?', '4', ['hand', '~leg'], { o: ['6', '4', '2'] }), q('How many bones are in human body?', '206', 'bones', { o: ['100', '206', '300'] }), q('Where are the smallest bones in the body?', 'Ear', 'ear', { o: ['Ear', 'Hand', 'Leg'] }),
    q('Which body parts help you see?', 'Eyes', 'eye', { o: ['Eyes', 'Nose', 'Ears'] }), q('Which body parts help you hear?', 'Ears', 'ear', { o: ['Mouth', 'Ears', 'Eyes'] }), q('Which body part helps you smell?', 'Nose', '~nose', { o: ['Nose', 'Tongue', 'Hand'] }), q('Which body part helps you taste food?', 'Tongue', '~tongue', { o: ['Hand', 'Nose', 'Tongue'] }),
    q('How many senses do we have?', '5', ['eye', 'ear', '~nose', '~tongue'], { o: ['3', '5', '7'], n: 'See, hear, smell, taste and touch.' }), q('Which is not one of the 5 senses?', 'Run', '~run', { o: ['Touch', 'Smell', 'Run'], n: 'Running is an action, not a sense.' })])
]);

add('june', 'myanmar', [
  sec('၁။ အောက်ပါ ဗျည်းများကို ပြည့်စုံစွာ ဖြည့်ပါ။', [
    { q: 'Fill in the missing letters.', a: 'တ ထ ဒ ဓ န', v: { row: ['တ', '?ထ', 'ဒ', '?ဓ', 'န'] }, key: 'ထ ၊ ဓ', o: ['ထ ၊ ဓ', 'ဖ ၊ ဘ', 'ဓ ၊ ထ'] },
    { q: 'Fill in the missing letters.', a: 'ပ ဖ ဗ ဘ မ', v: { row: ['?ပ', 'ဖ', '?ဗ', 'ဘ', 'မ'] }, key: 'ပ ၊ ဗ', o: ['ပ ၊ ဗ', 'ဗ ၊ ပ', 'ယ ၊ ဝ'] },
    { q: 'Fill in the missing letters.', a: 'ယ ရ လ ဝ သ', v: { row: ['ယ', '?ရ', '?လ', 'ဝ', '?သ'] }, key: 'ရ ၊ လ ၊ သ', o: ['ရ ၊ လ ၊ သ', 'လ ၊ ရ ၊ သ', 'ရ ၊ သ ၊ လ'] }], { e: 'Fill in all the missing letters' }),
  sec('၂။ ‘ဋ’ နှင့် ‘ဎ’ ကိုရွေး၍ ဝိုင်းပါ။', [find('Circle every ဋ and every ဎ.', ['ဋ', 'ဎ'], 'ဏ ဥ ဎ ဋ ဎ အ ဒ ဋ လ န ည ဋ ရ ဎ ထ ဈ ယ ဋ ဃ', { wide: 1 })], { e: 'Choose and circle the letters ဋ and ဎ' }),
  sec('၃။ ဗျည်းအက္ခရာများနှင့် စသော ရုပ်ပုံများကို ယှဉ်တွဲပါ။', [q('က', 'ကစားစရာ', 'toys', { e: 'toys' }), q('င', 'ငါး', 'fish', { e: 'fish' }), q('တ', 'တောင်', 'mountain', { e: 'mountain' }), q('အ', 'အိမ်', 'house', { e: 'house' }), q('သ', 'သစ်ပင်', 'tree', { e: 'tree' })], { e: 'Match each letter to the picture that starts with it' }),
  sec('၄။ က ကြီးမှ အ အထိ ဆက်ပြီး ဒုံးပျံလေးစီးကာ လကမ္ဘာစီ သွားကြမယ်။', [{ q: 'Join the letters from က to အ. Fly the rocket to the moon!', a: ALL33.join(' '), i: ['~rocket', 'moon'], v: { row: ALL33.map(x => '?' + x) }, wide: 1, open: true }], { e: 'Go through the maze in this order' }),
  sec('၅။ အောက်ပါတို့ကို အစဉ်လိုက် ရေးပါ။', [order('(က) ‘က’ မှ ‘ည’ ထိ ရေးပါ။', 'Write from က to ည', 'က', 'ည'), order('(ခ) ‘ဋ’ မှ ‘ဏ’ ထိ ရေးပါ။', 'Write from ဋ to ဏ', 'ဋ', 'ဏ'), order('(ဂ) ‘ယ’ မှ ‘အ’ ထိ ရေးပါ။', 'Write from ယ to အ', 'ယ', 'အ')], { e: 'Write the letters in order' })
]);
})();
