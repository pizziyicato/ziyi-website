---
name: Ziyi Cao
description: Quiet private-bank record on charcoal, warm paper, and a white masthead.
colors:
  primary: "#936846"
  charcoal: "#262320"
  paper: "#f8f7f4"
  white: "#ffffff"
  body: "#384143"
  mute: "#564f46"
  stone: "#cac8c5"
  line: "#e8e5e3"
  hairline-hero: "rgba(202, 200, 197, 0.35)"
typography:
  display:
    fontFamily: "Libre Caslon Display, Palatino, Times New Roman, serif"
    fontSize: "clamp(3.6rem, 14vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.94
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Libre Caslon Display, Palatino, Times New Roman, serif"
    fontSize: "clamp(2.4rem, 6vw, 3.6rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Libre Caslon Display, Palatino, Times New Roman, serif"
    fontSize: "1.7rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "-0.02em"
  reach:
    fontFamily: "Libre Caslon Display, Palatino, Times New Roman, serif"
    fontSize: "clamp(2rem, 5vw, 3.1rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  mark:
    fontFamily: "Libre Caslon Display, Palatino, Times New Roman, serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "-0.02em"
  lede:
    fontFamily: "Google Sans Flex, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "clamp(1.15rem, 2.2vw, 1.45rem)"
    fontWeight: 300
    lineHeight: 1.35
    letterSpacing: "0"
  statement:
    fontFamily: "Google Sans Flex, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "clamp(1.15rem, 2vw, 1.35rem)"
    fontWeight: 300
    lineHeight: 1.45
    letterSpacing: "0"
  body:
    fontFamily: "Google Sans Flex, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 300
    lineHeight: 1.55
    letterSpacing: "0"
  spec:
    fontFamily: "Google Sans Flex, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0"
  nav:
    fontFamily: "Google Sans Flex, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0"
  label:
    fontFamily: "Google Sans Flex, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.55
    letterSpacing: "0.04em"
  meta:
    fontFamily: "Google Sans Flex, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0"
  action:
    fontFamily: "Google Sans Flex, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.55
    letterSpacing: "0"
spacing:
  gutter: "22px"
  gutter-wide: "40px"
  bar: "72px"
  measure: "1120px"
  spec-row: "16px"
  log-row: "26px"
  section: "80px"
  section-wide: "112px"
components:
  cv-action:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
    typography: "{typography.action}"
    padding: "0 14px"
    height: "36px"
  cv-action-hover:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.white}"
    typography: "{typography.action}"
    padding: "0 14px"
    height: "36px"
  masthead:
    backgroundColor: "{colors.white}"
    textColor: "{colors.charcoal}"
    height: "{spacing.bar}"
    padding: "12px 22px"
  wordmark:
    textColor: "{colors.charcoal}"
    typography: "{typography.mark}"
  nav-link:
    textColor: "{colors.charcoal}"
    typography: "{typography.nav}"
  nav-link-hover:
    textColor: "{colors.primary}"
    typography: "{typography.nav}"
  skip-link:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.white}"
    padding: "8px 12px"
    typography: "{typography.label}"
---

# Design System: Ziyi Cao

## Overview

**Creative North Star: "The Private Bank Record"**

The page reads as a quiet personal record. A white masthead sits over a charcoal opening, then the rest of the page rests on warm paper. Libre Caslon Display carries the name, the wordmark, section titles, organisation names, and the contact labels. Google Sans Flex carries the tagline, body, fact rows, navigation, the music statement, and the CV action. Density stays low. Hairlines do the sorting. No photograph is on the page.

The first screen is the charcoal field with the name in the display serif and the facts beside or below it. The masthead stays white and quiet. Brown appears as the CV fill, the focus outline, the default in-text link, and the hover colour on the wordmark, the section links, and the contact names. The earlier night instrument and the retired research note are outside this system.

**Key Characteristics:**
- White masthead, charcoal opening, warm paper below
- Libre Caslon Display for names and titles, Google Sans Flex for reading and labels
- One brown accent, used as the CV fill and as the hover and focus colour
- Square corners, 1px hairlines, no shadows
- Mobile first, with a 760px shift to a wider gutter and a two-column opening

