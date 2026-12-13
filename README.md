# sorry-my-love 💌

An animated apology page.

1. **Envelope.** It floats in a starry sky with rising hearts, little 🧸 and shooting stars. A waving teddy holds a heart beside it. Tap the envelope to open it.
2. **Letter.** The apology types itself out on lined paper while a teddy peeks over the top. Tap the letter to skip to the end.
3. **"Will you forgive me?"** A sad teddy holds an "I'm sorry" sign. The **No** button runs away, which makes the teddy cry, and the **Yes** button grows each time. The teddy smiles when she hovers over Yes 😄
4. **"I Love You".** Two teddies dance on either side of a beating heart, with animated letters and bursts of hearts.

A soft music-box tune starts when the envelope opens. It is generated in the browser, so there are no audio files. The ♫ button in the corner turns it on or off.

## Personalise it

Open `script.js` and edit the `CONFIG` block at the top:

```js
const CONFIG = {
  herName: "My Love",
  myName: "Me",
  letter: [ /* your own lines */ ],
  noTexts: [ /* what the No button says while it runs */ ],
};
```

## Run it

Open `index.html` in a browser. Nothing needs to be installed.

## Share it

- **GitHub Pages:** push the repo to GitHub, then turn on Settings → Pages → Deploy from branch `main`.
- **Netlify Drop:** drag this folder onto https://app.netlify.com/drop.
