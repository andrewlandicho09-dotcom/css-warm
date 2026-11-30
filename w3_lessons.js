/**
 * W3Schools Full CSS Curriculum Reference Data
 * 97 lessons covering Tutorial, Advanced, Flexbox, Grid, Responsive & Cert.
 */
window.W3_LESSONS = [
  {
    "category": "CSS Tutorial",
    "title": "CSS HOME",
    "icon": "🏠",
    "w3url": "https://www.w3schools.com/css/default.asp",
    "desc": "CSS is the language we use to style an HTML document. CSS describes how HTML elements should be displayed.",
    "xp": 50,
    "sections": [
      {
        "heading": "Welcome to the W3Schools CSS Learning Track",
        "html": "<p>CSS stands for Cascading Style Sheets. It is the core styling technology of the World Wide Web alongside HTML and JavaScript.</p>"
      },
      {
        "heading": "Easy Learning with \"Try it Yourself\"",
        "code": "body {\n  background-color: #2b1810;\n  color: #ffe082;\n  font-family: Arial, sans-serif;\n}"
      }
    ],
    "exercise": {
      "task": "Set the color of body text to \"white\".",
      "placeholder": "body {\n  /* Set color to white */\n}",
      "answer": "color: white",
      "answerAlt": "color:white",
      "hint": "Type \"color: white;\""
    },
    "id": 0
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Introduction",
    "icon": "📜",
    "w3url": "https://www.w3schools.com/css/css_intro.asp",
    "desc": "Learn what CSS is, why it was created, and how it separates presentation from HTML structure.",
    "xp": 75,
    "sections": [
      {
        "heading": "What is CSS?",
        "html": "<ul><li>CSS stands for <strong>Cascading Style Sheets</strong>.</li><li>CSS describes how HTML elements are to be displayed on screen or other media.</li><li>CSS saves a huge amount of work by controlling multiple pages from one file.</li></ul>"
      },
      {
        "heading": "W3Schools Intro Example",
        "code": "body {\n  background-color: lightblue;\n}\nh1 {\n  color: white;\n  text-align: center;\n}\np {\n  font-family: verdana;\n  font-size: 20px;\n}"
      }
    ],
    "exercise": {
      "task": "W3Schools Exercise: Set the text color of <p> elements to \"red\".",
      "placeholder": "p {\n  /* Set color to red */\n}",
      "answer": "color: red",
      "answerAlt": "color:red",
      "hint": "Type \"color: red;\""
    },
    "id": 1
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Syntax",
    "icon": "📐",
    "w3url": "https://www.w3schools.com/css/css_syntax.asp",
    "desc": "A CSS rule consists of a selector and a declaration block (property: value pairs).",
    "xp": 75,
    "sections": [
      {
        "heading": "The CSS Syntax Rule",
        "html": "<p>The selector points to the HTML element you want to style. The declaration block contains one or more declarations separated by semicolons.</p>",
        "code": "selector {\n  property: value;\n  property: value;\n}"
      }
    ],
    "exercise": {
      "task": "Write a valid CSS declaration that sets font-size to 16px.",
      "placeholder": "p {\n  /* Set font-size to 16px */\n}",
      "answer": "font-size: 16px",
      "answerAlt": "font-size:16px",
      "hint": "Type \"font-size: 16px;\""
    },
    "id": 2
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Selectors",
    "icon": "🎯",
    "w3url": "https://www.w3schools.com/css/css_selectors.asp",
    "desc": "Selectors are used to find or select the HTML elements you want to style.",
    "xp": 80,
    "sections": [
      {
        "heading": "Element, Class, and ID Selectors",
        "code": "/* Element */\np { color: blue; }\n\n/* Class */\n.highlight { background-color: yellow; }\n\n/* ID */\n#header { text-align: center; }"
      }
    ],
    "exercise": {
      "task": "Select all elements with class=\"intro\" and set color to red.",
      "placeholder": ".intro {\n  /* Set color to red */\n}",
      "answer": "color: red",
      "answerAlt": "color:red",
      "hint": "Type \"color: red;\""
    },
    "id": 3
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS How To",
    "icon": "🔗",
    "w3url": "https://www.w3schools.com/css/css_howto.asp",
    "desc": "Three ways of inserting a stylesheet: External CSS, Internal CSS, and Inline CSS.",
    "xp": 75,
    "sections": [
      {
        "heading": "External CSS",
        "code": "<link rel=\"stylesheet\" href=\"mystyle.css\">"
      }
    ],
    "exercise": {
      "task": "Reference an external stylesheet named \"mystyle.css\".",
      "placeholder": "<link rel=\"stylesheet\" href=\"mystyle.css\">",
      "answer": "rel=\"stylesheet\"",
      "answerAlt": "rel='stylesheet'",
      "hint": "Include rel=\"stylesheet\""
    },
    "id": 4
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Comments",
    "icon": "💬",
    "w3url": "https://www.w3schools.com/css/css_comments.asp",
    "desc": "Comments are used to explain the code and will not be displayed in the browser.",
    "xp": 60,
    "sections": [
      {
        "heading": "CSS Comment Syntax",
        "code": "/* This is a single-line or multi-line comment */\np {\n  color: red; /* Inline comment */\n}"
      }
    ],
    "exercise": {
      "task": "Write a valid CSS comment with the word \"Hello\".",
      "placeholder": "/* Write comment here */",
      "answer": "/* Hello */",
      "answerAlt": "/*hello*/",
      "hint": "Wrap Hello in /* and */"
    },
    "id": 5
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Errors",
    "icon": "⚠️",
    "w3url": "https://www.w3schools.com/css/css_errors.asp",
    "desc": "Learn common CSS syntax mistakes such as missing semicolons, unmatched braces, and invalid values.",
    "xp": 70,
    "sections": [
      {
        "heading": "Common Mistakes",
        "html": "<p>Missing semicolons or unclosed curly braces cause the browser to ignore subsequent CSS declarations.</p>",
        "code": "/* Incorrect: missing semicolon */\np {\n  color: red\n  font-size: 16px;\n}\n\n/* Correct */\np {\n  color: red;\n  font-size: 16px;\n}"
      }
    ],
    "exercise": {
      "task": "Fix the syntax by ending the color declaration with a semicolon.",
      "placeholder": "p {\n  color: red;\n}",
      "answer": "color: red;",
      "answerAlt": "color:red;",
      "hint": "Type \"color: red;\" with a semicolon."
    },
    "id": 6
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Colors",
    "icon": "🎨",
    "w3url": "https://www.w3schools.com/css/css_colors.asp",
    "desc": "Colors in CSS are specified by predefined names, or RGB, HEX, HSL, RGBA, HSLA values.",
    "xp": 80,
    "sections": [
      {
        "heading": "CSS Color Formats",
        "code": "h1 { color: Tomato; }\nh2 { color: #ff6347; }\nh3 { color: rgb(255, 99, 71); }\np  { color: rgba(255, 99, 71, 0.8); }"
      }
    ],
    "exercise": {
      "task": "Set the text color of <h1> to the HEX value \"#ff0000\".",
      "placeholder": "h1 {\n  /* Set color to #ff0000 */\n}",
      "answer": "color: #ff0000",
      "answerAlt": "color:#ff0000",
      "hint": "Type \"color: #ff0000;\""
    },
    "id": 7
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Backgrounds",
    "icon": "🖼️",
    "w3url": "https://www.w3schools.com/css/css_background.asp",
    "desc": "The CSS background properties are used to add background effects for elements.",
    "xp": 80,
    "sections": [
      {
        "heading": "Background Shorthand",
        "code": "body {\n  background: #ffffff url(\"img_tree.png\") no-repeat right top;\n}"
      }
    ],
    "exercise": {
      "task": "Set the background color of <body> to \"lightblue\".",
      "placeholder": "body {\n  /* Set background-color to lightblue */\n}",
      "answer": "background-color: lightblue",
      "answerAlt": "background-color:lightblue",
      "hint": "Type \"background-color: lightblue;\""
    },
    "id": 8
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Borders",
    "icon": "🔲",
    "w3url": "https://www.w3schools.com/css/css_border.asp",
    "desc": "The border properties allow you to specify the style, width, and color of an element's border.",
    "xp": 80,
    "sections": [
      {
        "heading": "Border Style & Width",
        "code": "p.dotted { border-style: dotted; }\np.solid  { border-style: solid; border-width: 4px; }\np.round  { border: 2px solid red; border-radius: 8px; }"
      }
    ],
    "exercise": {
      "task": "Set a 4px solid green border on <p>.",
      "placeholder": "p {\n  /* Set border */\n}",
      "answer": "border: 4px solid green",
      "answerAlt": "border:4px solid green",
      "hint": "Type \"border: 4px solid green;\""
    },
    "id": 9
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Margins",
    "icon": "↔️",
    "w3url": "https://www.w3schools.com/css/css_margin.asp",
    "desc": "Margins create space around elements, outside of any borders.",
    "xp": 85,
    "sections": [
      {
        "heading": "Margin Shorthand",
        "code": "p {\n  margin: 25px 50px 75px 100px; /* top right bottom left */\n}\ndiv.center {\n  width: 300px;\n  margin: 0 auto; /* horizontal centering */\n}"
      }
    ],
    "exercise": {
      "task": "Set the top margin of <h1> to 30px.",
      "placeholder": "h1 {\n  /* Set top margin to 30px */\n}",
      "answer": "margin-top: 30px",
      "answerAlt": "margin-top:30px",
      "hint": "Type \"margin-top: 30px;\""
    },
    "id": 10
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Padding",
    "icon": "📦",
    "w3url": "https://www.w3schools.com/css/css_padding.asp",
    "desc": "Padding creates space around an element's content, inside of any borders.",
    "xp": 85,
    "sections": [
      {
        "heading": "Padding Values",
        "code": "div {\n  padding-top: 50px;\n  padding-right: 30px;\n  padding-bottom: 50px;\n  padding-left: 80px;\n}"
      }
    ],
    "exercise": {
      "task": "Set all 4 sides of padding to 20px on <p>.",
      "placeholder": "p {\n  /* Set padding */\n}",
      "answer": "padding: 20px",
      "answerAlt": "padding:20px",
      "hint": "Type \"padding: 20px;\""
    },
    "id": 11
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Height / Width",
    "icon": "📏",
    "w3url": "https://www.w3schools.com/css/css_dimension.asp",
    "desc": "The height and width properties are used to set the height and width of an element.",
    "xp": 80,
    "sections": [
      {
        "heading": "Setting Dimensions",
        "code": "div {\n  height: 200px;\n  width: 50%;\n  background-color: powderblue;\n}"
      }
    ],
    "exercise": {
      "task": "Set the height of <div> to 100px.",
      "placeholder": "div {\n  /* Set height */\n}",
      "answer": "height: 100px",
      "answerAlt": "height:100px",
      "hint": "Type \"height: 100px;\""
    },
    "id": 12
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Box Model",
    "icon": "📦",
    "w3url": "https://www.w3schools.com/css/css_boxmodel.asp",
    "desc": "All HTML elements can be considered as boxes. In CSS, the term \"box model\" describes layout sizing.",
    "xp": 90,
    "sections": [
      {
        "heading": "The Box Model Layers",
        "html": "<p>Content → Padding → Border → Margin.</p>",
        "code": "* {\n  box-sizing: border-box;\n}"
      }
    ],
    "exercise": {
      "task": "Apply box-sizing: border-box to all elements.",
      "placeholder": "* {\n  /* Set box-sizing */\n}",
      "answer": "box-sizing: border-box",
      "answerAlt": "box-sizing:border-box",
      "hint": "Type \"box-sizing: border-box;\""
    },
    "id": 13
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Outline",
    "icon": "🔲",
    "w3url": "https://www.w3schools.com/css/css_outline.asp",
    "desc": "An outline is a line drawn outside the element's border, to make the element stand out.",
    "xp": 80,
    "sections": [
      {
        "heading": "Outline vs Border",
        "code": "p {\n  border: 1px solid black;\n  outline: 4px solid red;\n  outline-offset: 15px;\n}"
      }
    ],
    "exercise": {
      "task": "Set an outline of \"3px dotted blue\" on <p>.",
      "placeholder": "p {\n  /* Set outline */\n}",
      "answer": "outline: 3px dotted blue",
      "answerAlt": "outline:3px dotted blue",
      "hint": "Type \"outline: 3px dotted blue;\""
    },
    "id": 14
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Text",
    "icon": "✍️",
    "w3url": "https://www.w3schools.com/css/css_text.asp",
    "desc": "Text formatting properties include color, alignment, decoration, transformation, and spacing.",
    "xp": 85,
    "sections": [
      {
        "heading": "Text Transformation and Alignment",
        "code": "p {\n  text-align: center;\n  text-transform: uppercase;\n  letter-spacing: 3px;\n  line-height: 1.8;\n}"
      }
    ],
    "exercise": {
      "task": "Align text in <h1> to the center.",
      "placeholder": "h1 {\n  /* Align text */\n}",
      "answer": "text-align: center",
      "answerAlt": "text-align:center",
      "hint": "Type \"text-align: center;\""
    },
    "id": 15
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Fonts",
    "icon": "🔤",
    "w3url": "https://www.w3schools.com/css/css_font.asp",
    "desc": "CSS font properties define the font family, weight, size, and style of a text.",
    "xp": 85,
    "sections": [
      {
        "heading": "Font Family & Size",
        "code": "p {\n  font-family: \"Times New Roman\", Times, serif;\n  font-size: 1.25rem;\n  font-weight: bold;\n}"
      }
    ],
    "exercise": {
      "task": "Set the font-family of <p> to \"Arial\".",
      "placeholder": "p {\n  /* Set font-family */\n}",
      "answer": "font-family: Arial",
      "answerAlt": "font-family:Arial",
      "hint": "Type \"font-family: Arial;\""
    },
    "id": 16
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Icons",
    "icon": "✨",
    "w3url": "https://www.w3schools.com/css/css_icons.asp",
    "desc": "How to add icons from libraries like Font Awesome, Bootstrap, and Google Material Icons.",
    "xp": 75,
    "sections": [
      {
        "heading": "Google Material Icons",
        "code": "<link rel=\"stylesheet\" href=\"https://fonts.googleapis.com/icon?family=Material+Icons\">\n<i class=\"material-icons\">favorite</i>"
      }
    ],
    "exercise": {
      "task": "Set the font-size of an icon class .material-icons to 36px.",
      "placeholder": ".material-icons {\n  /* Set font-size */\n}",
      "answer": "font-size: 36px",
      "answerAlt": "font-size:36px",
      "hint": "Type \"font-size: 36px;\""
    },
    "id": 17
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Links",
    "icon": "🔗",
    "w3url": "https://www.w3schools.com/css/css_link.asp",
    "desc": "Links can be styled with any CSS property, and styled differently depending on their state (:link, :visited, :hover, :active).",
    "xp": 85,
    "sections": [
      {
        "heading": "Link Pseudo-classes",
        "code": "/* unvisited link */\na:link { color: red; }\n/* visited link */\na:visited { color: green; }\n/* mouse over link */\na:hover { color: hotpink; text-decoration: underline; }\n/* selected link */\na:active { color: blue; }"
      }
    ],
    "exercise": {
      "task": "Remove underlines from all <a> links using text-decoration.",
      "placeholder": "a {\n  /* Remove underline */\n}",
      "answer": "text-decoration: none",
      "answerAlt": "text-decoration:none",
      "hint": "Type \"text-decoration: none;\""
    },
    "id": 18
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Lists",
    "icon": "📋",
    "w3url": "https://www.w3schools.com/css/css_list.asp",
    "desc": "The CSS list properties allow you to set different list item markers for ordered and unordered lists.",
    "xp": 80,
    "sections": [
      {
        "heading": "List Style Type",
        "code": "ul.circle { list-style-type: circle; }\nul.none { list-style-type: none; margin: 0; padding: 0; }"
      }
    ],
    "exercise": {
      "task": "Remove list bullets from <ul> using list-style-type: none.",
      "placeholder": "ul {\n  /* Remove bullets */\n}",
      "answer": "list-style-type: none",
      "answerAlt": "list-style-type:none",
      "hint": "Type \"list-style-type: none;\""
    },
    "id": 19
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Tables",
    "icon": "📊",
    "w3url": "https://www.w3schools.com/css/css_table.asp",
    "desc": "Style HTML tables with borders, padding, hover highlights, and zebra stripes.",
    "xp": 85,
    "sections": [
      {
        "heading": "Collapsing Table Borders",
        "code": "table, th, td {\n  border: 1px solid black;\n  border-collapse: collapse;\n  padding: 10px;\n}"
      }
    ],
    "exercise": {
      "task": "Collapse borders on <table> using border-collapse: collapse.",
      "placeholder": "table {\n  /* Collapse borders */\n}",
      "answer": "border-collapse: collapse",
      "answerAlt": "border-collapse:collapse",
      "hint": "Type \"border-collapse: collapse;\""
    },
    "id": 20
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Display",
    "icon": "👁️",
    "w3url": "https://www.w3schools.com/css/css_display_visibility.asp",
    "desc": "The display property specifies how an element is displayed: block, inline, inline-block, or none.",
    "xp": 90,
    "sections": [
      {
        "heading": "Block vs Inline",
        "code": "/* Hides element */\n.hidden { display: none; }\n\n/* Display as block */\nspan { display: block; }"
      }
    ],
    "exercise": {
      "task": "Hide an element with class .secret using display: none.",
      "placeholder": ".secret {\n  /* Hide */\n}",
      "answer": "display: none",
      "answerAlt": "display:none",
      "hint": "Type \"display: none;\""
    },
    "id": 21
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Max-width",
    "icon": "↔️",
    "w3url": "https://www.w3schools.com/css/css_max-width.asp",
    "desc": "Using max-width instead of width improves browser handling of small windows and mobile displays.",
    "xp": 80,
    "sections": [
      {
        "heading": "Responsive Max-width",
        "code": "div.responsive-box {\n  max-width: 800px;\n  margin: auto;\n}"
      }
    ],
    "exercise": {
      "task": "Set max-width of <div> to 600px.",
      "placeholder": "div {\n  /* Set max-width */\n}",
      "answer": "max-width: 600px",
      "answerAlt": "max-width:600px",
      "hint": "Type \"max-width: 600px;\""
    },
    "id": 22
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Position",
    "icon": "📍",
    "w3url": "https://www.w3schools.com/css/css_positioning.asp",
    "desc": "The position property specifies the type of positioning method used: static, relative, fixed, absolute, or sticky.",
    "xp": 95,
    "sections": [
      {
        "heading": "Position Values",
        "code": "div.relative {\n  position: relative;\n  left: 30px;\n}\ndiv.fixed {\n  position: fixed;\n  bottom: 0;\n  right: 0;\n}"
      }
    ],
    "exercise": {
      "task": "Set the position of an element to \"fixed\".",
      "placeholder": "div {\n  /* Set position to fixed */\n}",
      "answer": "position: fixed",
      "answerAlt": "position:fixed",
      "hint": "Type \"position: fixed;\""
    },
    "id": 23
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Position Offsets",
    "icon": "🧭",
    "w3url": "https://www.w3schools.com/css/css_positioning.asp",
    "desc": "Elements are positioned using the top, bottom, left, and right offset properties.",
    "xp": 85,
    "sections": [
      {
        "heading": "Offset Properties",
        "code": "div.pin {\n  position: absolute;\n  top: 10px;\n  right: 20px;\n}"
      }
    ],
    "exercise": {
      "task": "Position an element 50px from the top.",
      "placeholder": "div {\n  position: absolute;\n  /* Top offset */\n}",
      "answer": "top: 50px",
      "answerAlt": "top:50px",
      "hint": "Type \"top: 50px;\""
    },
    "id": 24
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Z-index",
    "icon": "📚",
    "w3url": "https://www.w3schools.com/css/css_z-index.asp",
    "desc": "The z-index property specifies the stack order of an element (which element should be placed in front of, or behind, others).",
    "xp": 85,
    "sections": [
      {
        "heading": "Stacking Order",
        "code": "img {\n  position: absolute;\n  left: 0px;\n  top: 0px;\n  z-index: -1; /* Placed behind text */\n}"
      }
    ],
    "exercise": {
      "task": "Set the z-index of .modal to 999.",
      "placeholder": ".modal {\n  position: fixed;\n  /* Set z-index */\n}",
      "answer": "z-index: 999",
      "answerAlt": "z-index:999",
      "hint": "Type \"z-index: 999;\""
    },
    "id": 25
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Overflow",
    "icon": "🌊",
    "w3url": "https://www.w3schools.com/css/css_overflow.asp",
    "desc": "The overflow property controls what happens to content that is too big to fit into an area: visible, hidden, scroll, or auto.",
    "xp": 85,
    "sections": [
      {
        "heading": "Overflow Values",
        "code": "div {\n  width: 200px;\n  height: 50px;\n  overflow: auto; /* Adds scrollbar only if content clips */\n}"
      }
    ],
    "exercise": {
      "task": "Hide overflowing content on <div> using overflow: hidden.",
      "placeholder": "div {\n  /* Hide overflow */\n}",
      "answer": "overflow: hidden",
      "answerAlt": "overflow:hidden",
      "hint": "Type \"overflow: hidden;\""
    },
    "id": 26
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Float",
    "icon": "⛵",
    "w3url": "https://www.w3schools.com/css/css_float.asp",
    "desc": "The float property is used for positioning and layout on web pages: left, right, none.",
    "xp": 80,
    "sections": [
      {
        "heading": "Floating Images",
        "code": "img {\n  float: right;\n  margin-left: 15px;\n}"
      }
    ],
    "exercise": {
      "task": "Float an image to the right.",
      "placeholder": "img {\n  /* Float right */\n}",
      "answer": "float: right",
      "answerAlt": "float:right",
      "hint": "Type \"float: right;\""
    },
    "id": 27
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Inline-block",
    "icon": "🧱",
    "w3url": "https://www.w3schools.com/css/css_inline-block.asp",
    "desc": "Compared to display: inline, the major difference is that inline-block allows to set a width and height on the element.",
    "xp": 85,
    "sections": [
      {
        "heading": "Using inline-block",
        "code": "span.box {\n  display: inline-block;\n  width: 100px;\n  height: 100px;\n  padding: 5px;\n}"
      }
    ],
    "exercise": {
      "task": "Set the display of <span> to inline-block.",
      "placeholder": "span {\n  /* Set inline-block */\n}",
      "answer": "display: inline-block",
      "answerAlt": "display:inline-block",
      "hint": "Type \"display: inline-block;\""
    },
    "id": 28
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Align",
    "icon": "⚖️",
    "w3url": "https://www.w3schools.com/css/css_align.asp",
    "desc": "Methods to align elements horizontally and vertically in modern CSS.",
    "xp": 90,
    "sections": [
      {
        "heading": "Centering with Flexbox",
        "code": ".center-flex {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 200px;\n}"
      }
    ],
    "exercise": {
      "task": "Center items on cross axis in a flex container using align-items: center.",
      "placeholder": ".container {\n  display: flex;\n  /* Center vertically */\n}",
      "answer": "align-items: center",
      "answerAlt": "align-items:center",
      "hint": "Type \"align-items: center;\""
    },
    "id": 29
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Combinators",
    "icon": "🔗",
    "w3url": "https://www.w3schools.com/css/css_combinators.asp",
    "desc": "A combinator explains the relationship between the selectors: descendant (space), child (>), adjacent sibling (+), general sibling (~).",
    "xp": 95,
    "sections": [
      {
        "heading": "Child and Sibling Selectors",
        "code": "/* Descendant */\ndiv p { background-color: yellow; }\n\n/* Child */\ndiv > p { background-color: yellow; }\n\n/* Adjacent Sibling */\ndiv + p { background-color: yellow; }"
      }
    ],
    "exercise": {
      "task": "Select direct child <p> elements of <div> using the child combinator (>).",
      "placeholder": "/* Select direct child p */\ndiv > p {\n  color: red;\n}",
      "answer": "div > p",
      "answerAlt": "div>p",
      "hint": "Type \"div > p\""
    },
    "id": 30
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Pseudo-classes",
    "icon": "🎭",
    "w3url": "https://www.w3schools.com/css/css_pseudo_classes.asp",
    "desc": "A pseudo-class is used to define a special state of an element, like :hover, :active, and :focus.",
    "xp": 90,
    "sections": [
      {
        "heading": "Hover State",
        "code": "button:hover {\n  background-color: #2ecc71;\n  transform: translateY(-2px);\n}"
      }
    ],
    "exercise": {
      "task": "Change color of <a> to green when the user mouses over it using :hover.",
      "placeholder": "a:hover {\n  /* Set color */\n}",
      "answer": "color: green",
      "answerAlt": "color:green",
      "hint": "Type \"color: green;\""
    },
    "id": 31
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Pseudo-elements",
    "icon": "✨",
    "w3url": "https://www.w3schools.com/css/css_pseudo_elements.asp",
    "desc": "A CSS pseudo-element is used to style specified parts of an element, like ::before and ::after.",
    "xp": 95,
    "sections": [
      {
        "heading": "::before and ::after",
        "code": "h1::before {\n  content: \"★ \";\n  color: gold;\n}"
      }
    ],
    "exercise": {
      "task": "Insert content \"★ \" before all <h2> headings.",
      "placeholder": "h2::before {\n  /* Insert content */\n}",
      "answer": "content: \"★ \"",
      "answerAlt": "content: '★ '",
      "hint": "Type content: \"★ \";"
    },
    "id": 32
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Opacity",
    "icon": "👻",
    "w3url": "https://www.w3schools.com/css/css_image_transparency.asp",
    "desc": "The opacity property specifies the opacity/transparency of an element from 0.0 to 1.0.",
    "xp": 80,
    "sections": [
      {
        "heading": "Transparent Elements",
        "code": "img.faded {\n  opacity: 0.5;\n}"
      }
    ],
    "exercise": {
      "task": "Set the opacity of an element to 0.7.",
      "placeholder": ".card {\n  /* Set opacity */\n}",
      "answer": "opacity: 0.7",
      "answerAlt": "opacity:0.7",
      "hint": "Type \"opacity: 0.7;\""
    },
    "id": 33
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Navigation Bars",
    "icon": "🧭",
    "w3url": "https://www.w3schools.com/css/css_navbar.asp",
    "desc": "Create horizontal and vertical navigation bars using CSS lists and flexbox.",
    "xp": 90,
    "sections": [
      {
        "heading": "Horizontal Navbar",
        "code": "ul.navbar {\n  list-style-type: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  background-color: #333;\n}"
      }
    ],
    "exercise": {
      "task": "Set display: flex on a navbar to align menu items horizontally.",
      "placeholder": "ul.navbar {\n  /* Align horizontally */\n}",
      "answer": "display: flex",
      "answerAlt": "display:flex",
      "hint": "Type \"display: flex;\""
    },
    "id": 34
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Dropdowns",
    "icon": "🔽",
    "w3url": "https://www.w3schools.com/css/css_dropdowns.asp",
    "desc": "Create hoverable dropdown menus using CSS position and display properties.",
    "xp": 95,
    "sections": [
      {
        "heading": "Dropdown Show on Hover",
        "code": ".dropdown-content {\n  display: none;\n  position: absolute;\n}\n.dropdown:hover .dropdown-content {\n  display: block;\n}"
      }
    ],
    "exercise": {
      "task": "Show dropdown on hover using display: block.",
      "placeholder": ".dropdown:hover .menu {\n  /* Show menu */\n}",
      "answer": "display: block",
      "answerAlt": "display:block",
      "hint": "Type \"display: block;\""
    },
    "id": 35
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Image Gallery",
    "icon": "🖼️",
    "w3url": "https://www.w3schools.com/css/css_image_gallery.asp",
    "desc": "CSS can be used to create image galleries with responsive grids and hover thumbnail effects.",
    "xp": 85,
    "sections": [
      {
        "heading": "Responsive Gallery Grid",
        "code": "div.gallery {\n  border: 1px solid #ccc;\n  float: left;\n  width: 180px;\n}"
      }
    ],
    "exercise": {
      "task": "Add a 1px solid #ccc border to .gallery.",
      "placeholder": ".gallery {\n  /* Set border */\n}",
      "answer": "border: 1px solid #ccc",
      "answerAlt": "border:1px solid #ccc",
      "hint": "Type border: 1px solid #ccc;"
    },
    "id": 36
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Image Sprites",
    "icon": "👾",
    "w3url": "https://www.w3schools.com/css/css_image_sprites.asp",
    "desc": "An image sprite is a collection of images put into a single image to minimize server requests.",
    "xp": 90,
    "sections": [
      {
        "heading": "Using Sprites with background-position",
        "code": "#home {\n  width: 46px;\n  height: 44px;\n  background: url(img_navsprites.gif) 0 0;\n}"
      }
    ],
    "exercise": {
      "task": "Set background-position to 0 0 for a sprite image.",
      "placeholder": "#icon {\n  /* Set background-position */\n}",
      "answer": "background-position: 0 0",
      "answerAlt": "background-position:0 0",
      "hint": "Type background-position: 0 0;"
    },
    "id": 37
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Attribute Selectors",
    "icon": "🏷️",
    "w3url": "https://www.w3schools.com/css/css_attribute_selectors.asp",
    "desc": "Style HTML elements with specific attributes or attribute values, such as [type=\"text\"] or [target=\"_blank\"].",
    "xp": 95,
    "sections": [
      {
        "heading": "Selecting Attributes",
        "code": "a[target=\"_blank\"] {\n  background-color: yellow;\n}\ninput[type=\"button\"] {\n  cursor: pointer;\n}"
      }
    ],
    "exercise": {
      "task": "Select all input elements with type=\"text\".",
      "placeholder": "/* Select input text */\ninput[type=\"text\"] {\n  width: 100%;\n}",
      "answer": "input[type=\"text\"]",
      "answerAlt": "input[type='text']",
      "hint": "Use input[type=\"text\"]"
    },
    "id": 38
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Forms",
    "icon": "📝",
    "w3url": "https://www.w3schools.com/css/css_form.asp",
    "desc": "The look of an HTML form can be greatly improved with CSS: padding, border styling, focus outlines, and submit buttons.",
    "xp": 90,
    "sections": [
      {
        "heading": "Styling Input Fields",
        "code": "input[type=text] {\n  width: 100%;\n  padding: 12px 20px;\n  box-sizing: border-box;\n}"
      }
    ],
    "exercise": {
      "task": "Set the width of text inputs to 100%.",
      "placeholder": "input[type=text] {\n  /* Set width */\n}",
      "answer": "width: 100%",
      "answerAlt": "width:100%",
      "hint": "Type width: 100%;"
    },
    "id": 39
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Counters",
    "icon": "🔢",
    "w3url": "https://www.w3schools.com/css/css_counters.asp",
    "desc": "CSS counters are like variables that can be incremented by CSS rules (counter-reset, counter-increment, content: counter()).",
    "xp": 95,
    "sections": [
      {
        "heading": "Automatic Numbering",
        "code": "body {\n  counter-reset: section;\n}\nh2::before {\n  counter-increment: section;\n  content: \"Section \" counter(section) \": \";\n}"
      }
    ],
    "exercise": {
      "task": "Increment the counter named \"step\" using counter-increment.",
      "placeholder": "li::before {\n  /* Increment step */\n}",
      "answer": "counter-increment: step",
      "answerAlt": "counter-increment:step",
      "hint": "Type counter-increment: step;"
    },
    "id": 40
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Units",
    "icon": "📏",
    "w3url": "https://www.w3schools.com/css/css_units.asp",
    "desc": "CSS has several different units for expressing a length: absolute (px) and relative (%, em, rem, vw, vh).",
    "xp": 85,
    "sections": [
      {
        "heading": "Relative Units: rem vs em vs vw",
        "html": "<p><code>rem</code> is relative to font-size of the root element (<code>html</code>). <code>vw</code> and <code>vh</code> are relative to 1% of viewport width and height.</p>"
      }
    ],
    "exercise": {
      "task": "Set font-size to 2rem.",
      "placeholder": "h1 {\n  /* Set font-size */\n}",
      "answer": "font-size: 2rem",
      "answerAlt": "font-size:2rem",
      "hint": "Type \"font-size: 2rem;\""
    },
    "id": 41
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Inheritance",
    "icon": "🧬",
    "w3url": "https://www.w3schools.com/css/css_inheritance.asp",
    "desc": "Certain properties like color, font-family, and text-align are inherited by child elements from their parent by default.",
    "xp": 85,
    "sections": [
      {
        "heading": "inherit keyword",
        "code": "span {\n  color: inherit;\n}"
      }
    ],
    "exercise": {
      "task": "Force an element to inherit color from its parent.",
      "placeholder": "span {\n  /* Inherit color */\n}",
      "answer": "color: inherit",
      "answerAlt": "color:inherit",
      "hint": "Type color: inherit;"
    },
    "id": 42
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Specificity",
    "icon": "⚔️",
    "w3url": "https://www.w3schools.com/css/css_specificity.asp",
    "desc": "If there are two or more conflicting CSS rules that point to the same element, the browser follows the rule with higher specificity.",
    "xp": 100,
    "sections": [
      {
        "heading": "Specificity Hierarchy",
        "html": "<p>Inline styles (1000) > IDs (100) > Classes/Attributes/Pseudo-classes (10) > Elements (1).</p>"
      }
    ],
    "exercise": {
      "task": "Target an element by ID #main to grant it 100 specificity points.",
      "placeholder": "/* Select ID main */\n#main {\n  color: gold;\n}",
      "answer": "#main",
      "answerAlt": "#main ",
      "hint": "Type \"#main\""
    },
    "id": 43
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS !important",
    "icon": "💥",
    "w3url": "https://www.w3schools.com/css/css_important.asp",
    "desc": "The !important rule is used to add more importance than normal to a property/value.",
    "xp": 85,
    "sections": [
      {
        "heading": "Overriding Cascade",
        "code": "#myid { color: blue; }\np { color: red !important; } /* Overrides ID! */"
      }
    ],
    "exercise": {
      "task": "Add !important to color: red.",
      "placeholder": "p {\n  color: red !important;\n}",
      "answer": "!important",
      "answerAlt": " !important",
      "hint": "Type \"!important\""
    },
    "id": 44
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Math Functions",
    "icon": "➗",
    "w3url": "https://www.w3schools.com/css/css_math_functions.asp",
    "desc": "The CSS math functions calc(), max(), min(), and clamp() allow mathematical expressions as property values.",
    "xp": 100,
    "sections": [
      {
        "heading": "calc() and clamp()",
        "code": "div {\n  width: calc(100% - 100px);\n  font-size: clamp(1rem, 2.5vw, 2rem);\n}"
      }
    ],
    "exercise": {
      "task": "Calculate width as 100% minus 50px using calc().",
      "placeholder": "div {\n  /* Set width with calc */\n}",
      "answer": "width: calc(100% - 50px)",
      "answerAlt": "width:calc(100% - 50px)",
      "hint": "Type \"width: calc(100% - 50px);\""
    },
    "id": 45
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Optimization",
    "icon": "⚡",
    "w3url": "https://www.w3schools.com/css/css_optimization.asp",
    "desc": "Techniques to optimize CSS files: minification, removing unused selectors, combining declarations, and using CSS shorthand.",
    "xp": 90,
    "sections": [
      {
        "heading": "Minification and Shorthand",
        "code": "/* Instead of 4 lines */\nmargin: 10px 20px 10px 20px;\n/* Use 2-value shorthand */\nmargin: 10px 20px;"
      }
    ],
    "exercise": {
      "task": "Combine top/bottom 10px and left/right 20px into margin shorthand.",
      "placeholder": "div {\n  /* Shorthand margin */\n}",
      "answer": "margin: 10px 20px",
      "answerAlt": "margin:10px 20px",
      "hint": "Type margin: 10px 20px;"
    },
    "id": 46
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Accessibility",
    "icon": "♿",
    "w3url": "https://www.w3schools.com/css/css_accessibility.asp",
    "desc": "Designing accessible web pages: high contrast ratios, visible focus states (:focus-visible), and screen-reader only classes.",
    "xp": 95,
    "sections": [
      {
        "heading": "Accessible Focus Indicators",
        "code": "button:focus-visible {\n  outline: 3px solid #ffbf47;\n  outline-offset: 2px;\n}"
      }
    ],
    "exercise": {
      "task": "Apply a 3px solid blue outline on :focus-visible.",
      "placeholder": "button:focus-visible {\n  /* Focus outline */\n}",
      "answer": "outline: 3px solid blue",
      "answerAlt": "outline:3px solid blue",
      "hint": "Type outline: 3px solid blue;"
    },
    "id": 47
  },
  {
    "category": "CSS Tutorial",
    "title": "CSS Website Layout",
    "icon": "🏗️",
    "w3url": "https://www.w3schools.com/css/css_website_layout.asp",
    "desc": "Standard website page layout components: Header, Navigation bar, Content area, Aside sidebar, and Footer.",
    "xp": 100,
    "sections": [
      {
        "heading": "Semantic HTML5 Page Layout",
        "code": "header { height: 80px; }\nnav { width: 100%; }\nmain { display: flex; }\nfooter { text-align: center; }"
      }
    ],
    "exercise": {
      "task": "Set footer text-align to center.",
      "placeholder": "footer {\n  /* Align center */\n}",
      "answer": "text-align: center",
      "answerAlt": "text-align:center",
      "hint": "Type text-align: center;"
    },
    "id": 48
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Rounded Corners",
    "icon": "⭕",
    "w3url": "https://www.w3schools.com/css/css3_borders.asp",
    "desc": "With CSS border-radius property, you can give any element rounded corners.",
    "xp": 90,
    "sections": [
      {
        "heading": "Rounded Corners",
        "code": "#round1 { border-radius: 25px; }\n#round2 { border-radius: 50px 20px; }"
      }
    ],
    "exercise": {
      "task": "Give an element a 25px border-radius.",
      "placeholder": "div {\n  /* Add border-radius */\n}",
      "answer": "border-radius: 25px",
      "answerAlt": "border-radius:25px",
      "hint": "Type \"border-radius: 25px;\""
    },
    "id": 49
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Border Images",
    "icon": "🖼️",
    "w3url": "https://www.w3schools.com/css/css3_border_images.asp",
    "desc": "The border-image property allows you to specify an image to be used as the border around an element.",
    "xp": 95,
    "sections": [
      {
        "heading": "border-image Shorthand",
        "code": "div {\n  border: 10px solid transparent;\n  border-image: url(border.png) 30 round;\n}"
      }
    ],
    "exercise": {
      "task": "Set border-image to url(border.png) 30 round.",
      "placeholder": "div {\n  /* Set border image */\n}",
      "answer": "border-image: url(border.png) 30 round",
      "answerAlt": "border-image:url(border.png) 30 round",
      "hint": "Type border-image: url(border.png) 30 round;"
    },
    "id": 50
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Advanced Backgrounds",
    "icon": "🎨",
    "w3url": "https://www.w3schools.com/css/css3_backgrounds.asp",
    "desc": "CSS contains multiple advanced background features: multiple backgrounds on one element, background-size (cover, contain), background-origin, and background-clip.",
    "xp": 95,
    "sections": [
      {
        "heading": "Multiple Backgrounds & background-size: cover",
        "code": "/* Multiple background images */\n#hero {\n  background-image: url(flower.png), url(paper.gif);\n  background-position: right bottom, left top;\n  background-repeat: no-repeat, repeat;\n  background-size: cover;\n}"
      },
      {
        "heading": "background-origin and background-clip",
        "code": "div {\n  border: 10px dotted black;\n  padding: 35px;\n  background: lightblue;\n  background-clip: padding-box;\n}"
      }
    ],
    "exercise": {
      "task": "Set the background-size of .banner to cover so it fills the entire container.",
      "placeholder": ".banner {\n  /* Set background-size to cover */\n}",
      "answer": "background-size: cover",
      "answerAlt": "background-size:cover",
      "hint": "Type background-size: cover;"
    },
    "id": 51
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Advanced Colors",
    "icon": "🌈",
    "w3url": "https://www.w3schools.com/css/css3_colors.asp",
    "desc": "Modern CSS supports RGBA (red, green, blue, alpha), HSL (hue, saturation, lightness), and HSLA for smooth alpha transparency gradients.",
    "xp": 90,
    "sections": [
      {
        "heading": "RGBA and HSLA Colors",
        "code": "/* RGBA with 50% opacity */\np.translucent {\n  background-color: rgba(255, 99, 71, 0.5);\n}\n\n/* HSLA: Hue 120deg (green), 100% saturation, 50% lightness, 0.3 alpha */\nh1.hsl {\n  color: hsla(120, 100%, 50%, 0.3);\n}"
      }
    ],
    "exercise": {
      "task": "Set the background-color to rgba(0, 0, 0, 0.5) for a translucent overlay.",
      "placeholder": ".overlay {\n  /* Set rgba background */\n}",
      "answer": "background-color: rgba(0, 0, 0, 0.5)",
      "answerAlt": "background-color:rgba(0,0,0,0.5)",
      "hint": "Type background-color: rgba(0, 0, 0, 0.5);"
    },
    "id": 52
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Gradients",
    "icon": "🌈",
    "w3url": "https://www.w3schools.com/css/css3_gradients.asp",
    "desc": "CSS gradients let you display smooth transitions between two or more specified colors: linear and radial.",
    "xp": 95,
    "sections": [
      {
        "heading": "Linear Gradients",
        "code": "div.grad {\n  background: linear-gradient(to right, red, yellow);\n}"
      }
    ],
    "exercise": {
      "task": "Create a linear-gradient from blue to red.",
      "placeholder": "div {\n  background: linear-gradient(to right, blue, red);\n}",
      "answer": "linear-gradient",
      "answerAlt": "linear-gradient(",
      "hint": "Use linear-gradient"
    },
    "id": 53
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Shadows",
    "icon": "👥",
    "w3url": "https://www.w3schools.com/css/css3_shadows.asp",
    "desc": "Add box-shadow to elements and text-shadow to typography.",
    "xp": 95,
    "sections": [
      {
        "heading": "box-shadow Syntax",
        "code": "div {\n  box-shadow: 10px 10px 5px #888888;\n}\nh1 {\n  text-shadow: 2px 2px 4px #000000;\n}"
      }
    ],
    "exercise": {
      "task": "Add a text-shadow of \"2px 2px 5px red\" to <h1>.",
      "placeholder": "h1 {\n  /* Add text-shadow */\n}",
      "answer": "text-shadow: 2px 2px 5px red",
      "answerAlt": "text-shadow:2px 2px 5px red",
      "hint": "Type \"text-shadow: 2px 2px 5px red;\""
    },
    "id": 54
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Text Effects",
    "icon": "✨",
    "w3url": "https://www.w3schools.com/css/css3_text_effects.asp",
    "desc": "Advanced text properties: text-overflow, word-wrap, word-break, and writing-mode.",
    "xp": 95,
    "sections": [
      {
        "heading": "Ellipsis Overflow",
        "code": "p.truncate {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}"
      }
    ],
    "exercise": {
      "task": "Set text-overflow to ellipsis.",
      "placeholder": "p {\n  /* Set ellipsis */\n}",
      "answer": "text-overflow: ellipsis",
      "answerAlt": "text-overflow:ellipsis",
      "hint": "Type text-overflow: ellipsis;"
    },
    "id": 55
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Custom Fonts",
    "icon": "🔤",
    "w3url": "https://www.w3schools.com/css/css3_fonts.asp",
    "desc": "Use @font-face to download custom web fonts from a server and use them on any webpage.",
    "xp": 100,
    "sections": [
      {
        "heading": "@font-face Rule",
        "code": "@font-face {\n  font-family: myFirstFont;\n  src: url(sansation_light.woff);\n}"
      }
    ],
    "exercise": {
      "task": "Define a custom font named \"myFont\" with @font-face.",
      "placeholder": "@font-face {\n  /* Set font-family */\n}",
      "answer": "font-family: myFont",
      "answerAlt": "font-family: \"myFont\"",
      "hint": "Type font-family: myFont;"
    },
    "id": 56
  },
  {
    "category": "CSS Advanced",
    "title": "CSS 2D Transforms",
    "icon": "🔄",
    "w3url": "https://www.w3schools.com/css/css3_2dtransforms.asp",
    "desc": "CSS transforms allow you to translate, rotate, scale, and skew elements.",
    "xp": 105,
    "sections": [
      {
        "heading": "Rotate and Scale",
        "code": "div.spin {\n  transform: rotate(45deg);\n}\ndiv.grow {\n  transform: scale(1.5);\n}"
      }
    ],
    "exercise": {
      "task": "Rotate an element by 20 degrees using transform: rotate(20deg).",
      "placeholder": "div {\n  /* Rotate */\n}",
      "answer": "transform: rotate(20deg)",
      "answerAlt": "transform:rotate(20deg)",
      "hint": "Type \"transform: rotate(20deg);\""
    },
    "id": 57
  },
  {
    "category": "CSS Advanced",
    "title": "CSS 3D Transforms",
    "icon": "🧊",
    "w3url": "https://www.w3schools.com/css/css3_3dtransforms.asp",
    "desc": "CSS also supports 3D transformations: rotateX, rotateY, rotateZ, and perspective.",
    "xp": 110,
    "sections": [
      {
        "heading": "rotateY in 3D",
        "code": "div.card-flip {\n  transform: rotateY(180deg);\n}"
      }
    ],
    "exercise": {
      "task": "Rotate an element around the Y axis by 180 degrees.",
      "placeholder": "div {\n  /* RotateY */\n}",
      "answer": "transform: rotateY(180deg)",
      "answerAlt": "transform:rotateY(180deg)",
      "hint": "Type \"transform: rotateY(180deg);\""
    },
    "id": 58
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Transitions",
    "icon": "⏱️",
    "w3url": "https://www.w3schools.com/css/css3_transitions.asp",
    "desc": "CSS transitions allow you to change property values smoothly, over a given duration.",
    "xp": 100,
    "sections": [
      {
        "heading": "Smooth Transitions",
        "code": "div {\n  transition: width 2s, height 2s, transform 2s;\n}"
      }
    ],
    "exercise": {
      "task": "Set transition to \"all 0.3s ease\".",
      "placeholder": "button {\n  /* Set transition */\n}",
      "answer": "transition: all 0.3s ease",
      "answerAlt": "transition:all 0.3s ease",
      "hint": "Type \"transition: all 0.3s ease;\""
    },
    "id": 59
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Animations",
    "icon": "🎬",
    "w3url": "https://www.w3schools.com/css/css3_animations.asp",
    "desc": "An animation lets an element gradually change from one style to another using @keyframes.",
    "xp": 115,
    "sections": [
      {
        "heading": "@keyframes Syntax",
        "code": "@keyframes example {\n  from { background-color: red; }\n  to { background-color: yellow; }\n}\ndiv {\n  animation-name: example;\n  animation-duration: 4s;\n}"
      }
    ],
    "exercise": {
      "task": "Set animation-duration to 5s.",
      "placeholder": "div {\n  /* Set animation duration */\n}",
      "answer": "animation-duration: 5s",
      "answerAlt": "animation-duration:5s",
      "hint": "Type \"animation-duration: 5s;\""
    },
    "id": 60
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Tooltips",
    "icon": "💬",
    "w3url": "https://www.w3schools.com/css/css_tooltip.asp",
    "desc": "Create hover tooltips using absolute positioning, visibility, and opacity.",
    "xp": 95,
    "sections": [
      {
        "heading": "Tooltip Box",
        "code": ".tooltip .tooltiptext {\n  visibility: hidden;\n  position: absolute;\n  z-index: 1;\n}\n.tooltip:hover .tooltiptext {\n  visibility: visible;\n}"
      }
    ],
    "exercise": {
      "task": "Make tooltip visible on hover using visibility: visible.",
      "placeholder": ".tooltip:hover .tooltiptext {\n  /* Make visible */\n}",
      "answer": "visibility: visible",
      "answerAlt": "visibility:visible",
      "hint": "Type \"visibility: visible;\""
    },
    "id": 61
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Image Styling",
    "icon": "📸",
    "w3url": "https://www.w3schools.com/css/css3_images.asp",
    "desc": "Style images into rounded circles, card thumbnails, or responsive fluid banners that scale with the viewport.",
    "xp": 90,
    "sections": [
      {
        "heading": "Rounded Images and Card Thumbnails",
        "code": "/* Rounded avatar image */\nimg.avatar {\n  border-radius: 50%;\n  width: 120px;\n  height: 120px;\n}\n\n/* Thumbnail border with hover shadow */\nimg.thumbnail {\n  border: 1px solid #ddd;\n  border-radius: 4px;\n  padding: 5px;\n}"
      }
    ],
    "exercise": {
      "task": "Create a circular avatar image by setting border-radius to 50%.",
      "placeholder": "img.avatar {\n  /* Make circle */\n}",
      "answer": "border-radius: 50%",
      "answerAlt": "border-radius:50%",
      "hint": "Type border-radius: 50%;"
    },
    "id": 62
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Image Modal",
    "icon": "🪟",
    "w3url": "https://www.w3schools.com/css/css3_image_modal.asp",
    "desc": "A modal is a lightbox dialog box/popup window that displays an enlarged image over top of the current page with a dark backdrop.",
    "xp": 100,
    "sections": [
      {
        "heading": "Modal Lightbox Overlay",
        "code": ".modal {\n  display: none; /* Hidden by default */\n  position: fixed;\n  z-index: 1000;\n  left: 0; top: 0;\n  width: 100%; height: 100%;\n  background-color: rgba(0,0,0,0.9);\n}\n\n.modal-content {\n  margin: auto;\n  display: block;\n  max-width: 80%;\n}"
      }
    ],
    "exercise": {
      "task": "Set position: fixed and z-index: 1000 on the modal overlay.",
      "placeholder": ".modal {\n  position: fixed;\n  /* Set z-index */\n}",
      "answer": "z-index: 1000",
      "answerAlt": "z-index:1000",
      "hint": "Type z-index: 1000;"
    },
    "id": 63
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Image Centering",
    "icon": "🎯",
    "w3url": "https://www.w3schools.com/css/css3_image_center.asp",
    "desc": "To center an image, convert it to a block element and apply automatic left/right margins, or center it inside a Flexbox container.",
    "xp": 85,
    "sections": [
      {
        "heading": "Centering with display: block & margin: auto",
        "code": "img.centered {\n  display: block;\n  margin-left: auto;\n  margin-right: auto;\n  width: 50%;\n}"
      }
    ],
    "exercise": {
      "task": "Center an image by setting margin: 0 auto and display: block.",
      "placeholder": "img.hero {\n  display: block;\n  /* Center with margin */\n}",
      "answer": "margin: 0 auto",
      "answerAlt": "margin:0 auto",
      "hint": "Type margin: 0 auto;"
    },
    "id": 64
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Image Filters",
    "icon": "🪄",
    "w3url": "https://www.w3schools.com/css/css3_images.asp",
    "desc": "The filter property defines visual effects (like blur and saturation) to an element (often <img>).",
    "xp": 95,
    "sections": [
      {
        "heading": "Filter Effects",
        "code": "img.gray { filter: grayscale(100%); }\nimg.blur { filter: blur(4px); }\nimg.drop { filter: drop-shadow(0 0 10px gold); }"
      }
    ],
    "exercise": {
      "task": "Apply a grayscale(100%) filter to <img>.",
      "placeholder": "img {\n  /* Filter */\n}",
      "answer": "filter: grayscale(100%)",
      "answerAlt": "filter:grayscale(100%)",
      "hint": "Type filter: grayscale(100%);"
    },
    "id": 65
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Image Shapes",
    "icon": "📐",
    "w3url": "https://www.w3schools.com/css/css3_image_shapes.asp",
    "desc": "The shape-outside property defines a geometric shape around which adjacent inline content flows, such as wrapping text around a circle or polygon.",
    "xp": 105,
    "sections": [
      {
        "heading": "Text Wrapping Around Shapes",
        "code": "img.circle-wrap {\n  float: left;\n  width: 150px;\n  height: 150px;\n  shape-outside: circle(50%);\n  border-radius: 50%;\n}"
      }
    ],
    "exercise": {
      "task": "Wrap adjacent text around a circular image using shape-outside: circle(50%).",
      "placeholder": "img.shape {\n  float: left;\n  /* Define shape-outside */\n}",
      "answer": "shape-outside: circle(50%)",
      "answerAlt": "shape-outside:circle(50%)",
      "hint": "Type shape-outside: circle(50%);"
    },
    "id": 66
  },
  {
    "category": "CSS Advanced",
    "title": "CSS object-fit",
    "icon": "🖼️",
    "w3url": "https://www.w3schools.com/css/css3_object-fit.asp",
    "desc": "The CSS object-fit property is used to specify how an <img> or <video> should be resized to fit its container: cover, contain, fill.",
    "xp": 90,
    "sections": [
      {
        "heading": "object-fit: cover",
        "code": "img {\n  width: 200px;\n  height: 300px;\n  object-fit: cover;\n}"
      }
    ],
    "exercise": {
      "task": "Set object-fit to \"cover\" on an image.",
      "placeholder": "img {\n  /* Set object-fit */\n}",
      "answer": "object-fit: cover",
      "answerAlt": "object-fit:cover",
      "hint": "Type \"object-fit: cover;\""
    },
    "id": 67
  },
  {
    "category": "CSS Advanced",
    "title": "CSS object-position",
    "icon": "📍",
    "w3url": "https://www.w3schools.com/css/css3_object-position.asp",
    "desc": "The object-position property is used together with object-fit to specify how an <img> or <video> should be positioned within its container box.",
    "xp": 95,
    "sections": [
      {
        "heading": "Aligning Scaled Media",
        "code": "img {\n  width: 200px;\n  height: 300px;\n  object-fit: cover;\n  object-position: 80% 100%;\n}"
      }
    ],
    "exercise": {
      "task": "Position an object-fit image to center top.",
      "placeholder": "img {\n  object-fit: cover;\n  /* Align position */\n}",
      "answer": "object-position: center top",
      "answerAlt": "object-position:center top",
      "hint": "Type object-position: center top;"
    },
    "id": 68
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Masking",
    "icon": "🎭",
    "w3url": "https://www.w3schools.com/css/css3_masking.asp",
    "desc": "CSS masking provides the ability to create a mask layer over an element, hiding parts of an image or element using SVG shapes or PNG alpha transparencies.",
    "xp": 110,
    "sections": [
      {
        "heading": "Masking with SVG or PNG",
        "code": ".masked-card {\n  -webkit-mask-image: url(w3logo.png);\n  mask-image: url(w3logo.png);\n  -webkit-mask-repeat: no-repeat;\n  mask-repeat: no-repeat;\n  mask-size: contain;\n}"
      }
    ],
    "exercise": {
      "task": "Apply mask-repeat: no-repeat to prevent the mask image from tiling.",
      "placeholder": ".badge {\n  mask-image: url(star.png);\n  /* Prevent mask repeat */\n}",
      "answer": "mask-repeat: no-repeat",
      "answerAlt": "mask-repeat:no-repeat",
      "hint": "Type mask-repeat: no-repeat;"
    },
    "id": 69
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Buttons",
    "icon": "🔘",
    "w3url": "https://www.w3schools.com/css/css3_buttons.asp",
    "desc": "Style clickable buttons with colors, hover states, rounded corners, box shadows, and ripple effects.",
    "xp": 90,
    "sections": [
      {
        "heading": "Modern Button Style",
        "code": "button.btn {\n  background-color: #04AA6D;\n  border: none;\n  color: white;\n  padding: 15px 32px;\n  cursor: pointer;\n}"
      }
    ],
    "exercise": {
      "task": "Set cursor: pointer on button.",
      "placeholder": "button {\n  /* Cursor */\n}",
      "answer": "cursor: pointer",
      "answerAlt": "cursor:pointer",
      "hint": "Type cursor: pointer;"
    },
    "id": 70
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Pagination",
    "icon": "📄",
    "w3url": "https://www.w3schools.com/css/css3_pagination.asp",
    "desc": "Create pagination navigation bars for multi-page tables, search results, and articles.",
    "xp": 90,
    "sections": [
      {
        "heading": "Pagination Links",
        "code": ".pagination a {\n  color: black;\n  float: left;\n  padding: 8px 16px;\n  text-decoration: none;\n}"
      }
    ],
    "exercise": {
      "task": "Float pagination items to the left using float: left.",
      "placeholder": ".pagination a {\n  /* Float left */\n}",
      "answer": "float: left",
      "answerAlt": "float:left",
      "hint": "Type float: left;"
    },
    "id": 71
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Multiple Columns",
    "icon": "📰",
    "w3url": "https://www.w3schools.com/css/css3_multiple_columns.asp",
    "desc": "The multi-column layout properties allow you to lay out text in multiple newspaper-style columns.",
    "xp": 95,
    "sections": [
      {
        "heading": "column-count and column-gap",
        "code": "div.newspaper {\n  column-count: 3;\n  column-gap: 40px;\n}"
      }
    ],
    "exercise": {
      "task": "Split text into 3 columns using column-count: 3.",
      "placeholder": ".newspaper {\n  /* 3 columns */\n}",
      "answer": "column-count: 3",
      "answerAlt": "column-count:3",
      "hint": "Type column-count: 3;"
    },
    "id": 72
  },
  {
    "category": "CSS Advanced",
    "title": "CSS User Interface",
    "icon": "🎛️",
    "w3url": "https://www.w3schools.com/css/css3_user_interface.asp",
    "desc": "CSS user interface properties: resize, outline-offset, and appearance.",
    "xp": 90,
    "sections": [
      {
        "heading": "Resizing Elements",
        "code": "div.resizable {\n  resize: both;\n  overflow: auto;\n}"
      }
    ],
    "exercise": {
      "task": "Allow an element to be resized horizontally using resize: horizontal.",
      "placeholder": "div {\n  /* Resize */\n}",
      "answer": "resize: horizontal",
      "answerAlt": "resize:horizontal",
      "hint": "Type resize: horizontal;"
    },
    "id": 73
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Variables",
    "icon": "📦",
    "w3url": "https://www.w3schools.com/css/css3_variables.asp",
    "desc": "The var() function is used to insert the value of a CSS custom property (--variable-name).",
    "xp": 105,
    "sections": [
      {
        "heading": ":root and var()",
        "code": ":root {\n  --main-bg-color: #2ecc71;\n}\nbody {\n  background-color: var(--main-bg-color);\n}"
      }
    ],
    "exercise": {
      "task": "Use the variable --main-color with var().",
      "placeholder": "p {\n  color: var(--main-color);\n}",
      "answer": "var(--main-color)",
      "answerAlt": "var(--main-color) ",
      "hint": "Use var(--main-color)"
    },
    "id": 74
  },
  {
    "category": "CSS Advanced",
    "title": "CSS @property",
    "icon": "⚙️",
    "w3url": "https://www.w3schools.com/css/css_at_property.asp",
    "desc": "The CSS @property rule allows developers to explicitly register custom CSS properties with syntax types, inheritance rules, and default initial values, enabling CSS transitions on custom variables!",
    "xp": 120,
    "sections": [
      {
        "heading": "Type-Safe CSS Custom Properties",
        "code": "@property --brand-color {\n  syntax: \"<color>\";\n  inherits: false;\n  initial-value: #d4af37;\n}\n\n.hero {\n  background: var(--brand-color);\n  transition: --brand-color 0.5s ease;\n}"
      }
    ],
    "exercise": {
      "task": "Define syntax: \"<color>\" inside a @property definition.",
      "placeholder": "@property --my-accent {\n  /* Set syntax to color */\n  inherits: true;\n  initial-value: red;\n}",
      "answer": "syntax: \"<color>\"",
      "answerAlt": "syntax: '<color>'",
      "hint": "Type syntax: \"<color>\";"
    },
    "id": 75
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Box Sizing",
    "icon": "📦",
    "w3url": "https://www.w3schools.com/css/css3_box-sizing.asp",
    "desc": "The box-sizing property allows us to include the padding and border in an element's total width and height. With border-box, a 300px box stays 300px even after adding 20px padding!",
    "xp": 90,
    "sections": [
      {
        "heading": "The Universal border-box Reset",
        "code": "* {\n  box-sizing: border-box;\n}\n\n.col {\n  width: 50%;\n  padding: 20px;\n  float: left;\n  /* With border-box, two 50% columns sit side-by-side perfectly! */\n}"
      }
    ],
    "exercise": {
      "task": "Set box-sizing: border-box on all elements with the universal selector.",
      "placeholder": "* {\n  /* Include padding in width */\n}",
      "answer": "box-sizing: border-box",
      "answerAlt": "box-sizing:border-box",
      "hint": "Type box-sizing: border-box;"
    },
    "id": 76
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Functions",
    "icon": "⚙️",
    "w3url": "https://www.w3schools.com/css/css_ref_functions.asp",
    "desc": "Common built-in CSS functions: rgb(), hsl(), linear-gradient(), calc(), var(), min(), max(), clamp(), and attr().",
    "xp": 100,
    "sections": [
      {
        "heading": "Clamp Responsive Sizing",
        "code": "h1 {\n  font-size: clamp(1.5rem, 4vw, 3rem);\n}"
      }
    ],
    "exercise": {
      "task": "Use min(100px, 50%) for width.",
      "placeholder": "div {\n  /* Set width with min */\n}",
      "answer": "width: min(100px, 50%)",
      "answerAlt": "width:min(100px, 50%)",
      "hint": "Type width: min(100px, 50%);"
    },
    "id": 77
  },
  {
    "category": "CSS Advanced",
    "title": "CSS Media Queries",
    "icon": "📱",
    "w3url": "https://www.w3schools.com/css/css_rwd_mediaqueries.asp",
    "desc": "Media queries allow you to apply CSS styles depending on device viewport width and orientation.",
    "xp": 110,
    "sections": [
      {
        "heading": "@media Rule",
        "code": "@media only screen and (max-width: 600px) {\n  body {\n    background-color: lightblue;\n  }\n}"
      }
    ],
    "exercise": {
      "task": "Write a media query targeting screen max-width 600px.",
      "placeholder": "@media (max-width: 600px) {\n  /* styles */\n}",
      "answer": "max-width: 600px",
      "answerAlt": "max-width:600px",
      "hint": "Include (max-width: 600px)"
    },
    "id": 78
  },
  {
    "category": "CSS Flexbox",
    "title": "Flexbox Intro",
    "icon": "🔀",
    "w3url": "https://www.w3schools.com/css/css3_flexbox.asp",
    "desc": "The Flexible Box Layout Module makes it easier to design flexible responsive layout structures without floats.",
    "xp": 100,
    "sections": [
      {
        "heading": "Flex Container",
        "code": ".flex-container {\n  display: flex;\n}"
      }
    ],
    "exercise": {
      "task": "Activate flexbox by setting display: flex.",
      "placeholder": ".container {\n  /* Set display */\n}",
      "answer": "display: flex",
      "answerAlt": "display:flex",
      "hint": "Type \"display: flex;\""
    },
    "id": 79
  },
  {
    "category": "CSS Flexbox",
    "title": "Flex Container",
    "icon": "📦",
    "w3url": "https://www.w3schools.com/css/css3_flexbox_container.asp",
    "desc": "The flex container properties are: flex-direction, flex-wrap, flex-flow, justify-content, align-items, align-content, and gap.",
    "xp": 110,
    "sections": [
      {
        "heading": "justify-content and gap",
        "code": ".flex-container {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 20px;\n}"
      }
    ],
    "exercise": {
      "task": "Set space between flex items using justify-content: space-between.",
      "placeholder": ".container {\n  display: flex;\n  /* Distribute items */\n}",
      "answer": "justify-content: space-between",
      "answerAlt": "justify-content:space-between",
      "hint": "Type \"justify-content: space-between;\""
    },
    "id": 80
  },
  {
    "category": "CSS Flexbox",
    "title": "Flex Items",
    "icon": "🧩",
    "w3url": "https://www.w3schools.com/css/css3_flexbox_items.asp",
    "desc": "The flex item properties are: order, flex-grow, flex-shrink, flex-basis, flex shorthand, and align-self.",
    "xp": 110,
    "sections": [
      {
        "heading": "flex-grow and align-self",
        "code": ".item3 {\n  flex-grow: 2; /* Takes twice the space */\n  align-self: flex-end;\n}"
      }
    ],
    "exercise": {
      "task": "Make a flex item grow to fill space using flex-grow: 1.",
      "placeholder": ".item {\n  /* Set flex-grow */\n}",
      "answer": "flex-grow: 1",
      "answerAlt": "flex-grow:1",
      "hint": "Type \"flex-grow: 1;\""
    },
    "id": 81
  },
  {
    "category": "CSS Flexbox",
    "title": "Flex Responsive",
    "icon": "📱",
    "w3url": "https://www.w3schools.com/css/css3_flexbox_responsive.asp",
    "desc": "Combine flexbox with media queries to transform multi-column desktop layouts into single-column mobile views.",
    "xp": 115,
    "sections": [
      {
        "heading": "Responsive Column Switch",
        "code": "@media (max-width: 800px) {\n  .flex-container {\n    flex-direction: column;\n  }\n}"
      }
    ],
    "exercise": {
      "task": "Change flex direction to column on mobile.",
      "placeholder": ".container {\n  /* Set flex-direction to column */\n}",
      "answer": "flex-direction: column",
      "answerAlt": "flex-direction:column",
      "hint": "Type \"flex-direction: column;\""
    },
    "id": 82
  },
  {
    "category": "CSS Grid",
    "title": "Grid Intro",
    "icon": "▦",
    "w3url": "https://www.w3schools.com/css/css_grid.asp",
    "desc": "The CSS Grid Layout Module offers a grid-based layout system, with rows and columns.",
    "xp": 110,
    "sections": [
      {
        "heading": "Creating a Grid Container",
        "code": ".grid-container {\n  display: grid;\n}"
      }
    ],
    "exercise": {
      "task": "Activate CSS Grid by setting display: grid.",
      "placeholder": ".container {\n  /* Set grid */\n}",
      "answer": "display: grid",
      "answerAlt": "display:grid",
      "hint": "Type \"display: grid;\""
    },
    "id": 83
  },
  {
    "category": "CSS Grid",
    "title": "Grid Container",
    "icon": "🗂️",
    "w3url": "https://www.w3schools.com/css/css_grid_container.asp",
    "desc": "Define grid columns, rows, and gaps using grid-template-columns, grid-template-rows, and gap.",
    "xp": 120,
    "sections": [
      {
        "heading": "Columns and Gap",
        "code": ".grid-container {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr; /* 3 equal columns */\n  gap: 15px;\n}"
      }
    ],
    "exercise": {
      "task": "Set grid-template-columns to \"auto auto auto\".",
      "placeholder": ".grid {\n  display: grid;\n  /* 3 columns */\n}",
      "answer": "grid-template-columns: auto auto auto",
      "answerAlt": "grid-template-columns:auto auto auto",
      "hint": "Type \"grid-template-columns: auto auto auto;\""
    },
    "id": 84
  },
  {
    "category": "CSS Grid",
    "title": "Grid Items",
    "icon": "🧱",
    "w3url": "https://www.w3schools.com/css/css_grid_item.asp",
    "desc": "A grid item can span across multiple columns and rows using grid-column and grid-row.",
    "xp": 120,
    "sections": [
      {
        "heading": "Spanning Columns",
        "code": ".item1 {\n  grid-column: 1 / span 3; /* Spans 3 columns */\n}"
      }
    ],
    "exercise": {
      "task": "Make a grid item span 2 columns using grid-column: span 2.",
      "placeholder": ".hero {\n  /* Span 2 columns */\n}",
      "answer": "grid-column: span 2",
      "answerAlt": "grid-column:span 2",
      "hint": "Type \"grid-column: span 2;\""
    },
    "id": 85
  },
  {
    "category": "CSS Grid",
    "title": "Grid 12-column Layout",
    "icon": "🏛️",
    "w3url": "https://www.w3schools.com/css/css_grid.asp",
    "desc": "Creating an industry-standard 12-column responsive layout grid using repeat(12, 1fr).",
    "xp": 120,
    "sections": [
      {
        "heading": "12 Column Template",
        "code": ".grid-12 {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 16px;\n}"
      }
    ],
    "exercise": {
      "task": "Create 12 equal fraction columns with repeat(12, 1fr).",
      "placeholder": ".grid-12 {\n  display: grid;\n  /* 12 columns */\n}",
      "answer": "grid-template-columns: repeat(12, 1fr)",
      "answerAlt": "grid-template-columns:repeat(12, 1fr)",
      "hint": "Type grid-template-columns: repeat(12, 1fr);"
    },
    "id": 86
  },
  {
    "category": "CSS Grid",
    "title": "CSS @supports",
    "icon": "🛡️",
    "w3url": "https://www.w3schools.com/cssref/css3_pr_supports.php",
    "desc": "The @supports feature query allows you to test whether a browser supports a particular CSS property before applying styles.",
    "xp": 110,
    "sections": [
      {
        "heading": "@supports Feature Query",
        "code": "@supports (display: grid) {\n  div {\n    display: grid;\n  }\n}"
      }
    ],
    "exercise": {
      "task": "Test if the browser supports display: grid with @supports (display: grid).",
      "placeholder": "@supports (display: grid) {\n  /* Grid styles */\n}",
      "answer": "@supports (display: grid)",
      "answerAlt": "@supports (display:grid)",
      "hint": "Use @supports (display: grid)"
    },
    "id": 87
  },
  {
    "category": "CSS Responsive",
    "title": "RWD Intro",
    "icon": "📱",
    "w3url": "https://www.w3schools.com/css/css_rwd_intro.asp",
    "desc": "Responsive web design makes web pages look good on all devices: desktop, tablet, and phone.",
    "xp": 90,
    "sections": [
      {
        "heading": "The Viewport Meta Tag",
        "code": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">"
      }
    ],
    "exercise": {
      "task": "Specify width=device-width in viewport meta tag.",
      "placeholder": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
      "answer": "width=device-width",
      "answerAlt": "width=device-width,",
      "hint": "Include width=device-width"
    },
    "id": 88
  },
  {
    "category": "CSS Responsive",
    "title": "RWD Viewport",
    "icon": "📱",
    "w3url": "https://www.w3schools.com/css/css_rwd_viewport.asp",
    "desc": "The viewport is the user's visible area of a web page. A <meta> viewport element controls page dimensions and scaling.",
    "xp": 90,
    "sections": [
      {
        "heading": "Setting Viewport Scale",
        "code": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">"
      }
    ],
    "exercise": {
      "task": "Set initial-scale to 1.0 in viewport content.",
      "placeholder": "<meta name=\"viewport\" content=\"initial-scale=1.0\">",
      "answer": "initial-scale=1.0",
      "answerAlt": "initial-scale=1",
      "hint": "Type initial-scale=1.0"
    },
    "id": 89
  },
  {
    "category": "CSS Responsive",
    "title": "RWD Grid View",
    "icon": "▦",
    "w3url": "https://www.w3schools.com/css/css_rwd_grid.asp",
    "desc": "Many web pages are based on a grid-view, which means that the page is divided into columns.",
    "xp": 95,
    "sections": [
      {
        "heading": "100% Fluid Width Columns",
        "code": "[class*=\"col-\"] {\n  width: 100%;\n  float: left;\n  padding: 15px;\n}"
      }
    ],
    "exercise": {
      "task": "Set width: 100% for fluid mobile column view.",
      "placeholder": ".col-mobile {\n  /* Set width */\n}",
      "answer": "width: 100%",
      "answerAlt": "width:100%",
      "hint": "Type width: 100%;"
    },
    "id": 90
  },
  {
    "category": "CSS Responsive",
    "title": "RWD Media Queries",
    "icon": "📱",
    "w3url": "https://www.w3schools.com/css/css_rwd_mediaqueries.asp",
    "desc": "Media queries are a popular technique for delivering a tailored style sheet to different devices (desktops, laptops, tablets, and mobile phones) based on viewport width.",
    "xp": 100,
    "sections": [
      {
        "heading": "Responsive Breakpoint Syntax",
        "code": "/* For desktop */\n.column {\n  width: 25%;\n  float: left;\n}\n\n/* For screens smaller than 768px */\n@media screen and (max-width: 768px) {\n  .column {\n    width: 100%;\n  }\n}"
      }
    ],
    "exercise": {
      "task": "Write a media query rule targeting max-width: 600px.",
      "placeholder": "/* Create media query for 600px */\n@media screen and (max-width: 600px) {\n  body { font-size: 14px; }\n}",
      "answer": "@media screen and (max-width: 600px)",
      "answerAlt": "@media (max-width: 600px)",
      "hint": "Type @media screen and (max-width: 600px)"
    },
    "id": 91
  },
  {
    "category": "CSS Responsive",
    "title": "RWD Images",
    "icon": "🖼️",
    "w3url": "https://www.w3schools.com/css/css_rwd_images.asp",
    "desc": "Responsive images will scale nicely to fit any browser size using max-width: 100% and height: auto.",
    "xp": 90,
    "sections": [
      {
        "heading": "Fluid Responsive Images",
        "code": "img {\n  max-width: 100%;\n  height: auto;\n}"
      }
    ],
    "exercise": {
      "task": "Make images responsive with max-width: 100% and height: auto.",
      "placeholder": "img {\n  max-width: 100%;\n  /* Maintain aspect ratio */\n}",
      "answer": "height: auto",
      "answerAlt": "height:auto",
      "hint": "Type \"height: auto;\""
    },
    "id": 92
  },
  {
    "category": "CSS Responsive",
    "title": "RWD Videos",
    "icon": "📹",
    "w3url": "https://www.w3schools.com/css/css_rwd_videos.asp",
    "desc": "Make videos responsive so they scale to fit any screen while preserving their aspect ratio (e.g. 16:9).",
    "xp": 95,
    "sections": [
      {
        "heading": "Responsive Video Styling",
        "code": "video {\n  max-width: 100%;\n  height: auto;\n}"
      }
    ],
    "exercise": {
      "task": "Set max-width: 100% on <video>.",
      "placeholder": "video {\n  /* Set max-width */\n}",
      "answer": "max-width: 100%",
      "answerAlt": "max-width:100%",
      "hint": "Type max-width: 100%;"
    },
    "id": 93
  },
  {
    "category": "CSS Responsive",
    "title": "RWD Frameworks",
    "icon": "🛠️",
    "w3url": "https://www.w3schools.com/css/css_rwd_frameworks.asp",
    "desc": "Overview of CSS frameworks that provide pre-built responsive design components: W3.CSS, Bootstrap, and Tailwind CSS.",
    "xp": 90,
    "sections": [
      {
        "heading": "W3.CSS Framework",
        "code": "<link rel=\"stylesheet\" href=\"https://www.w3schools.com/w3css/4/w3.css\">"
      }
    ],
    "exercise": {
      "task": "Include an external framework stylesheet using rel=\"stylesheet\".",
      "placeholder": "<link rel=\"stylesheet\" href=\"framework.css\">",
      "answer": "rel=\"stylesheet\"",
      "answerAlt": "rel='stylesheet'",
      "hint": "Type rel=\"stylesheet\""
    },
    "id": 94
  },
  {
    "category": "CSS Responsive",
    "title": "RWD Templates",
    "icon": "📐",
    "w3url": "https://www.w3schools.com/css/css_rwd_templates.asp",
    "desc": "W3Schools responsive templates demonstrate full real-world page layouts: marketing heroes, portfolios, blogs, and stores.",
    "xp": 100,
    "sections": [
      {
        "heading": "Mobile First Philosophy",
        "code": "/* Default: Mobile styles */\n.sidebar { display: none; }\n\n/* Desktop override */\n@media (min-width: 768px) {\n  .sidebar { display: block; }\n}"
      }
    ],
    "exercise": {
      "task": "Write a desktop media query starting at min-width: 768px.",
      "placeholder": "@media (min-width: 768px) {\n  /* Desktop rules */\n}",
      "answer": "min-width: 768px",
      "answerAlt": "min-width:768px",
      "hint": "Type min-width: 768px"
    },
    "id": 95
  },
  {
    "category": "CSS Cert",
    "title": "CSS Certificate",
    "icon": "🏆",
    "w3url": "https://www.w3schools.com/css/css_quiz.asp",
    "desc": "Test your comprehensive CSS knowledge with the final W3Schools CSS Mastery Challenge! Complete this examination to unlock the Grandmaster CSS Stylist Badge and 250 Bonus EXP.",
    "xp": 250,
    "sections": [
      {
        "heading": "The CSS Master Examination",
        "code": "/* Comprehensive Mastery Verification */\n.grandmaster-stylist {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n  gap: 2rem;\n  box-sizing: border-box;\n  animation: levelUpGlow 2s infinite alternate;\n}"
      },
      {
        "heading": "Final Step to Certification",
        "code": "/* You have mastered Selectors, Box Model, Flexbox, Grid, Animations & RWD! */"
      }
    ],
    "exercise": {
      "task": "Declare the final CSS certification rule: display: grid; with gap: 2rem;",
      "placeholder": ".cert-board {\n  display: grid;\n  /* Add 2rem gap */\n}",
      "answer": "gap: 2rem",
      "answerAlt": "gap:2rem",
      "hint": "Type gap: 2rem;"
    },
    "id": 96
  }
];