## Colors

The palette is warm paper, charcoal, and a single brown accent, with cool grey body text and stone labels on the dark opening.

### Primary
- **Ledger Brown** (`#936846`): Fill of the CV action, default colour of unstyled links, 1px focus outline, and hover colour of the wordmark, section links, and contact names.

### Neutral
- **Warm Paper** (`#f8f7f4`): Page ground below the opening, and the browser chrome around the page.
- **Masthead White** (`#ffffff`): Sticky bar, name and fact text on charcoal, selection text, and CV label.
- **Opening Charcoal** (`#262320`): First screen, theme colour, selection ground, skip-link ground, and the CV hover fill. The unused `--ink` alias is the same value.
- **Body Slate** (`#384143`): Running text on paper.
- **Quiet Mute** (`#564f46`): Dates, footer, placeholder text on paper, and music fact labels.
- **Stone Label** (`#cac8c5`): Tagline, fact labels, and placeholder text on charcoal.
- **Paper Rule** (`#e8e5e3`): Masthead bottom rule, section rules, list rules, and music band rules.
- **Charcoal Hairline** (`rgba(202, 200, 197, 0.35)`): Fact rules on the charcoal opening.

### Named Rules
**The Brown State Rule.** Brown is the only accent. It fills the CV action at rest, draws the focus outline, and marks hover on quiet charcoal links. It does not become a second page ground.

**The Two Grounds Rule.** Charcoal holds the opening. Paper holds every section after it. White belongs to the masthead.

## Typography

**Display Font:** Libre Caslon Display (with Palatino, Times New Roman, serif)
**Body Font:** Google Sans Flex (with Helvetica Neue, Helvetica, Arial, sans-serif)

**Character:** A display serif for the name and the titles, and a light sans for everything a visitor reads as a sentence or a label. Weights in use are 300, 400, and 500. The configuration also loads 600, and the page never sets it.

### Hierarchy
- **Display** (400, `clamp(3.6rem, 14vw, 6rem)`, 0.94, -0.03em): The name on the charcoal opening. Measure is 8ch. Colour is white.
- **Headline** (400, `clamp(2.4rem, 6vw, 3.6rem)`, 1.02, -0.03em): Section titles on paper. Colour is charcoal.
- **Reach** (400, `clamp(2rem, 5vw, 3.1rem)`, 1.08, -0.03em): Contact names. Linked names are charcoal and turn brown on hover. Names without a destination stay as charcoal text.
- **Title** (400, `1.7rem`, -0.02em): Organisation and piece names in the record lists. Colour is charcoal.
- **Mark** (400, `22px`, -0.02em): Wordmark in the masthead. The bar reads Ziyi. The opening name stays Ziyi Cao. Colour is charcoal, hover brown.
- **Lede** (300, `clamp(1.15rem, 2.2vw, 1.45rem)`, 1.35): The line under the name. Colour is stone. Measure is 22em.
- **Statement** (300, `clamp(1.15rem, 2vw, 1.35rem)`, 1.45): The music sentence. Colour is charcoal. Measure is 28em.
- **Body** (300, `17px`, 1.55): Running detail on paper. Colour is body slate. Measure is 68ch.
- **Spec** (400, `16px`): Fact values. White on charcoal, charcoal on the music band.
- **Nav** (400, `15px`): Section links in the masthead.
- **Action** (500, `14px`): CV label.
- **Label** (500, `13px`, 0.04em): Fact labels, sentence case as written. Stone on charcoal, mute on the music band.
- **Meta** (400, `14px`): Dates, project labels, footer, and placeholders. Placeholders sit at 0.92em of the surrounding text.

### Named Rules
**The Two Face Rule.** Libre Caslon Display is for the name, the wordmark, section titles, organisation names, and contact names. Google Sans Flex is for the tagline, body, labels, navigation, the music statement, and the CV action.

**The Light Reading Rule.** Body, lede, and the music statement stay at weight 300. Labels and the CV action step up to 500. Nothing on the page is set in uppercase.

## Layout

