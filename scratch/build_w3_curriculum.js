const fs = require('fs');

const CURRICULUM = [
  // ── CSS TUTORIAL ──────────────────────────────────────────────────────────
  {
    category: 'CSS Tutorial',
    title: 'CSS HOME',
    icon: '🏠',
    w3url: 'https://www.w3schools.com/css/default.asp',
    desc: 'CSS is the language we use to style an HTML document. CSS describes how HTML elements should be displayed.',
    xp: 50,
    sections: [
      {
        heading: 'Welcome to the W3Schools CSS Learning Track',
        html: '<p>CSS stands for Cascading Style Sheets. It is the core styling technology of the World Wide Web alongside HTML and JavaScript.</p>'
      },
      {
        heading: 'Easy Learning with "Try it Yourself"',
        code: `body {
  background-color: #2b1810;
  color: #ffe082;
  font-family: Arial, sans-serif;
}`
      }
    ],
    exercise: {
      task: 'Set the color of body text to "white".',
      placeholder: 'body {\n  /* Set color to white */\n}',
      answer: 'color: white',
      answerAlt: 'color:white',
      hint: 'Type "color: white;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Introduction',
    icon: '📜',
    w3url: 'https://www.w3schools.com/css/css_intro.asp',
    desc: 'Learn what CSS is, why it was created, and how it separates presentation from HTML structure.',
    xp: 75,
    sections: [
      {
        heading: 'What is CSS?',
        html: '<ul><li>CSS stands for <strong>Cascading Style Sheets</strong>.</li><li>CSS describes how HTML elements are to be displayed on screen or other media.</li><li>CSS saves a huge amount of work by controlling multiple pages from one file.</li></ul>'
      },
      {
        heading: 'W3Schools Intro Example',
        code: `body {
  background-color: lightblue;
}
h1 {
  color: white;
  text-align: center;
}
p {
  font-family: verdana;
  font-size: 20px;
}`
      }
    ],
    exercise: {
      task: 'W3Schools Exercise: Set the text color of <p> elements to "red".',
      placeholder: 'p {\n  /* Set color to red */\n}',
      answer: 'color: red',
      answerAlt: 'color:red',
      hint: 'Type "color: red;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Syntax',
    icon: '📐',
    w3url: 'https://www.w3schools.com/css/css_syntax.asp',
    desc: 'A CSS rule consists of a selector and a declaration block (property: value pairs).',
    xp: 75,
    sections: [
      {
        heading: 'The CSS Syntax Rule',
        html: '<p>The selector points to the HTML element you want to style. The declaration block contains one or more declarations separated by semicolons.</p>',
        code: `selector {
  property: value;
  property: value;
}`
      }
    ],
    exercise: {
      task: 'Write a valid CSS declaration that sets font-size to 16px.',
      placeholder: 'p {\n  /* Set font-size to 16px */\n}',
      answer: 'font-size: 16px',
      answerAlt: 'font-size:16px',
      hint: 'Type "font-size: 16px;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Selectors',
    icon: '🎯',
    w3url: 'https://www.w3schools.com/css/css_selectors.asp',
    desc: 'Selectors are used to find or select the HTML elements you want to style.',
    xp: 80,
    sections: [
      {
        heading: 'Element, Class, and ID Selectors',
        code: `/* Element */
p { color: blue; }

/* Class */
.highlight { background-color: yellow; }

/* ID */
#header { text-align: center; }`
      }
    ],
    exercise: {
      task: 'Select all elements with class="intro" and set color to red.',
      placeholder: '.intro {\n  /* Set color to red */\n}',
      answer: 'color: red',
      answerAlt: 'color:red',
      hint: 'Type "color: red;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS How To',
    icon: '🔗',
    w3url: 'https://www.w3schools.com/css/css_howto.asp',
    desc: 'Three ways of inserting a stylesheet: External CSS, Internal CSS, and Inline CSS.',
    xp: 75,
    sections: [
      {
        heading: 'External CSS',
        code: `<link rel="stylesheet" href="mystyle.css">`
      }
    ],
    exercise: {
      task: 'Reference an external stylesheet named "mystyle.css".',
      placeholder: '<link rel="stylesheet" href="mystyle.css">',
      answer: 'rel="stylesheet"',
      answerAlt: "rel='stylesheet'",
      hint: 'Include rel="stylesheet"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Comments',
    icon: '💬',
    w3url: 'https://www.w3schools.com/css/css_comments.asp',
    desc: 'Comments are used to explain the code and will not be displayed in the browser.',
    xp: 60,
    sections: [
      {
        heading: 'CSS Comment Syntax',
        code: `/* This is a single-line or multi-line comment */
p {
  color: red; /* Inline comment */
}`
      }
    ],
    exercise: {
      task: 'Write a valid CSS comment with the word "Hello".',
      placeholder: '/* Write comment here */',
      answer: '/* Hello */',
      answerAlt: '/*hello*/',
      hint: 'Wrap Hello in /* and */'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Errors',
    icon: '⚠️',
    w3url: 'https://www.w3schools.com/css/css_errors.asp',
    desc: 'Learn common CSS syntax mistakes such as missing semicolons, unmatched braces, and invalid values.',
    xp: 70,
    sections: [
      {
        heading: 'Common Mistakes',
        html: '<p>Missing semicolons or unclosed curly braces cause the browser to ignore subsequent CSS declarations.</p>',
        code: `/* Incorrect: missing semicolon */
p {
  color: red
  font-size: 16px;
}

/* Correct */
p {
  color: red;
  font-size: 16px;
}`
      }
    ],
    exercise: {
      task: 'Fix the syntax by ending the color declaration with a semicolon.',
      placeholder: 'p {\n  color: red;\n}',
      answer: 'color: red;',
      answerAlt: 'color:red;',
      hint: 'Type "color: red;" with a semicolon.'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Colors',
    icon: '🎨',
    w3url: 'https://www.w3schools.com/css/css_colors.asp',
    desc: 'Colors in CSS are specified by predefined names, or RGB, HEX, HSL, RGBA, HSLA values.',
    xp: 80,
    sections: [
      {
        heading: 'CSS Color Formats',
        code: `h1 { color: Tomato; }
h2 { color: #ff6347; }
h3 { color: rgb(255, 99, 71); }
p  { color: rgba(255, 99, 71, 0.8); }`
      }
    ],
    exercise: {
      task: 'Set the text color of <h1> to the HEX value "#ff0000".',
      placeholder: 'h1 {\n  /* Set color to #ff0000 */\n}',
      answer: 'color: #ff0000',
      answerAlt: 'color:#ff0000',
      hint: 'Type "color: #ff0000;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Backgrounds',
    icon: '🖼️',
    w3url: 'https://www.w3schools.com/css/css_background.asp',
    desc: 'The CSS background properties are used to add background effects for elements.',
    xp: 80,
    sections: [
      {
        heading: 'Background Shorthand',
        code: `body {
  background: #ffffff url("img_tree.png") no-repeat right top;
}`
      }
    ],
    exercise: {
      task: 'Set the background color of <body> to "lightblue".',
      placeholder: 'body {\n  /* Set background-color to lightblue */\n}',
      answer: 'background-color: lightblue',
      answerAlt: 'background-color:lightblue',
      hint: 'Type "background-color: lightblue;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Borders',
    icon: '🔲',
    w3url: 'https://www.w3schools.com/css/css_border.asp',
    desc: 'The border properties allow you to specify the style, width, and color of an element\'s border.',
    xp: 80,
    sections: [
      {
        heading: 'Border Style & Width',
        code: `p.dotted { border-style: dotted; }
p.solid  { border-style: solid; border-width: 4px; }
p.round  { border: 2px solid red; border-radius: 8px; }`
      }
    ],
    exercise: {
      task: 'Set a 4px solid green border on <p>.',
      placeholder: 'p {\n  /* Set border */\n}',
      answer: 'border: 4px solid green',
      answerAlt: 'border:4px solid green',
      hint: 'Type "border: 4px solid green;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Margins',
    icon: '↔️',
    w3url: 'https://www.w3schools.com/css/css_margin.asp',
    desc: 'Margins create space around elements, outside of any borders.',
    xp: 85,
    sections: [
      {
        heading: 'Margin Shorthand',
        code: `p {
  margin: 25px 50px 75px 100px; /* top right bottom left */
}
div.center {
  width: 300px;
  margin: 0 auto; /* horizontal centering */
}`
      }
    ],
    exercise: {
      task: 'Set the top margin of <h1> to 30px.',
      placeholder: 'h1 {\n  /* Set top margin to 30px */\n}',
      answer: 'margin-top: 30px',
      answerAlt: 'margin-top:30px',
      hint: 'Type "margin-top: 30px;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Padding',
    icon: '📦',
    w3url: 'https://www.w3schools.com/css/css_padding.asp',
    desc: 'Padding creates space around an element\'s content, inside of any borders.',
    xp: 85,
    sections: [
      {
        heading: 'Padding Values',
        code: `div {
  padding-top: 50px;
  padding-right: 30px;
  padding-bottom: 50px;
  padding-left: 80px;
}`
      }
    ],
    exercise: {
      task: 'Set all 4 sides of padding to 20px on <p>.',
      placeholder: 'p {\n  /* Set padding */\n}',
      answer: 'padding: 20px',
      answerAlt: 'padding:20px',
      hint: 'Type "padding: 20px;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Height / Width',
    icon: '📏',
    w3url: 'https://www.w3schools.com/css/css_dimension.asp',
    desc: 'The height and width properties are used to set the height and width of an element.',
    xp: 80,
    sections: [
      {
        heading: 'Setting Dimensions',
        code: `div {
  height: 200px;
  width: 50%;
  background-color: powderblue;
}`
      }
    ],
    exercise: {
      task: 'Set the height of <div> to 100px.',
      placeholder: 'div {\n  /* Set height */\n}',
      answer: 'height: 100px',
      answerAlt: 'height:100px',
      hint: 'Type "height: 100px;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Box Model',
    icon: '📦',
    w3url: 'https://www.w3schools.com/css/css_boxmodel.asp',
    desc: 'All HTML elements can be considered as boxes. In CSS, the term "box model" describes layout sizing.',
    xp: 90,
    sections: [
      {
        heading: 'The Box Model Layers',
        html: '<p>Content → Padding → Border → Margin.</p>',
        code: `* {
  box-sizing: border-box;
}`
      }
    ],
    exercise: {
      task: 'Apply box-sizing: border-box to all elements.',
      placeholder: '* {\n  /* Set box-sizing */\n}',
      answer: 'box-sizing: border-box',
      answerAlt: 'box-sizing:border-box',
      hint: 'Type "box-sizing: border-box;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Outline',
    icon: '🔲',
    w3url: 'https://www.w3schools.com/css/css_outline.asp',
    desc: 'An outline is a line drawn outside the element\'s border, to make the element stand out.',
    xp: 80,
    sections: [
      {
        heading: 'Outline vs Border',
        code: `p {
  border: 1px solid black;
  outline: 4px solid red;
  outline-offset: 15px;
}`
      }
    ],
    exercise: {
      task: 'Set an outline of "3px dotted blue" on <p>.',
      placeholder: 'p {\n  /* Set outline */\n}',
      answer: 'outline: 3px dotted blue',
      answerAlt: 'outline:3px dotted blue',
      hint: 'Type "outline: 3px dotted blue;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Text',
    icon: '✍️',
    w3url: 'https://www.w3schools.com/css/css_text.asp',
    desc: 'Text formatting properties include color, alignment, decoration, transformation, and spacing.',
    xp: 85,
    sections: [
      {
        heading: 'Text Transformation and Alignment',
        code: `p {
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 3px;
  line-height: 1.8;
}`
      }
    ],
    exercise: {
      task: 'Align text in <h1> to the center.',
      placeholder: 'h1 {\n  /* Align text */\n}',
      answer: 'text-align: center',
      answerAlt: 'text-align:center',
      hint: 'Type "text-align: center;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Fonts',
    icon: '🔤',
    w3url: 'https://www.w3schools.com/css/css_font.asp',
    desc: 'CSS font properties define the font family, weight, size, and style of a text.',
    xp: 85,
    sections: [
      {
        heading: 'Font Family & Size',
        code: `p {
  font-family: "Times New Roman", Times, serif;
  font-size: 1.25rem;
  font-weight: bold;
}`
      }
    ],
    exercise: {
      task: 'Set the font-family of <p> to "Arial".',
      placeholder: 'p {\n  /* Set font-family */\n}',
      answer: 'font-family: Arial',
      answerAlt: 'font-family:Arial',
      hint: 'Type "font-family: Arial;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Icons',
    icon: '✨',
    w3url: 'https://www.w3schools.com/css/css_icons.asp',
    desc: 'How to add icons from libraries like Font Awesome, Bootstrap, and Google Material Icons.',
    xp: 75,
    sections: [
      {
        heading: 'Google Material Icons',
        code: `<link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons">
<i class="material-icons">favorite</i>`
      }
    ],
    exercise: {
      task: 'Set the font-size of an icon class .material-icons to 36px.',
      placeholder: '.material-icons {\n  /* Set font-size */\n}',
      answer: 'font-size: 36px',
      answerAlt: 'font-size:36px',
      hint: 'Type "font-size: 36px;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Links',
    icon: '🔗',
    w3url: 'https://www.w3schools.com/css/css_link.asp',
    desc: 'Links can be styled with any CSS property, and styled differently depending on their state (:link, :visited, :hover, :active).',
    xp: 85,
    sections: [
      {
        heading: 'Link Pseudo-classes',
        code: `/* unvisited link */
a:link { color: red; }
/* visited link */
a:visited { color: green; }
/* mouse over link */
a:hover { color: hotpink; text-decoration: underline; }
/* selected link */
a:active { color: blue; }`
      }
    ],
    exercise: {
      task: 'Remove underlines from all <a> links using text-decoration.',
      placeholder: 'a {\n  /* Remove underline */\n}',
      answer: 'text-decoration: none',
      answerAlt: 'text-decoration:none',
      hint: 'Type "text-decoration: none;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Lists',
    icon: '📋',
    w3url: 'https://www.w3schools.com/css/css_list.asp',
    desc: 'The CSS list properties allow you to set different list item markers for ordered and unordered lists.',
    xp: 80,
    sections: [
      {
        heading: 'List Style Type',
        code: `ul.circle { list-style-type: circle; }
ul.none { list-style-type: none; margin: 0; padding: 0; }`
      }
    ],
    exercise: {
      task: 'Remove list bullets from <ul> using list-style-type: none.',
      placeholder: 'ul {\n  /* Remove bullets */\n}',
      answer: 'list-style-type: none',
      answerAlt: 'list-style-type:none',
      hint: 'Type "list-style-type: none;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Tables',
    icon: '📊',
    w3url: 'https://www.w3schools.com/css/css_table.asp',
    desc: 'Style HTML tables with borders, padding, hover highlights, and zebra stripes.',
    xp: 85,
    sections: [
      {
        heading: 'Collapsing Table Borders',
        code: `table, th, td {
  border: 1px solid black;
  border-collapse: collapse;
  padding: 10px;
}`
      }
    ],
    exercise: {
      task: 'Collapse borders on <table> using border-collapse: collapse.',
      placeholder: 'table {\n  /* Collapse borders */\n}',
      answer: 'border-collapse: collapse',
      answerAlt: 'border-collapse:collapse',
      hint: 'Type "border-collapse: collapse;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Display',
    icon: '👁️',
    w3url: 'https://www.w3schools.com/css/css_display_visibility.asp',
    desc: 'The display property specifies how an element is displayed: block, inline, inline-block, or none.',
    xp: 90,
    sections: [
      {
        heading: 'Block vs Inline',
        code: `/* Hides element */
.hidden { display: none; }

/* Display as block */
span { display: block; }`
      }
    ],
    exercise: {
      task: 'Hide an element with class .secret using display: none.',
      placeholder: '.secret {\n  /* Hide */\n}',
      answer: 'display: none',
      answerAlt: 'display:none',
      hint: 'Type "display: none;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Max-width',
    icon: '↔️',
    w3url: 'https://www.w3schools.com/css/css_max-width.asp',
    desc: 'Using max-width instead of width improves browser handling of small windows and mobile displays.',
    xp: 80,
    sections: [
      {
        heading: 'Responsive Max-width',
        code: `div.responsive-box {
  max-width: 800px;
  margin: auto;
}`
      }
    ],
    exercise: {
      task: 'Set max-width of <div> to 600px.',
      placeholder: 'div {\n  /* Set max-width */\n}',
      answer: 'max-width: 600px',
      answerAlt: 'max-width:600px',
      hint: 'Type "max-width: 600px;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Position',
    icon: '📍',
    w3url: 'https://www.w3schools.com/css/css_positioning.asp',
    desc: 'The position property specifies the type of positioning method used: static, relative, fixed, absolute, or sticky.',
    xp: 95,
    sections: [
      {
        heading: 'Position Values',
        code: `div.relative {
  position: relative;
  left: 30px;
}
div.fixed {
  position: fixed;
  bottom: 0;
  right: 0;
}`
      }
    ],
    exercise: {
      task: 'Set the position of an element to "fixed".',
      placeholder: 'div {\n  /* Set position to fixed */\n}',
      answer: 'position: fixed',
      answerAlt: 'position:fixed',
      hint: 'Type "position: fixed;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Position Offsets',
    icon: '🧭',
    w3url: 'https://www.w3schools.com/css/css_positioning.asp',
    desc: 'Elements are positioned using the top, bottom, left, and right offset properties.',
    xp: 85,
    sections: [
      {
        heading: 'Offset Properties',
        code: `div.pin {
  position: absolute;
  top: 10px;
  right: 20px;
}`
      }
    ],
    exercise: {
      task: 'Position an element 50px from the top.',
      placeholder: 'div {\n  position: absolute;\n  /* Top offset */\n}',
      answer: 'top: 50px',
      answerAlt: 'top:50px',
      hint: 'Type "top: 50px;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Z-index',
    icon: '📚',
    w3url: 'https://www.w3schools.com/css/css_z-index.asp',
    desc: 'The z-index property specifies the stack order of an element (which element should be placed in front of, or behind, others).',
    xp: 85,
    sections: [
      {
        heading: 'Stacking Order',
        code: `img {
  position: absolute;
  left: 0px;
  top: 0px;
  z-index: -1; /* Placed behind text */
}`
      }
    ],
    exercise: {
      task: 'Set the z-index of .modal to 999.',
      placeholder: '.modal {\n  position: fixed;\n  /* Set z-index */\n}',
      answer: 'z-index: 999',
      answerAlt: 'z-index:999',
      hint: 'Type "z-index: 999;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Overflow',
    icon: '🌊',
    w3url: 'https://www.w3schools.com/css/css_overflow.asp',
    desc: 'The overflow property controls what happens to content that is too big to fit into an area: visible, hidden, scroll, or auto.',
    xp: 85,
    sections: [
      {
        heading: 'Overflow Values',
        code: `div {
  width: 200px;
  height: 50px;
  overflow: auto; /* Adds scrollbar only if content clips */
}`
      }
    ],
    exercise: {
      task: 'Hide overflowing content on <div> using overflow: hidden.',
      placeholder: 'div {\n  /* Hide overflow */\n}',
      answer: 'overflow: hidden',
      answerAlt: 'overflow:hidden',
      hint: 'Type "overflow: hidden;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Float',
    icon: '⛵',
    w3url: 'https://www.w3schools.com/css/css_float.asp',
    desc: 'The float property is used for positioning and layout on web pages: left, right, none.',
    xp: 80,
    sections: [
      {
        heading: 'Floating Images',
        code: `img {
  float: right;
  margin-left: 15px;
}`
      }
    ],
    exercise: {
      task: 'Float an image to the right.',
      placeholder: 'img {\n  /* Float right */\n}',
      answer: 'float: right',
      answerAlt: 'float:right',
      hint: 'Type "float: right;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Inline-block',
    icon: '🧱',
    w3url: 'https://www.w3schools.com/css/css_inline-block.asp',
    desc: 'Compared to display: inline, the major difference is that inline-block allows to set a width and height on the element.',
    xp: 85,
    sections: [
      {
        heading: 'Using inline-block',
        code: `span.box {
  display: inline-block;
  width: 100px;
  height: 100px;
  padding: 5px;
}`
      }
    ],
    exercise: {
      task: 'Set the display of <span> to inline-block.',
      placeholder: 'span {\n  /* Set inline-block */\n}',
      answer: 'display: inline-block',
      answerAlt: 'display:inline-block',
      hint: 'Type "display: inline-block;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Align',
    icon: '⚖️',
    w3url: 'https://www.w3schools.com/css/css_align.asp',
    desc: 'Methods to align elements horizontally and vertically in modern CSS.',
    xp: 90,
    sections: [
      {
        heading: 'Centering with Flexbox',
        code: `.center-flex {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
}`
      }
    ],
    exercise: {
      task: 'Center items on cross axis in a flex container using align-items: center.',
      placeholder: '.container {\n  display: flex;\n  /* Center vertically */\n}',
      answer: 'align-items: center',
      answerAlt: 'align-items:center',
      hint: 'Type "align-items: center;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Combinators',
    icon: '🔗',
    w3url: 'https://www.w3schools.com/css/css_combinators.asp',
    desc: 'A combinator explains the relationship between the selectors: descendant (space), child (>), adjacent sibling (+), general sibling (~).',
    xp: 95,
    sections: [
      {
        heading: 'Child and Sibling Selectors',
        code: `/* Descendant */
div p { background-color: yellow; }

/* Child */
div > p { background-color: yellow; }

/* Adjacent Sibling */
div + p { background-color: yellow; }`
      }
    ],
    exercise: {
      task: 'Select direct child <p> elements of <div> using the child combinator (>).',
      placeholder: '/* Select direct child p */\ndiv > p {\n  color: red;\n}',
      answer: 'div > p',
      answerAlt: 'div>p',
      hint: 'Type "div > p"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Pseudo-classes',
    icon: '🎭',
    w3url: 'https://www.w3schools.com/css/css_pseudo_classes.asp',
    desc: 'A pseudo-class is used to define a special state of an element, like :hover, :active, and :focus.',
    xp: 90,
    sections: [
      {
        heading: 'Hover State',
        code: `button:hover {
  background-color: #2ecc71;
  transform: translateY(-2px);
}`
      }
    ],
    exercise: {
      task: 'Change color of <a> to green when the user mouses over it using :hover.',
      placeholder: 'a:hover {\n  /* Set color */\n}',
      answer: 'color: green',
      answerAlt: 'color:green',
      hint: 'Type "color: green;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Pseudo-elements',
    icon: '✨',
    w3url: 'https://www.w3schools.com/css/css_pseudo_elements.asp',
    desc: 'A CSS pseudo-element is used to style specified parts of an element, like ::before and ::after.',
    xp: 95,
    sections: [
      {
        heading: '::before and ::after',
        code: `h1::before {
  content: "★ ";
  color: gold;
}`
      }
    ],
    exercise: {
      task: 'Insert content "★ " before all <h2> headings.',
      placeholder: 'h2::before {\n  /* Insert content */\n}',
      answer: 'content: "★ "',
      answerAlt: "content: '★ '",
      hint: 'Type content: "★ ";'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Opacity',
    icon: '👻',
    w3url: 'https://www.w3schools.com/css/css_image_transparency.asp',
    desc: 'The opacity property specifies the opacity/transparency of an element from 0.0 to 1.0.',
    xp: 80,
    sections: [
      {
        heading: 'Transparent Elements',
        code: `img.faded {
  opacity: 0.5;
}`
      }
    ],
    exercise: {
      task: 'Set the opacity of an element to 0.7.',
      placeholder: '.card {\n  /* Set opacity */\n}',
      answer: 'opacity: 0.7',
      answerAlt: 'opacity:0.7',
      hint: 'Type "opacity: 0.7;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Navigation Bars',
    icon: '🧭',
    w3url: 'https://www.w3schools.com/css/css_navbar.asp',
    desc: 'Create horizontal and vertical navigation bars using CSS lists and flexbox.',
    xp: 90,
    sections: [
      {
        heading: 'Horizontal Navbar',
        code: `ul.navbar {
  list-style-type: none;
  margin: 0;
  padding: 0;
  display: flex;
  background-color: #333;
}`
      }
    ],
    exercise: {
      task: 'Set display: flex on a navbar to align menu items horizontally.',
      placeholder: 'ul.navbar {\n  /* Align horizontally */\n}',
      answer: 'display: flex',
      answerAlt: 'display:flex',
      hint: 'Type "display: flex;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Dropdowns',
    icon: '🔽',
    w3url: 'https://www.w3schools.com/css/css_dropdowns.asp',
    desc: 'Create hoverable dropdown menus using CSS position and display properties.',
    xp: 95,
    sections: [
      {
        heading: 'Dropdown Show on Hover',
        code: `.dropdown-content {
  display: none;
  position: absolute;
}
.dropdown:hover .dropdown-content {
  display: block;
}`
      }
    ],
    exercise: {
      task: 'Show dropdown on hover using display: block.',
      placeholder: '.dropdown:hover .menu {\n  /* Show menu */\n}',
      answer: 'display: block',
      answerAlt: 'display:block',
      hint: 'Type "display: block;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Units',
    icon: '📏',
    w3url: 'https://www.w3schools.com/css/css_units.asp',
    desc: 'CSS has several different units for expressing a length: absolute (px) and relative (%, em, rem, vw, vh).',
    xp: 85,
    sections: [
      {
        heading: 'Relative Units: rem vs em vs vw',
        html: '<p><code>rem</code> is relative to font-size of the root element (<code>html</code>). <code>vw</code> and <code>vh</code> are relative to 1% of viewport width and height.</p>'
      }
    ],
    exercise: {
      task: 'Set font-size to 2rem.',
      placeholder: 'h1 {\n  /* Set font-size */\n}',
      answer: 'font-size: 2rem',
      answerAlt: 'font-size:2rem',
      hint: 'Type "font-size: 2rem;"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Specificity',
    icon: '⚔️',
    w3url: 'https://www.w3schools.com/css/css_specificity.asp',
    desc: 'If there are two or more conflicting CSS rules that point to the same element, the browser follows the rule with higher specificity.',
    xp: 100,
    sections: [
      {
        heading: 'Specificity Hierarchy',
        html: '<p>Inline styles (1000) > IDs (100) > Classes/Attributes/Pseudo-classes (10) > Elements (1).</p>'
      }
    ],
    exercise: {
      task: 'Target an element by ID #main to grant it 100 specificity points.',
      placeholder: '/* Select ID main */\n#main {\n  color: gold;\n}',
      answer: '#main',
      answerAlt: '#main ',
      hint: 'Type "#main"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS !important',
    icon: '💥',
    w3url: 'https://www.w3schools.com/css/css_important.asp',
    desc: 'The !important rule is used to add more importance than normal to a property/value.',
    xp: 85,
    sections: [
      {
        heading: 'Overriding Cascade',
        code: `#myid { color: blue; }
p { color: red !important; } /* Overrides ID! */`
      }
    ],
    exercise: {
      task: 'Add !important to color: red.',
      placeholder: 'p {\n  color: red !important;\n}',
      answer: '!important',
      answerAlt: ' !important',
      hint: 'Type "!important"'
    }
  },
  {
    category: 'CSS Tutorial',
    title: 'CSS Math Functions',
    icon: '➗',
    w3url: 'https://www.w3schools.com/css/css_math_functions.asp',
    desc: 'The CSS math functions calc(), max(), min(), and clamp() allow mathematical expressions as property values.',
    xp: 100,
    sections: [
      {
        heading: 'calc() and clamp()',
        code: `div {
  width: calc(100% - 100px);
  font-size: clamp(1rem, 2.5vw, 2rem);
}`
      }
    ],
    exercise: {
      task: 'Calculate width as 100% minus 50px using calc().',
      placeholder: 'div {\n  /* Set width with calc */\n}',
      answer: 'width: calc(100% - 50px)',
      answerAlt: 'width:calc(100% - 50px)',
      hint: 'Type "width: calc(100% - 50px);"'
    }
  },

  // ── CSS ADVANCED ─────────────────────────────────────────────────────────
  {
    category: 'CSS Advanced',
    title: 'CSS Rounded Corners',
    icon: '⭕',
    w3url: 'https://www.w3schools.com/css/css3_borders.asp',
    desc: 'With CSS border-radius property, you can give any element rounded corners.',
    xp: 90,
    sections: [
      {
        heading: 'Rounded Corners',
        code: `#round1 { border-radius: 25px; }
#round2 { border-radius: 50px 20px; }`
      }
    ],
    exercise: {
      task: 'Give an element a 25px border-radius.',
      placeholder: 'div {\n  /* Add border-radius */\n}',
      answer: 'border-radius: 25px',
      answerAlt: 'border-radius:25px',
      hint: 'Type "border-radius: 25px;"'
    }
  },
  {
    category: 'CSS Advanced',
    title: 'CSS Gradients',
    icon: '🌈',
    w3url: 'https://www.w3schools.com/css/css3_gradients.asp',
    desc: 'CSS gradients let you display smooth transitions between two or more specified colors: linear and radial.',
    xp: 95,
    sections: [
      {
        heading: 'Linear Gradients',
        code: `div.grad {
  background: linear-gradient(to right, red, yellow);
}`
      }
    ],
    exercise: {
      task: 'Create a linear-gradient from blue to red.',
      placeholder: 'div {\n  background: linear-gradient(to right, blue, red);\n}',
      answer: 'linear-gradient',
      answerAlt: 'linear-gradient(',
      hint: 'Use linear-gradient'
    }
  },
  {
    category: 'CSS Advanced',
    title: 'CSS Shadows',
    icon: '👥',
    w3url: 'https://www.w3schools.com/css/css3_shadows.asp',
    desc: 'Add box-shadow to elements and text-shadow to typography.',
    xp: 95,
    sections: [
      {
        heading: 'box-shadow Syntax',
        code: `div {
  box-shadow: 10px 10px 5px #888888;
}
h1 {
  text-shadow: 2px 2px 4px #000000;
}`
      }
    ],
    exercise: {
      task: 'Add a text-shadow of "2px 2px 5px red" to <h1>.',
      placeholder: 'h1 {\n  /* Add text-shadow */\n}',
      answer: 'text-shadow: 2px 2px 5px red',
      answerAlt: 'text-shadow:2px 2px 5px red',
      hint: 'Type "text-shadow: 2px 2px 5px red;"'
    }
  },
  {
    category: 'CSS Advanced',
    title: 'CSS 2D Transforms',
    icon: '🔄',
    w3url: 'https://www.w3schools.com/css/css3_2dtransforms.asp',
    desc: 'CSS transforms allow you to translate, rotate, scale, and skew elements.',
    xp: 105,
    sections: [
      {
        heading: 'Rotate and Scale',
        code: `div.spin {
  transform: rotate(45deg);
}
div.grow {
  transform: scale(1.5);
}`
      }
    ],
    exercise: {
      task: 'Rotate an element by 20 degrees using transform: rotate(20deg).',
      placeholder: 'div {\n  /* Rotate */\n}',
      answer: 'transform: rotate(20deg)',
      answerAlt: 'transform:rotate(20deg)',
      hint: 'Type "transform: rotate(20deg);"'
    }
  },
  {
    category: 'CSS Advanced',
    title: 'CSS 3D Transforms',
    icon: '🧊',
    w3url: 'https://www.w3schools.com/css/css3_3dtransforms.asp',
    desc: 'CSS also supports 3D transformations: rotateX, rotateY, rotateZ, and perspective.',
    xp: 110,
    sections: [
      {
        heading: 'rotateY in 3D',
        code: `div.card-flip {
  transform: rotateY(180deg);
}`
      }
    ],
    exercise: {
      task: 'Rotate an element around the Y axis by 180 degrees.',
      placeholder: 'div {\n  /* RotateY */\n}',
      answer: 'transform: rotateY(180deg)',
      answerAlt: 'transform:rotateY(180deg)',
      hint: 'Type "transform: rotateY(180deg);"'
    }
  },
  {
    category: 'CSS Advanced',
    title: 'CSS Transitions',
    icon: '⏱️',
    w3url: 'https://www.w3schools.com/css/css3_transitions.asp',
    desc: 'CSS transitions allow you to change property values smoothly, over a given duration.',
    xp: 100,
    sections: [
      {
        heading: 'Smooth Transitions',
        code: `div {
  transition: width 2s, height 2s, transform 2s;
}`
      }
    ],
    exercise: {
      task: 'Set transition to "all 0.3s ease".',
      placeholder: 'button {\n  /* Set transition */\n}',
      answer: 'transition: all 0.3s ease',
      answerAlt: 'transition:all 0.3s ease',
      hint: 'Type "transition: all 0.3s ease;"'
    }
  },
  {
    category: 'CSS Advanced',
    title: 'CSS Animations',
    icon: '🎬',
    w3url: 'https://www.w3schools.com/css/css3_animations.asp',
    desc: 'An animation lets an element gradually change from one style to another using @keyframes.',
    xp: 115,
    sections: [
      {
        heading: '@keyframes Syntax',
        code: `@keyframes example {
  from { background-color: red; }
  to { background-color: yellow; }
}
div {
  animation-name: example;
  animation-duration: 4s;
}`
      }
    ],
    exercise: {
      task: 'Set animation-duration to 5s.',
      placeholder: 'div {\n  /* Set animation duration */\n}',
      answer: 'animation-duration: 5s',
      answerAlt: 'animation-duration:5s',
      hint: 'Type "animation-duration: 5s;"'
    }
  },
  {
    category: 'CSS Advanced',
    title: 'CSS Tooltips',
    icon: '💬',
    w3url: 'https://www.w3schools.com/css/css_tooltip.asp',
    desc: 'Create hover tooltips using absolute positioning, visibility, and opacity.',
    xp: 95,
    sections: [
      {
        heading: 'Tooltip Box',
        code: `.tooltip .tooltiptext {
  visibility: hidden;
  position: absolute;
  z-index: 1;
}
.tooltip:hover .tooltiptext {
  visibility: visible;
}`
      }
    ],
    exercise: {
      task: 'Make tooltip visible on hover using visibility: visible.',
      placeholder: '.tooltip:hover .tooltiptext {\n  /* Make visible */\n}',
      answer: 'visibility: visible',
      answerAlt: 'visibility:visible',
      hint: 'Type "visibility: visible;"'
    }
  },
  {
    category: 'CSS Advanced',
    title: 'CSS object-fit',
    icon: '🖼️',
    w3url: 'https://www.w3schools.com/css/css3_object-fit.asp',
    desc: 'The CSS object-fit property is used to specify how an <img> or <video> should be resized to fit its container: cover, contain, fill.',
    xp: 90,
    sections: [
      {
        heading: 'object-fit: cover',
        code: `img {
  width: 200px;
  height: 300px;
  object-fit: cover;
}`
      }
    ],
    exercise: {
      task: 'Set object-fit to "cover" on an image.',
      placeholder: 'img {\n  /* Set object-fit */\n}',
      answer: 'object-fit: cover',
      answerAlt: 'object-fit:cover',
      hint: 'Type "object-fit: cover;"'
    }
  },
  {
    category: 'CSS Advanced',
    title: 'CSS Variables',
    icon: '📦',
    w3url: 'https://www.w3schools.com/css/css3_variables.asp',
    desc: 'The var() function is used to insert the value of a CSS custom property (--variable-name).',
    xp: 105,
    sections: [
      {
        heading: ':root and var()',
        code: `:root {
  --main-bg-color: #2ecc71;
}
body {
  background-color: var(--main-bg-color);
}`
      }
    ],
    exercise: {
      task: 'Use the variable --main-color with var().',
      placeholder: 'p {\n  color: var(--main-color);\n}',
      answer: 'var(--main-color)',
      answerAlt: 'var(--main-color) ',
      hint: 'Use var(--main-color)'
    }
  },
  {
    category: 'CSS Advanced',
    title: 'CSS Media Queries',
    icon: '📱',
    w3url: 'https://www.w3schools.com/css/css_rwd_mediaqueries.asp',
    desc: 'Media queries allow you to apply CSS styles depending on device viewport width and orientation.',
    xp: 110,
    sections: [
      {
        heading: '@media Rule',
        code: `@media only screen and (max-width: 600px) {
  body {
    background-color: lightblue;
  }
}`
      }
    ],
    exercise: {
      task: 'Write a media query targeting screen max-width 600px.',
      placeholder: '@media (max-width: 600px) {\n  /* styles */\n}',
      answer: 'max-width: 600px',
      answerAlt: 'max-width:600px',
      hint: 'Include (max-width: 600px)'
    }
  },

  // ── CSS FLEXBOX ──────────────────────────────────────────────────────────
  {
    category: 'CSS Flexbox',
    title: 'Flexbox Intro',
    icon: '🔀',
    w3url: 'https://www.w3schools.com/css/css3_flexbox.asp',
    desc: 'The Flexible Box Layout Module makes it easier to design flexible responsive layout structures without floats.',
    xp: 100,
    sections: [
      {
        heading: 'Flex Container',
        code: `.flex-container {
  display: flex;
}`
      }
    ],
    exercise: {
      task: 'Activate flexbox by setting display: flex.',
      placeholder: '.container {\n  /* Set display */\n}',
      answer: 'display: flex',
      answerAlt: 'display:flex',
      hint: 'Type "display: flex;"'
    }
  },
  {
    category: 'CSS Flexbox',
    title: 'Flex Container',
    icon: '📦',
    w3url: 'https://www.w3schools.com/css/css3_flexbox_container.asp',
    desc: 'The flex container properties are: flex-direction, flex-wrap, flex-flow, justify-content, align-items, align-content, and gap.',
    xp: 110,
    sections: [
      {
        heading: 'justify-content and gap',
        code: `.flex-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}`
      }
    ],
    exercise: {
      task: 'Set space between flex items using justify-content: space-between.',
      placeholder: '.container {\n  display: flex;\n  /* Distribute items */\n}',
      answer: 'justify-content: space-between',
      answerAlt: 'justify-content:space-between',
      hint: 'Type "justify-content: space-between;"'
    }
  },
  {
    category: 'CSS Flexbox',
    title: 'Flex Items',
    icon: '🧩',
    w3url: 'https://www.w3schools.com/css/css3_flexbox_items.asp',
    desc: 'The flex item properties are: order, flex-grow, flex-shrink, flex-basis, flex shorthand, and align-self.',
    xp: 110,
    sections: [
      {
        heading: 'flex-grow and align-self',
        code: `.item3 {
  flex-grow: 2; /* Takes twice the space */
  align-self: flex-end;
}`
      }
    ],
    exercise: {
      task: 'Make a flex item grow to fill space using flex-grow: 1.',
      placeholder: '.item {\n  /* Set flex-grow */\n}',
      answer: 'flex-grow: 1',
      answerAlt: 'flex-grow:1',
      hint: 'Type "flex-grow: 1;"'
    }
  },
  {
    category: 'CSS Flexbox',
    title: 'Flex Responsive',
    icon: '📱',
    w3url: 'https://www.w3schools.com/css/css3_flexbox_responsive.asp',
    desc: 'Combine flexbox with media queries to transform multi-column desktop layouts into single-column mobile views.',
    xp: 115,
    sections: [
      {
        heading: 'Responsive Column Switch',
        code: `@media (max-width: 800px) {
  .flex-container {
    flex-direction: column;
  }
}`
      }
    ],
    exercise: {
      task: 'Change flex direction to column on mobile.',
      placeholder: '.container {\n  /* Set flex-direction to column */\n}',
      answer: 'flex-direction: column',
      answerAlt: 'flex-direction:column',
      hint: 'Type "flex-direction: column;"'
    }
  },

  // ── CSS GRID ─────────────────────────────────────────────────────────────
  {
    category: 'CSS Grid',
    title: 'Grid Intro',
    icon: '▦',
    w3url: 'https://www.w3schools.com/css/css_grid.asp',
    desc: 'The CSS Grid Layout Module offers a grid-based layout system, with rows and columns.',
    xp: 110,
    sections: [
      {
        heading: 'Creating a Grid Container',
        code: `.grid-container {
  display: grid;
}`
      }
    ],
    exercise: {
      task: 'Activate CSS Grid by setting display: grid.',
      placeholder: '.container {\n  /* Set grid */\n}',
      answer: 'display: grid',
      answerAlt: 'display:grid',
      hint: 'Type "display: grid;"'
    }
  },
  {
    category: 'CSS Grid',
    title: 'Grid Container',
    icon: '🗂️',
    w3url: 'https://www.w3schools.com/css/css_grid_container.asp',
    desc: 'Define grid columns, rows, and gaps using grid-template-columns, grid-template-rows, and gap.',
    xp: 120,
    sections: [
      {
        heading: 'Columns and Gap',
        code: `.grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr; /* 3 equal columns */
  gap: 15px;
}`
      }
    ],
    exercise: {
      task: 'Set grid-template-columns to "auto auto auto".',
      placeholder: '.grid {\n  display: grid;\n  /* 3 columns */\n}',
      answer: 'grid-template-columns: auto auto auto',
      answerAlt: 'grid-template-columns:auto auto auto',
      hint: 'Type "grid-template-columns: auto auto auto;"'
    }
  },
  {
    category: 'CSS Grid',
    title: 'Grid Items',
    icon: '🧱',
    w3url: 'https://www.w3schools.com/css/css_grid_item.asp',
    desc: 'A grid item can span across multiple columns and rows using grid-column and grid-row.',
    xp: 120,
    sections: [
      {
        heading: 'Spanning Columns',
        code: `.item1 {
  grid-column: 1 / span 3; /* Spans 3 columns */
}`
      }
    ],
    exercise: {
      task: 'Make a grid item span 2 columns using grid-column: span 2.',
      placeholder: '.hero {\n  /* Span 2 columns */\n}',
      answer: 'grid-column: span 2',
      answerAlt: 'grid-column:span 2',
      hint: 'Type "grid-column: span 2;"'
    }
  },

  // ── CSS RESPONSIVE (RWD) ─────────────────────────────────────────────────
  {
    category: 'CSS Responsive',
    title: 'RWD Intro',
    icon: '📱',
    w3url: 'https://www.w3schools.com/css/css_rwd_intro.asp',
    desc: 'Responsive web design makes web pages look good on all devices: desktop, tablet, and phone.',
    xp: 90,
    sections: [
      {
        heading: 'The Viewport Meta Tag',
        code: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
      }
    ],
    exercise: {
      task: 'Specify width=device-width in viewport meta tag.',
      placeholder: '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
      answer: 'width=device-width',
      answerAlt: 'width=device-width,',
      hint: 'Include width=device-width'
    }
  },
  {
    category: 'CSS Responsive',
    title: 'RWD Images',
    icon: '🖼️',
    w3url: 'https://www.w3schools.com/css/css_rwd_images.asp',
    desc: 'Responsive images will scale nicely to fit any browser size using max-width: 100% and height: auto.',
    xp: 90,
    sections: [
      {
        heading: 'Fluid Responsive Images',
        code: `img {
  max-width: 100%;
  height: auto;
}`
      }
    ],
    exercise: {
      task: 'Make images responsive with max-width: 100% and height: auto.',
      placeholder: 'img {\n  max-width: 100%;\n  /* Maintain aspect ratio */\n}',
      answer: 'height: auto',
      answerAlt: 'height:auto',
      hint: 'Type "height: auto;"'
    }
  }
];

// Attach curriculum to global window
const output = `/**
 * w3_lessons.js — Official W3Schools CSS Complete Curriculum
 * Total Lessons: ${CURRICULUM.length}
 */
window.W3_LESSONS = ${JSON.stringify(CURRICULUM, null, 2)};
`;

fs.writeFileSync('C:\\Users\\aball\\.gemini\\antigravity\\scratch\\css-bookworm-adventure\\w3_lessons.js', output, 'utf8');
console.log('✅ w3_lessons.js created successfully with ' + CURRICULUM.length + ' comprehensive lessons!');