The page is mobile first. The gutter is 22px, then 40px from 760px. Content after the opening sits in a wrap with a maximum width of 1120px and the same gutter. The masthead is sticky. On a phone it is a three-row grid: wordmark, then the section links spread across the bar, then the CV action stretched across the first column. From 760px the masthead becomes a single 72px row, with the wordmark on the left and the links plus the CV action on the right, padded to the measure.

The opening is at least the remaining viewport under the bar. On a phone the name, the tagline, and the fact list stack with a 32px gap. From 760px the opening splits into a name column and a fact column, about 1.15fr to 0.85fr, with a 64px gap, and the side padding follows the measure. Fact rows stack on a phone. From 760px each row is a 9.5rem label beside the value.

Sections after the opening sit on paper with 80px of top padding, then 112px from 760px. The music band adds its own 72px top margin and closes with paper rules above and below. Record rows use 26px above and 28px below, separated by a paper rule. Contact rows use 10px above and 16px below. The footer is 28px above and 44px below, in the gutter.

Scroll padding is 112px on a phone and 84px from 760px, so a section title clears the sticky bar.

## Elevation & Depth

The page is flat. Depth comes from the charcoal opening against the paper, the white masthead, and 1px rules. There are no shadows.

### Named Rules
**The Flat Record Rule.** Surfaces stay flat at rest and in every state. Hover changes colour. It does not lift the surface.

## Shapes

Corners are square. The CV action is a rectangle with no radius. Rules are 1px and square-ended. The favicon is a charcoal square with a paper hairline corner. There is no clipping, no pill, and no card silhouette.

## Components

### CV action
The only filled control. A brown rectangle, white label, 14px Google Sans Flex at weight 500, minimum height 36px, horizontal padding 14px. Hover fills charcoal and keeps the white label. Focus uses the shared 1px brown outline, offset 3px. On a phone the control stretches across the masthead column under the section links. From 760px it sits at the right of the bar.

### Masthead
White bar, 1px paper rule underneath, sticky at the top. Wordmark in Libre Caslon Display. Section links in Google Sans Flex, charcoal, no underline. Hover turns the wordmark and the links brown and keeps them without underline. From 760px the bar is one row at 72px.

### Fact list
A definition list with a hairline above each row and a closing hairline under the last row. On charcoal the hairline is the stone hairline at 35 percent, labels are stone, and values are white. On the music band the hairline is the paper rule, labels are mute, and values are charcoal. Rows pad 16px above and below. From 760px the label column is 9.5rem.

### Record list
Paper rows with a bottom hairline. The organisation or piece name is the title serif. The detail is body slate, up to 68ch. The date or label under it is mute at 14px. Placeholders stay visible in mute, at 0.92em, weight 400.

### Contact list
Large serif names with a bottom hairline. A live link is charcoal and turns brown on hover, without an underline. A name with no destination stays as text, and the placeholder sits under it.

### Skip link
Charcoal ground, white 13px label, parked above the page until focus, then 12px from the top left.

### Named Rules
**The Visible Gap Rule.** A missing fact stays on the page as a placeholder that starts with `[TODO Ziyi]`. The placeholder uses the quiet mute or stone colour of its ground. It is never replaced with invented copy.

## Do's and Don'ts

### Do:
- **Do** keep the white masthead, the charcoal opening `#262320`, and the warm paper `#f8f7f4` as the three grounds.
- **Do** set the name, wordmark, section titles, organisation names, and contact names in Libre Caslon Display at weight 400.
- **Do** set the tagline, body, fact labels, navigation, music statement, and CV label in Google Sans Flex.
- **Do** use brown `#936846` for the CV fill, the focus outline, default links, and hover on quiet charcoal links.
- **Do** separate rows with 1px rules, and change the masthead and opening at 760px.
- **Do** keep missing facts as visible `[TODO Ziyi]` placeholders.
- **Do** keep the second major as 2nd Major in Performing Arts (Music) wherever that fact is shown.

### Don't:
- **Don't** add a photograph. The built page has none.
- **Don't** bring back the night instrument or the retired research note.
- **Don't** add shadows, rounded corners, or a second accent.
- **Don't** set body copy or the music statement in the display serif.
- **Don't** invent employers, numbers, results, or contact details to fill a gap.
- **Don't** call the second major the Yong Siew Toh Conservatory.
