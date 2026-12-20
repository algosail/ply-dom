# @plylang/dom

Reactive DOM components: SSR rendering, hydration, event streams, and HTML builders.

- [Attr](#plylangdomattr)
- [Browser](#plylangdombrowser)
- [Html](#plylangdomhtml)
- [View](#plylangdomview)
- [Core/Component](#plylangdomcorecomponent)
- [Core/Dynamic](#plylangdomcoredynamic)

### Types

#### `.foreign Event ;`

A DOM event.

#### `.data Namespace | HtmlNs | SvgNs | CustomNs Str ;`

XML namespace of a DOM element.

#### `.data Html v .out v .tree VNode ;`

An HTML or SVG element paired with its carried output value and VNode tree.

#### `.data Component o .out o .tree VNode ;`

A mounted-capable reactive component publishing an output value alongside its VNode tree.

#### `.data EventSource | EventSource ( Ref ElementEvents ) ;`

Wrapper around an element's mutable ElementEvents reference.

#### `.data Point .x Num .y Num ;`

2D coordinate pair (x, y) in document pixels.

### Words

#### `.def frag ( -- ( Html Unit ) ) ;`

Creates an empty Html Fragment that accepts children without rendering a wrapper DOM element.

#### `.def fragment ( ( Array ( Html Unit ) ) -- ( Html Unit ) ) ;`

Groups multiple Html nodes into a single Fragment without adding a wrapper DOM element.

#### `.def fromHtml ( ( Html v ) -- ( Component v ) ) ;`

Promotes an Html element (e.g. static markup with onMount) directly into a Component.

#### `.def text ( ( Html v ) Str -- ( Html v ) ) ;`

Appends a static text node child to an Html element.

#### `.def maybeText ( ( Html v ) ( Maybe Str ) -- ( Html v ) ) ;`

Appends a static text node when Just, or leaves the Html element unchanged when Nothing.

#### `.def liveText ( ( Html v ) ( Behavior Str ) -- ( Html v ) ) ;`

Appends a reactive text node driven by a string Behavior to an Html element.

#### `.def liveAttr ( ( Html v ) Str ( Behavior Str ) -- ( Html v ) ) ;`

Binds a named HTML attribute on an Html element to a string Behavior.

#### `.def liveMaybeAttr ( ( Html v ) Str ( Behavior ( Maybe Str ) ) -- ( Html v ) ) ;`

Binds a named HTML attribute to a Maybe Str Behavior (removes the attribute when Nothing).

#### `.def liveValue ( ( Html v ) ( Behavior Str ) -- ( Html v ) ) ;`

Binds an Html element's value property and attribute to a string Behavior.

#### `.def liveChecked ( ( Html v ) ( Behavior Bool ) -- ( Html v ) ) ;`

Binds an Html element's checked property and attribute to a boolean Behavior.

#### `.def liveBoolAttr ( ( Html v ) Str ( Behavior Bool ) -- ( Html v ) ) ;`

Binds a named boolean HTML attribute on an Html element to a boolean Behavior.

#### `.def liveClass ( ( Html v ) Str ( Behavior Bool ) -- ( Html v ) ) ;`

Toggles a named CSS class on an Html element according to a boolean Behavior.

#### `.def liveStyle ( ( Html v ) Str ( Behavior Str ) -- ( Html v ) ) ;`

Binds a named inline CSS style property on an Html element to a string Behavior.

#### `.def liveMaybeStyle ( ( Html v ) Str ( Behavior ( Maybe Str ) ) -- ( Html v ) ) ;`

Binds a named inline CSS style property to a Maybe Str Behavior (removes the property when Nothing).

#### `.def setValueOn ( ( Html v ) ( Stream Str ) -- ( Html v ) ) ;`

Imperatively writes an Html element's value whenever the string Stream fires.

#### `.def focusOn ( ( Html v ) ( Stream Event ) -- ( Html v ) ) ;`

Focuses an Html element whenever the Event Stream fires.

#### `.def onMount ( ( Html v ) ( Node -- ( Effect Unit ) ) -- ( Html v ) ) ;`

Runs the quotation when this element is mounted; its returned effect runs on unmount.

#### `.def onUnmount ( ( Html v ) ( Effect Unit ) -- ( Html v ) ) ;`

Runs the cleanup effect before unmounting the element. A second unmount is a no-op.

#### `.def events ( ( Html v ) -- EventSource ) ;`

Returns the EventSource for an Html element's root node.

#### `.def output ( ( Component o ) -- o ) ;`

Extracts the published output value of a Component.

#### `.def findByAttr ( ( Html v ) Str Str -- ( Maybe ( Html Unit ) ) ) ;`

Finds the first element with the given static attribute, searching parents before children.

#### `.def collectClasses ( ( Html v ) -- ( Array Str ) ) ;`

Collects all static and toggleable CSS class names present in an Html tree.

#### `.def event ( EventSource Str -- ( Stream Event ) ) ;`

Returns the memoized raw DOM Event Stream for the given event name.

#### `.def pageCoords ( Event -- Point ) ;`

Reads the document-relative (pageX, pageY) coordinates of a DOM Event as a Point.

#### `.foreign eventKey ( Event -- Str ) ;`

The key of a keyboard event.

#### `.foreign targetValue ( Event -- Str ) ;`

The value string of the event target, or empty string if absent.

#### `.foreign targetChecked ( Event -- Bool ) ;`

True when the event target is checked.

#### `.def windowMouseMoves ( -- ( Stream Event ) ) ;`

Global Stream of window mousemove DOM events.

### Re-exports

- [Core/Dynamic](#plylangdomcoredynamic): `OutputMux`, `MergeOutputs`, `mergeOutputs`, `mergeStream`, `keyedList`, `keyedListMerged`, `switchComponent`, `matchComponent`
- [Core/Component](#plylangdomcorecomponent): `HasAttr`, `attr`, `maybeAttr`, `boolAttr`, `Renderable`, `render`, `hydrate`, `Conditional`, `showWhen`, `Container`, `child`, `maybeChild`, `children`, `childMap`, `when`, `withMaybe`, `BindOutput`, `bindOutput`, `Connectable`, `connect`, `component`, `mapOutput`, `wireEvent`, `withState`, `clicked`, `inputValues`, `changed`, `submitted`, `keyDowns`, `valueBehavior`, `checkedBehavior`
- [Html](#plylangdomhtml): `div`, `span`, `ul`, `li`, `ol`, `dl`, `dt`, `dd`, `main_`, `header`, `footer`, `section`, `article`, `aside`, `nav`, `details`, `summary`, `a`, `button`, `input`, `output_`, `textarea`, `select`, `option`, `optgroup`, `label`, `form`, `progress`, `meter`, `fieldset`, `legend`, `datalist`, `figure`, `figcaption`, `img`, `picture`, `source`, `video`, `audio`, `iframe`, `embed`, `time`, `mark`, `p`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `code`, `pre`, `blockquote`, `var_`, `kbd`, `samp`, `cite`, `dfn`, `abbr`, `small`, `strong`, `em`, `br`, `hr`, `table`, `caption`, `colgroup`, `col`, `tbody`, `thead`, `tfoot`, `tr`, `td`, `th`, `style`, `script`, `noscript`, `template`, `slot`, `svg`, `g`, `path`, `circle`, `rect`, `line`, `polyline`, `polygon`, `ellipse`, `defs`, `clipPath`, `mask`, `pattern`, `linearGradient`, `radialGradient`, `stop`, `use_`

---

## @plylang/dom/Attr

Typed HTML, ARIA, and data attribute combinators.
Polymorphic over HasAttr: works identically on Html, View, and Component.

### Words

#### `.def idAttr ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML id attribute.

#### `.def classAttr ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML class attribute.

#### `.def name ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML name attribute.

#### `.def valueAttr ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML value attribute.

#### `.def placeholder ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML placeholder attribute.

#### `.def forAttr ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML for attribute.

#### `.def titleAttr ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML title attribute.

#### `.def langAttr ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML lang attribute.

#### `.def dirAttr ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML dir attribute.

#### `.def dirLtr ( a. HasAttr a => a -- a ) ;`

Sets dir="ltr".

#### `.def dirRtl ( a. HasAttr a => a -- a ) ;`

Sets dir="rtl".

#### `.def dirAuto ( a. HasAttr a => a -- a ) ;`

Sets dir="auto".

#### `.def tabIndex ( a. HasAttr a => a Num -- a ) ;`

Sets the HTML tabindex attribute.

#### `.def href ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML href attribute.

#### `.def src ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML src attribute.

#### `.def alt ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML alt attribute.

#### `.def rel ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML rel attribute.

#### `.def target ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML target attribute.

#### `.def targetBlank ( a. HasAttr a => a -- a ) ;`

Sets target="_blank" and rel="noopener noreferrer".

#### `.def action ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML action attribute.

#### `.def method ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML method attribute.

#### `.def methodPost ( a. HasAttr a => a -- a ) ;`

Sets method="post".

#### `.def methodGet ( a. HasAttr a => a -- a ) ;`

Sets method="get".

#### `.def typeAttr ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML type attribute.

#### `.def typeText ( a. HasAttr a => a -- a ) ;`

Sets type="text".

#### `.def typeSearch ( a. HasAttr a => a -- a ) ;`

Sets type="search".

#### `.def typePassword ( a. HasAttr a => a -- a ) ;`

Sets type="password".

#### `.def typeEmail ( a. HasAttr a => a -- a ) ;`

Sets type="email".

#### `.def typeNumber ( a. HasAttr a => a -- a ) ;`

Sets type="number".

#### `.def typeHidden ( a. HasAttr a => a -- a ) ;`

Sets type="hidden".

#### `.def typeCheckbox ( a. HasAttr a => a -- a ) ;`

Sets type="checkbox".

#### `.def typeRadio ( a. HasAttr a => a -- a ) ;`

Sets type="radio".

#### `.def typeButton ( a. HasAttr a => a -- a ) ;`

Sets type="button".

#### `.def typeSubmit ( a. HasAttr a => a -- a ) ;`

Sets type="submit".

#### `.def typeReset ( a. HasAttr a => a -- a ) ;`

Sets type="reset".

#### `.def maxLength ( a. HasAttr a => a Num -- a ) ;`

Sets the HTML maxlength attribute.

#### `.def minLength ( a. HasAttr a => a Num -- a ) ;`

Sets the HTML minlength attribute.

#### `.def rowsAttr ( a. HasAttr a => a Num -- a ) ;`

Sets the HTML rows attribute.

#### `.def colsAttr ( a. HasAttr a => a Num -- a ) ;`

Sets the HTML cols attribute.

#### `.def minAttr ( a. HasAttr a => a Num -- a ) ;`

Sets the HTML min attribute.

#### `.def maxAttr ( a. HasAttr a => a Num -- a ) ;`

Sets the HTML max attribute.

#### `.def stepAttr ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML step attribute.

#### `.def inputMode ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML inputmode attribute.

#### `.def inputModeText ( a. HasAttr a => a -- a ) ;`

Sets inputmode="text".

#### `.def inputModeNumeric ( a. HasAttr a => a -- a ) ;`

Sets inputmode="numeric".

#### `.def inputModeDecimal ( a. HasAttr a => a -- a ) ;`

Sets inputmode="decimal".

#### `.def inputModeSearch ( a. HasAttr a => a -- a ) ;`

Sets inputmode="search".

#### `.def inputModeEmail ( a. HasAttr a => a -- a ) ;`

Sets inputmode="email".

#### `.def patternAttr ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML pattern attribute.

#### `.def autocomplete ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML autocomplete attribute.

#### `.def autocompleteOff ( a. HasAttr a => a -- a ) ;`

Sets autocomplete="off".

#### `.def autocompleteUsername ( a. HasAttr a => a -- a ) ;`

Sets autocomplete="username".

#### `.def autocompleteCurrentPassword ( a. HasAttr a => a -- a ) ;`

Sets autocomplete="current-password".

#### `.def autocompleteNewPassword ( a. HasAttr a => a -- a ) ;`

Sets autocomplete="new-password".

#### `.def autocapitalize ( a. HasAttr a => a Str -- a ) ;`

Sets the HTML autocapitalize attribute.

#### `.def autocapitalizeOff ( a. HasAttr a => a -- a ) ;`

Sets autocapitalize="off".

#### `.def spellcheck ( a. HasAttr a => a Bool -- a ) ;`

Sets the HTML spellcheck attribute to "true" or "false".

#### `.def spellcheckFalse ( a. HasAttr a => a -- a ) ;`

Sets spellcheck="false".

#### `.def autofocus ( a. HasAttr a => a -- a ) ;`

Sets the HTML autofocus boolean attribute.

#### `.def disabled ( a. HasAttr a => a Bool -- a ) ;`

Sets or omits the HTML disabled boolean attribute.

#### `.def disabledAttr ( a. HasAttr a => a -- a ) ;`

Sets the HTML disabled boolean attribute.

#### `.def hidden ( a. HasAttr a => a Bool -- a ) ;`

Sets or omits the HTML hidden boolean attribute.

#### `.def hiddenAttr ( a. HasAttr a => a -- a ) ;`

Sets the HTML hidden boolean attribute.

#### `.def checked ( a. HasAttr a => a Bool -- a ) ;`

Sets or omits the HTML checked boolean attribute.

#### `.def checkedAttr ( a. HasAttr a => a -- a ) ;`

Sets the HTML checked boolean attribute.

#### `.def required ( a. HasAttr a => a Bool -- a ) ;`

Sets or omits the HTML required boolean attribute.

#### `.def requiredAttr ( a. HasAttr a => a -- a ) ;`

Sets the HTML required boolean attribute.

#### `.def readonly ( a. HasAttr a => a Bool -- a ) ;`

Sets or omits the HTML readonly boolean attribute.

#### `.def readonlyAttr ( a. HasAttr a => a -- a ) ;`

Sets the HTML readonly boolean attribute.

#### `.def selected ( a. HasAttr a => a Bool -- a ) ;`

Sets or omits the HTML selected boolean attribute.

#### `.def selectedAttr ( a. HasAttr a => a -- a ) ;`

Sets the HTML selected boolean attribute.

#### `.def role ( a. HasAttr a => a Str -- a ) ;`

Sets the ARIA role attribute.

#### `.def roleCombobox ( a. HasAttr a => a -- a ) ;`

Sets role="combobox".

#### `.def roleListbox ( a. HasAttr a => a -- a ) ;`

Sets role="listbox".

#### `.def roleOption ( a. HasAttr a => a -- a ) ;`

Sets role="option".

#### `.def roleDialog ( a. HasAttr a => a -- a ) ;`

Sets role="dialog".

#### `.def roleAlert ( a. HasAttr a => a -- a ) ;`

Sets role="alert".

#### `.def roleStatus ( a. HasAttr a => a -- a ) ;`

Sets role="status".

#### `.def ariaLabel ( a. HasAttr a => a Str -- a ) ;`

Sets the aria-label attribute.

#### `.def ariaLabelledBy ( a. HasAttr a => a Str -- a ) ;`

Sets the aria-labelledby attribute.

#### `.def ariaDescribedBy ( a. HasAttr a => a Str -- a ) ;`

Sets the aria-describedby attribute.

#### `.def ariaControls ( a. HasAttr a => a Str -- a ) ;`

Sets the aria-controls attribute.

#### `.def ariaExpanded ( a. HasAttr a => a Bool -- a ) ;`

Sets the aria-expanded attribute to "true" or "false".

#### `.def ariaSelected ( a. HasAttr a => a Bool -- a ) ;`

Sets the aria-selected attribute to "true" or "false".

#### `.def ariaActiveDescendant ( a. HasAttr a => a Str -- a ) ;`

Sets the aria-activedescendant attribute.

#### `.def ariaAutocomplete ( a. HasAttr a => a Str -- a ) ;`

Sets the aria-autocomplete attribute.

#### `.def ariaCurrent ( a. HasAttr a => a Str -- a ) ;`

Sets the aria-current attribute.

#### `.def ariaCurrentPage ( a. HasAttr a => a -- a ) ;`

Sets aria-current="page".

#### `.def ariaCurrentTrue ( a. HasAttr a => a -- a ) ;`

Sets aria-current="true".

```ply
a "/home" href ariaCurrentPage "Home" text render  ' => "<a href=\"/home\" aria-current=\"page\">Home</a>"
```

#### `.def ariaHidden ( a. HasAttr a => a Bool -- a ) ;`

Sets the aria-hidden attribute to "true" or "false".

#### `.def ariaHiddenTrue ( a. HasAttr a => a -- a ) ;`

Sets aria-hidden="true".

#### `.def ariaLive ( a. HasAttr a => a Str -- a ) ;`

Sets the aria-live attribute.

#### `.def ariaLiveOff ( a. HasAttr a => a -- a ) ;`

Sets aria-live="off".

#### `.def ariaLivePolite ( a. HasAttr a => a -- a ) ;`

Sets aria-live="polite".

#### `.def ariaLiveAssertive ( a. HasAttr a => a -- a ) ;`

Sets aria-live="assertive".

#### `.def dataAttr ( a. HasAttr a => a Str Str -- a ) ;`

Sets a data-* attribute with the given suffix and value.

```ply
input typeText "title" name 80 maxLength autocompleteOff spellcheckFalse "field" "main" dataAttr render  ' => "<input type=\"text\" name=\"title\" maxlength=\"80\" autocomplete=\"off\" spellcheck=\"false\" data-field=\"main\">"
```

#### `.def dataFlag ( a. HasAttr a => a Str -- a ) ;`

Sets a boolean data-* attribute with an empty string value.

```ply
button typeSubmit "save" dataFlag render  ' => "<button type=\"submit\" data-save=\"\"></button>"
button true disabled false hidden render  ' => "<button disabled=\"\"></button>"
```

### Re-exports

- [Core/Component](#plylangdomcorecomponent): `maybeAttr`, `boolAttr`

---

## @plylang/dom/Browser

Browser DOM and event helpers for client-side islands and event handlers.

### Types

#### `.foreign Node ;`

A DOM node.

#### `.foreign Event ;`

A DOM event.

### Words

#### `.foreign targetValue ( Event -- Str ) ;`

The value string of the event target, or empty string if absent.

#### `.foreign targetChecked ( Event -- Bool ) ;`

True when the event target is checked.

#### `.foreign eventKey ( Event -- Str ) ;`

The key of a keyboard event.

#### `.foreign preventDefault ( Event -- ) ;`

Prevents the browser default action for an event.

#### `.foreign isComposing ( Event -- Bool ) ;`

True while an IME composition is active on the event.

#### `.foreign cursorOf ( Node -- Num ) ;`

Current text selection cursor position on an input node.

#### `.foreign setInputValue ( Node Str Num -- ) ;`

Updates an input node's value and caret position.

#### `.foreign scrollIntoView ( Node -- ) ;`

Scrolls a DOM element into view if needed (block: nearest).

#### `.foreign formField ( Node Str -- Str ) ;`

Reads the value of a named field in the nearest enclosing form, or empty string.

#### `.foreign lookupAttr ( Node Str -- ( Maybe Str ) ) ;`

Reads an attribute value from a DOM element, returning Nothing if absent.

#### `.foreign lookupFormField ( Node Str -- ( Maybe Str ) ) ;`

Reads the value of a named field in the nearest enclosing form, returning Nothing if absent.

#### `.foreign addEventListener ( Node Str ( Event -- ) -- ( -- Unit ) ) ;`

Attaches an event listener to a node; the returned quotation removes it.

#### `.foreign onAnimationFrame ( ( Num -- ) -- ( -- Unit ) ) ;`

Calls the quotation with elapsed milliseconds each animation frame. Returns a stop quotation.

#### `.foreign isBrowser ( -- Bool ) ;`

True when running in a browser document environment (false during SSR).

---

## @plylang/dom/Html

HTML and SVG element constructors returning Html Unit.
text, attr, and child keep the parent element underneath the value they add.

### Words

#### `.def div ( -- ( Html Unit ) ) ;`

Creates an HTML `<div>` element.

#### `.def span ( -- ( Html Unit ) ) ;`

Creates an HTML `<span>` element.

#### `.def ul ( -- ( Html Unit ) ) ;`

Creates an HTML `<ul>` element.

#### `.def li ( -- ( Html Unit ) ) ;`

Creates an HTML `<li>` element.

#### `.def ol ( -- ( Html Unit ) ) ;`

Creates an HTML `<ol>` element.

#### `.def dl ( -- ( Html Unit ) ) ;`

Creates an HTML `<dl>` element.

#### `.def dt ( -- ( Html Unit ) ) ;`

Creates an HTML `<dt>` element.

#### `.def dd ( -- ( Html Unit ) ) ;`

Creates an HTML `<dd>` element.

#### `.def main_ ( -- ( Html Unit ) ) ;`

Creates an HTML `<main>` element.

#### `.def header ( -- ( Html Unit ) ) ;`

Creates an HTML `<header>` element.

#### `.def footer ( -- ( Html Unit ) ) ;`

Creates an HTML `<footer>` element.

#### `.def section ( -- ( Html Unit ) ) ;`

Creates an HTML `<section>` element.

#### `.def article ( -- ( Html Unit ) ) ;`

Creates an HTML `<article>` element.

#### `.def aside ( -- ( Html Unit ) ) ;`

Creates an HTML `<aside>` element.

#### `.def nav ( -- ( Html Unit ) ) ;`

Creates an HTML `<nav>` element.

#### `.def details ( -- ( Html Unit ) ) ;`

Creates an HTML `<details>` element.

#### `.def summary ( -- ( Html Unit ) ) ;`

Creates an HTML `<summary>` element.

#### `.def a ( -- ( Html Unit ) ) ;`

Creates an HTML `<a>` element.

#### `.def button ( -- ( Html Unit ) ) ;`

Creates an HTML `<button>` element.

#### `.def input ( -- ( Html Unit ) ) ;`

Creates an HTML `<input>` element.

#### `.def output_ ( -- ( Html Unit ) ) ;`

Creates an HTML `<output>` element.

#### `.def textarea ( -- ( Html Unit ) ) ;`

Creates an HTML `<textarea>` element.

#### `.def select ( -- ( Html Unit ) ) ;`

Creates an HTML `<select>` element.

#### `.def option ( -- ( Html Unit ) ) ;`

Creates an HTML `<option>` element.

#### `.def optgroup ( -- ( Html Unit ) ) ;`

Creates an HTML `<optgroup>` element.

#### `.def label ( -- ( Html Unit ) ) ;`

Creates an HTML `<label>` element.

#### `.def form ( -- ( Html Unit ) ) ;`

Creates an HTML `<form>` element.

#### `.def progress ( -- ( Html Unit ) ) ;`

Creates an HTML `<progress>` element.

#### `.def meter ( -- ( Html Unit ) ) ;`

Creates an HTML `<meter>` element.

#### `.def fieldset ( -- ( Html Unit ) ) ;`

Creates an HTML `<fieldset>` element.

#### `.def legend ( -- ( Html Unit ) ) ;`

Creates an HTML `<legend>` element.

#### `.def datalist ( -- ( Html Unit ) ) ;`

Creates an HTML `<datalist>` element.

#### `.def figure ( -- ( Html Unit ) ) ;`

Creates an HTML `<figure>` element.

#### `.def figcaption ( -- ( Html Unit ) ) ;`

Creates an HTML `<figcaption>` element.

#### `.def img ( -- ( Html Unit ) ) ;`

Creates an HTML `<img>` element.

#### `.def picture ( -- ( Html Unit ) ) ;`

Creates an HTML `<picture>` element.

#### `.def source ( -- ( Html Unit ) ) ;`

Creates an HTML `<source>` element.

#### `.def video ( -- ( Html Unit ) ) ;`

Creates an HTML `<video>` element.

#### `.def audio ( -- ( Html Unit ) ) ;`

Creates an HTML `<audio>` element.

#### `.def iframe ( -- ( Html Unit ) ) ;`

Creates an HTML `<iframe>` element.

#### `.def embed ( -- ( Html Unit ) ) ;`

Creates an HTML `<embed>` element.

#### `.def time ( -- ( Html Unit ) ) ;`

Creates an HTML `<time>` element.

#### `.def mark ( -- ( Html Unit ) ) ;`

Creates an HTML `<mark>` element.

#### `.def p ( -- ( Html Unit ) ) ;`

Creates an HTML `<p>` element.

#### `.def h1 ( -- ( Html Unit ) ) ;`

Creates an HTML `<h1>` element.

#### `.def h2 ( -- ( Html Unit ) ) ;`

Creates an HTML `<h2>` element.

#### `.def h3 ( -- ( Html Unit ) ) ;`

Creates an HTML `<h3>` element.

#### `.def h4 ( -- ( Html Unit ) ) ;`

Creates an HTML `<h4>` element.

#### `.def h5 ( -- ( Html Unit ) ) ;`

Creates an HTML `<h5>` element.

#### `.def h6 ( -- ( Html Unit ) ) ;`

Creates an HTML `<h6>` element.

#### `.def code ( -- ( Html Unit ) ) ;`

Creates an HTML `<code>` element.

#### `.def pre ( -- ( Html Unit ) ) ;`

Creates an HTML `<pre>` element.

#### `.def blockquote ( -- ( Html Unit ) ) ;`

Creates an HTML `<blockquote>` element.

#### `.def var_ ( -- ( Html Unit ) ) ;`

Creates an HTML `<var>` element.

#### `.def kbd ( -- ( Html Unit ) ) ;`

Creates an HTML `<kbd>` element.

#### `.def samp ( -- ( Html Unit ) ) ;`

Creates an HTML `<samp>` element.

#### `.def cite ( -- ( Html Unit ) ) ;`

Creates an HTML `<cite>` element.

#### `.def dfn ( -- ( Html Unit ) ) ;`

Creates an HTML `<dfn>` element.

#### `.def abbr ( -- ( Html Unit ) ) ;`

Creates an HTML `<abbr>` element.

#### `.def small ( -- ( Html Unit ) ) ;`

Creates an HTML `<small>` element.

#### `.def strong ( -- ( Html Unit ) ) ;`

Creates an HTML `<strong>` element.

#### `.def em ( -- ( Html Unit ) ) ;`

Creates an HTML `<em>` element.

#### `.def del ( -- ( Html Unit ) ) ;`

Creates an HTML `<del>` element.

#### `.def s ( -- ( Html Unit ) ) ;`

Creates an HTML `<s>` element.

#### `.def ins ( -- ( Html Unit ) ) ;`

Creates an HTML `<ins>` element.

#### `.def sup ( -- ( Html Unit ) ) ;`

Creates an HTML `<sup>` element.

#### `.def sub_ ( -- ( Html Unit ) ) ;`

Creates an HTML `<sub>` element.

#### `.def ruby ( -- ( Html Unit ) ) ;`

Creates an HTML `<ruby>` element.

#### `.def rt ( -- ( Html Unit ) ) ;`

Creates an HTML `<rt>` element.

#### `.def rp ( -- ( Html Unit ) ) ;`

Creates an HTML `<rp>` element.

#### `.def br ( -- ( Html Unit ) ) ;`

Creates an HTML `<br>` element.

#### `.def hr ( -- ( Html Unit ) ) ;`

Creates an HTML `<hr>` element.

#### `.def table ( -- ( Html Unit ) ) ;`

Creates an HTML `<table>` element.

#### `.def caption ( -- ( Html Unit ) ) ;`

Creates an HTML `<caption>` element.

#### `.def colgroup ( -- ( Html Unit ) ) ;`

Creates an HTML `<colgroup>` element.

#### `.def col ( -- ( Html Unit ) ) ;`

Creates an HTML `<col>` element.

#### `.def tbody ( -- ( Html Unit ) ) ;`

Creates an HTML `<tbody>` element.

#### `.def thead ( -- ( Html Unit ) ) ;`

Creates an HTML `<thead>` element.

#### `.def tfoot ( -- ( Html Unit ) ) ;`

Creates an HTML `<tfoot>` element.

#### `.def tr ( -- ( Html Unit ) ) ;`

Creates an HTML `<tr>` element.

#### `.def td ( -- ( Html Unit ) ) ;`

Creates an HTML `<td>` element.

#### `.def th ( -- ( Html Unit ) ) ;`

Creates an HTML `<th>` element.

#### `.def style ( -- ( Html Unit ) ) ;`

Creates an HTML `<style>` element.

#### `.def script ( -- ( Html Unit ) ) ;`

Creates an HTML `<script>` element.

#### `.def noscript ( -- ( Html Unit ) ) ;`

Creates an HTML `<noscript>` element.

#### `.def template ( -- ( Html Unit ) ) ;`

Creates an HTML `<template>` element.

#### `.def slot ( -- ( Html Unit ) ) ;`

Creates an HTML `<slot>` element.

#### `.def svg ( -- ( Html Unit ) ) ;`

Creates an SVG `<svg>` element.

#### `.def g ( -- ( Html Unit ) ) ;`

Creates an SVG `<g>` element.

#### `.def path ( -- ( Html Unit ) ) ;`

Creates an SVG `<path>` element.

#### `.def circle ( -- ( Html Unit ) ) ;`

Creates an SVG `<circle>` element.

#### `.def rect ( -- ( Html Unit ) ) ;`

Creates an SVG `<rect>` element.

#### `.def line ( -- ( Html Unit ) ) ;`

Creates an SVG `<line>` element.

#### `.def polyline ( -- ( Html Unit ) ) ;`

Creates an SVG `<polyline>` element.

#### `.def polygon ( -- ( Html Unit ) ) ;`

Creates an SVG `<polygon>` element.

#### `.def ellipse ( -- ( Html Unit ) ) ;`

Creates an SVG `<ellipse>` element.

#### `.def defs ( -- ( Html Unit ) ) ;`

Creates an SVG `<defs>` element.

#### `.def clipPath ( -- ( Html Unit ) ) ;`

Creates an SVG `<clipPath>` element.

#### `.def mask ( -- ( Html Unit ) ) ;`

Creates an SVG `<mask>` element.

#### `.def pattern ( -- ( Html Unit ) ) ;`

Creates an SVG `<pattern>` element.

#### `.def linearGradient ( -- ( Html Unit ) ) ;`

Creates an SVG `<linearGradient>` element.

#### `.def radialGradient ( -- ( Html Unit ) ) ;`

Creates an SVG `<radialGradient>` element.

#### `.def stop ( -- ( Html Unit ) ) ;`

Creates an SVG `<stop>` element.

#### `.def use_ ( -- ( Html Unit ) ) ;`

Creates an SVG `<use>` element.

#### `.def frag ( -- ( Html Unit ) ) ;`

Creates an empty Html Fragment that accepts children without rendering a wrapper DOM element.

#### `.def fragment ( ( Array ( Html Unit ) ) -- ( Html Unit ) ) ;`

Groups multiple Html nodes into a single Fragment without adding a wrapper DOM element.

#### `.def fromHtml ( ( Html v ) -- ( Component v ) ) ;`

Promotes an Html element (e.g. static markup with onMount) directly into a Component.

#### `.def text ( ( Html v ) Str -- ( Html v ) ) ;`

Appends a static text node child to an Html element.

#### `.def maybeText ( ( Html v ) ( Maybe Str ) -- ( Html v ) ) ;`

Appends a static text node when Just, or leaves the Html element unchanged when Nothing.

#### `.def liveText ( ( Html v ) ( Behavior Str ) -- ( Html v ) ) ;`

Appends a reactive text node driven by a string Behavior to an Html element.

#### `.def liveAttr ( ( Html v ) Str ( Behavior Str ) -- ( Html v ) ) ;`

Binds a named HTML attribute on an Html element to a string Behavior.

#### `.def liveMaybeAttr ( ( Html v ) Str ( Behavior ( Maybe Str ) ) -- ( Html v ) ) ;`

Binds a named HTML attribute to a Maybe Str Behavior (removes the attribute when Nothing).

#### `.def liveMaybeStyle ( ( Html v ) Str ( Behavior ( Maybe Str ) ) -- ( Html v ) ) ;`

Binds a named inline CSS style property to a Maybe Str Behavior (removes the property when Nothing).

### Re-exports

- [Core/Component](#plylangdomcorecomponent): `attr`, `maybeAttr`, `boolAttr`, `child`, `maybeChild`, `children`, `childMap`, `when`, `withMaybe`, `bindOutput`

---

## @plylang/dom/View

Pure-FRP reactive views.
A View a is a DOM subtree paired with a Stream of messages flowing upward.
Element builders compose point-free on the stack.

### Types

#### `.newtype View a = ( Html ( Stream a ) ) ;`

A reactive DOM element whose output is a Stream of messages.

### Instances

- `Functor View`
- `HasAttr ( View a )`
- `Conditional ( View a )`
- `Renderable ( View a )`
- `Container ( View a ) ( View a )`
- `Container ( View a ) ( Html Unit )`
- `Container ( View a ) ( Component ( Stream a ) )`
- `Container ( View a ) ( Component Unit )`

### Words

#### `.def viewStream ( ( View a ) -- ( Stream a ) ) ;`

Extracts the message stream flowing up from a View.

#### `.def viewTree ( ( View a ) -- VNode ) ;`

Extracts the underlying VNode of a View.

#### `.def toComponent ( ( View a ) -- ( Component ( Stream a ) ) ) ;`

Converts a View into a Component publishing its message Stream.

#### `.def discardOutput ( ( Component a ) -- ( Component Unit ) ) ;`

Discards a Component's outward value, producing Component Unit.

#### `.def child ( ( View a ) ( View a ) -- ( View a ) ) ;`

Appends a child View inside a parent View, merging both message Streams (unifies message types cleanly).

#### `.def maybeChild ( ( View a ) ( Maybe ( View a ) ) -- ( View a ) ) ;`

Appends an optional child View when Just, leaving the parent unchanged when Nothing.

#### `.def static ( ( Html Unit ) -- ( View a ) ) ;`

Lifts a static Html Unit subtree into a View of any message type.

#### `.def childHtml ( ( View a ) ( Html Unit ) -- ( View a ) ) ;`

Appends a static Html Unit child inside a parent View.

#### `.def childComp ( ( View a ) ( Component Unit ) -- ( View a ) ) ;`

Appends a Component Unit (e.g. a nested island) inside a parent View.

#### `.def children ( ( View a ) ( Array ( View a ) ) -- ( View a ) ) ;`

Nests an array of child Views inside a parent View, merging all message Streams.

#### `.def childMap ( ( View a ) ( Array b ) ( b -- ( View a ) ) -- ( View a ) ) ;`

Maps each item in an array to a child View and appends them all inside the parent View.

#### `.def frag ( -- ( View a ) ) ;`

Creates an empty View Fragment that accepts child Views without rendering a wrapper DOM element.

#### `.def fragment ( ( Array ( View a ) ) -- ( View a ) ) ;`

Groups multiple Views into a single Fragment without a wrapper DOM element, merging all message Streams.

```ply
div < span "a" text span "b" text > children [ drop 1 ] onClick render  ' => "<div><span>a</span><span>b</span></div>"
```

#### `.def el ( Str -- ( View a ) ) ;`

Creates an HTML element with an empty message stream.

#### `.def div ( -- ( View a ) ) ;`

Creates a reactive `<div>` View element.

#### `.def span ( -- ( View a ) ) ;`

Creates a reactive `<span>` View element.

#### `.def ul ( -- ( View a ) ) ;`

Creates a reactive `<ul>` View element.

#### `.def li ( -- ( View a ) ) ;`

Creates a reactive `<li>` View element.

#### `.def p ( -- ( View a ) ) ;`

Creates a reactive `<p>` View element.

#### `.def input ( -- ( View a ) ) ;`

Creates a reactive `<input>` View element.

#### `.def button ( -- ( View a ) ) ;`

Creates a reactive `<button>` View element.

#### `.def section ( -- ( View a ) ) ;`

Creates a reactive `<section>` View element.

#### `.def header ( -- ( View a ) ) ;`

Creates a reactive `<header>` View element.

#### `.def footer ( -- ( View a ) ) ;`

Creates a reactive `<footer>` View element.

#### `.def main_ ( -- ( View a ) ) ;`

Creates a reactive `<main>` View element.

#### `.def nav ( -- ( View a ) ) ;`

Creates a reactive `<nav>` View element.

#### `.def a ( -- ( View a ) ) ;`

Creates a reactive `<a>` View element.

#### `.def label ( -- ( View a ) ) ;`

Creates a reactive `<label>` View element.

#### `.def form ( -- ( View a ) ) ;`

Creates a reactive `<form>` View element.

#### `.def article ( -- ( View a ) ) ;`

Creates a reactive `<article>` View element.

#### `.def h1 ( -- ( View a ) ) ;`

Creates a reactive `<h1>` View element.

#### `.def h2 ( -- ( View a ) ) ;`

Creates a reactive `<h2>` View element.

#### `.def h3 ( -- ( View a ) ) ;`

Creates a reactive `<h3>` View element.

#### `.def h4 ( -- ( View a ) ) ;`

Creates a reactive `<h4>` View element.

#### `.def strong ( -- ( View a ) ) ;`

Creates a reactive `<strong>` View element.

#### `.def em ( -- ( View a ) ) ;`

Creates a reactive `<em>` View element.

#### `.def del ( -- ( View a ) ) ;`

Creates a reactive `<del>` View element.

#### `.def s ( -- ( View a ) ) ;`

Creates a reactive `<s>` View element.

#### `.def ins ( -- ( View a ) ) ;`

Creates a reactive `<ins>` View element.

#### `.def sup ( -- ( View a ) ) ;`

Creates a reactive `<sup>` View element.

#### `.def sub_ ( -- ( View a ) ) ;`

Creates a reactive `<sub>` View element.

#### `.def code ( -- ( View a ) ) ;`

Creates a reactive `<code>` View element.

#### `.def pre ( -- ( View a ) ) ;`

Creates a reactive `<pre>` View element.

#### `.def textarea ( -- ( View a ) ) ;`

Creates a reactive `<textarea>` View element.

#### `.def ol ( -- ( View a ) ) ;`

Creates a reactive `<ol>` View element.

#### `.def dl ( -- ( View a ) ) ;`

Creates a reactive `<dl>` View element.

#### `.def dt ( -- ( View a ) ) ;`

Creates a reactive `<dt>` View element.

#### `.def dd ( -- ( View a ) ) ;`

Creates a reactive `<dd>` View element.

#### `.def h5 ( -- ( View a ) ) ;`

Creates a reactive `<h5>` View element.

#### `.def h6 ( -- ( View a ) ) ;`

Creates a reactive `<h6>` View element.

#### `.def select ( -- ( View a ) ) ;`

Creates a reactive `<select>` View element.

#### `.def option ( -- ( View a ) ) ;`

Creates a reactive `<option>` View element.

#### `.def details ( -- ( View a ) ) ;`

Creates a reactive `<details>` View element.

#### `.def summary ( -- ( View a ) ) ;`

Creates a reactive `<summary>` View element.

#### `.def table ( -- ( View a ) ) ;`

Creates a reactive `<table>` View element.

#### `.def thead ( -- ( View a ) ) ;`

Creates a reactive `<thead>` View element.

#### `.def tbody ( -- ( View a ) ) ;`

Creates a reactive `<tbody>` View element.

#### `.def tr ( -- ( View a ) ) ;`

Creates a reactive `<tr>` View element.

#### `.def th ( -- ( View a ) ) ;`

Creates a reactive `<th>` View element.

#### `.def td ( -- ( View a ) ) ;`

Creates a reactive `<td>` View element.

#### `.def ruby ( -- ( View a ) ) ;`

Creates a reactive `<ruby>` View element.

#### `.def rt ( -- ( View a ) ) ;`

Creates a reactive `<rt>` View element.

#### `.def small ( -- ( View a ) ) ;`

Creates a reactive `<small>` View element.

#### `.def hr ( -- ( View a ) ) ;`

Creates a reactive `<hr>` View element.

#### `.def br ( -- ( View a ) ) ;`

Creates a reactive `<br>` View element.

#### `.def figure ( -- ( View a ) ) ;`

Creates a reactive `<figure>` View element.

#### `.def figcaption ( -- ( View a ) ) ;`

Creates a reactive `<figcaption>` View element.

#### `.def img ( -- ( View a ) ) ;`

Creates a reactive `<img>` View element.

#### `.def time ( -- ( View a ) ) ;`

Creates a reactive `<time>` View element.

#### `.def mark ( -- ( View a ) ) ;`

Creates a reactive `<mark>` View element.

#### `.def text ( ( View a ) Str -- ( View a ) ) ;`

Appends a static text child to the View.

#### `.def maybeText ( ( View a ) ( Maybe Str ) -- ( View a ) ) ;`

Appends a static text child when Just, or leaves the View unchanged when Nothing.

#### `.def liveText ( ( View a ) ( Behavior Str ) -- ( View a ) ) ;`

Appends a reactive text child driven by a string Behavior.

#### `.def liveAttr ( ( View a ) ( Behavior Str ) Str -- ( View a ) ) ;`

Binds a named HTML attribute on the View to a string Behavior.

#### `.def liveMaybeAttr ( ( View a ) ( Behavior ( Maybe Str ) ) Str -- ( View a ) ) ;`

Binds a named HTML attribute on the View to a Maybe Str Behavior (removes it when Nothing).

#### `.def liveBoolAttr ( ( View a ) ( Behavior Bool ) Str -- ( View a ) ) ;`

Binds a named boolean HTML attribute on the View to a boolean Behavior.

#### `.def liveValue ( ( View a ) ( Behavior Str ) -- ( View a ) ) ;`

Binds the View element's value property and attribute to a string Behavior.

#### `.def setValueOn ( ( View a ) ( Stream Str ) -- ( View a ) ) ;`

Imperatively sets the View element's value whenever the string Stream fires.

#### `.def liveClass ( ( View a ) ( Behavior Bool ) Str -- ( View a ) ) ;`

Toggles a named CSS class on the View according to a boolean Behavior.

#### `.def liveStyle ( ( View a ) ( Behavior Str ) Str -- ( View a ) ) ;`

Binds a named inline CSS style property on the View to a string Behavior.

#### `.def liveMaybeStyle ( ( View a ) ( Behavior ( Maybe Str ) ) Str -- ( View a ) ) ;`

Binds a named inline CSS style property to a Maybe Str Behavior (clears it when Nothing).

#### `.def focusOn ( ( View a ) ( Stream Event ) -- ( View a ) ) ;`

Focuses the View element whenever the Event Stream fires.

#### `.def onMount ( ( View a ) ( Node -- ( Effect Unit ) ) -- ( View a ) ) ;`

Runs a callback with the mounted DOM node; its returned effect runs on unmount.

#### `.def onUnmount ( ( View a ) ( Effect Unit ) -- ( View a ) ) ;`

Runs a cleanup effect when the View unmounts.

#### `.def emit ( ( View a ) ( Stream a ) -- ( View a ) ) ;`

Merges an external message Stream into the View's output stream.

#### `.def onEvent ( ( View a ) Str ( Event -- a ) -- ( View a ) ) ;`

Listens for a DOM event on this element and emits mapped messages into its Stream.

#### `.def onEventMaybe ( ( View a ) Str ( Event -- ( Maybe a ) ) -- ( View a ) ) ;`

Listens for a DOM event and emits only Just messages into the View's Stream.

#### `.def onSample ( ( View a ) ( Behavior b ) Str ( Event b -- a ) -- ( View a ) ) ;`

Samples a Behavior when a DOM event fires, emitting the combined message into the View's Stream.

#### `.def onSampleMaybe ( ( View a ) ( Behavior b ) Str ( Event b -- ( Maybe a ) ) -- ( View a ) ) ;`

Samples a Behavior when a DOM event fires, emitting only Just messages into the View's Stream.

#### `.def onClick ( ( View a ) ( Event -- a ) -- ( View a ) ) ;`

Listens for click events on the View and emits mapped messages.

#### `.def onInput ( ( View a ) ( Event -- a ) -- ( View a ) ) ;`

Listens for input events on the View and emits mapped messages.

#### `.def onChange ( ( View a ) ( Event -- a ) -- ( View a ) ) ;`

Listens for change events on the View and emits mapped messages.

#### `.def onSubmit ( ( View a ) ( Event -- a ) -- ( View a ) ) ;`

Listens for submit events on the View and emits mapped messages.

#### `.def onFocus ( ( View a ) ( Event -- a ) -- ( View a ) ) ;`

Listens for focus events on the View and emits mapped messages.

#### `.def onBlur ( ( View a ) ( Event -- a ) -- ( View a ) ) ;`

Listens for blur events on the View and emits mapped messages.

#### `.def onKeyDown ( ( View a ) ( Event -- a ) -- ( View a ) ) ;`

Listens for keydown events on the View and emits mapped messages.

#### `.def onKeyDownMaybe ( ( View a ) ( Event -- ( Maybe a ) ) -- ( View a ) ) ;`

Listens for keydown events on the View and emits only Just messages.

#### `.def onMouseDown ( ( View a ) ( Event -- a ) -- ( View a ) ) ;`

Listens for mousedown events on the View and emits mapped messages.

#### `.def onClickMsg ( ( View a ) a -- ( View a ) ) ;`

Listens for click events on the View and emits a constant message.

#### `.def onInputValue ( ( View a ) ( Str -- a ) -- ( View a ) ) ;`

Listens for input events and emits messages constructed from targetValue.

#### `.def onChangeValue ( ( View a ) ( Str -- a ) -- ( View a ) ) ;`

Listens for change events and emits messages constructed from targetValue.

#### `.def onChecked ( ( View a ) ( Bool -- a ) -- ( View a ) ) ;`

Listens for change events and emits messages constructed from targetChecked.

#### `.def onKey ( ( View a ) ( Str -- ( Maybe a ) ) -- ( View a ) ) ;`

Listens for keydown events outside IME composition and emits Just messages from eventKey.

#### `.def onEnter ( ( View a ) a -- ( View a ) ) ;`

Listens for Enter keydown outside IME composition, prevents default, and emits the message.

#### `.def onEscape ( ( View a ) a -- ( View a ) ) ;`

Listens for Escape keydown outside IME composition, prevents default, and emits the message.

#### `.def onSubmitMsg ( ( View a ) a -- ( View a ) ) ;`

Listens for form submit events, prevents default browser navigation, and emits the message.

#### `.def onClickSample ( ( Behavior b ) ( View a ) ( Event b -- a ) -- ( Behavior b ) ( View a ) ) ;`

Samples the Behavior sitting directly under the View on click/mousedown/keydown.

#### `.def onMouseDownSample ( ( Behavior b ) ( View a ) ( Event b -- a ) -- ( Behavior b ) ( View a ) ) ;`

Samples the Behavior sitting directly under the View on mousedown and emits mapped messages.

#### `.def onKeyDownSampleMaybe ( ( Behavior b ) ( View a ) ( Event b -- ( Maybe a ) ) -- ( Behavior b ) ( View a ) ) ;`

Samples the Behavior sitting directly under the View on keydown and emits only Just messages.

#### `.def bindText ( ( Behavior s ) ( View a ) ( s -- Str ) -- ( Behavior s ) ( View a ) ) ;`

Projects text from the Behavior underneath the View and binds it as live text.

#### `.def bindAttr ( ( Behavior s ) ( View a ) ( s -- Str ) Str -- ( Behavior s ) ( View a ) ) ;`

Projects a string from the Behavior underneath the View and binds it to a named attribute.

#### `.def bindMaybeAttr ( ( Behavior s ) ( View a ) ( s -- ( Maybe Str ) ) Str -- ( Behavior s ) ( View a ) ) ;`

Projects a Maybe Str from the Behavior underneath and sets or removes the named attribute.

#### `.def bindBoolAttr ( ( Behavior s ) ( View a ) ( s -- Bool ) Str -- ( Behavior s ) ( View a ) ) ;`

Projects a boolean from the Behavior underneath the View and binds it to a named boolean attribute.

#### `.def bindClass ( ( Behavior s ) ( View a ) ( s -- Bool ) Str -- ( Behavior s ) ( View a ) ) ;`

Projects a boolean from the Behavior underneath the View and toggles a named CSS class.

#### `.def bindStyle ( ( Behavior s ) ( View a ) ( s -- Str ) Str -- ( Behavior s ) ( View a ) ) ;`

Projects a string from the Behavior underneath the View and binds it to an inline CSS property.

#### `.def bindMaybeStyle ( ( Behavior s ) ( View a ) ( s -- ( Maybe Str ) ) Str -- ( Behavior s ) ( View a ) ) ;`

Projects a Maybe Str from the Behavior underneath and sets or clears an inline CSS property.

#### `.def bindValue ( ( Behavior s ) ( View a ) ( s -- Str ) -- ( Behavior s ) ( View a ) ) ;`

Projects a string from the Behavior underneath the View and binds it to the element's value.

#### `.def bindScroll ( ( Behavior s ) ( View a ) ( s -- Bool ) -- ( Behavior s ) ( View a ) ) ;`

Projects a boolean from the Behavior underneath the View and scrolls into view when true.

#### `.def bindChild ( ( Behavior s ) ( View a ) ( ( Behavior s ) -- ( View a ) ) -- ( Behavior s ) ( View a ) ) ;`

Builds a child View from the Behavior underneath and appends it to the parent View.

#### `.def bindView ( ( Behavior s ) ( View a ) ( s -- t ) ( ( Behavior t ) -- ( View b ) ) ( b -- a ) -- ( Behavior s ) ( View a ) ) ;`

Projects a sub-state from the Behavior underneath, renders a child View, lifts its messages, and appends it.

#### `.def bindEach ( Ord k => ( Behavior s ) ( View a ) ( s -- ( Array b ) ) ( b -- k ) ( ( Behavior b ) -- ( View a ) ) -- ( Behavior s ) ( View a ) ) ;`

Projects an array from the Behavior underneath and renders a keyed reactive list of child Views.

#### `.def each ( Ord k => ( View a ) ( Behavior ( Array b ) ) ( b -- k ) ( ( Behavior b ) -- ( View a ) ) -- ( View a ) ) ;`

Renders a keyed reactive list of child Views, merging all row streams into the parent View.

#### `.def matchChild ( ( View a ) ( Behavior b ) ( b -- ( View a ) ) -- ( View a ) ) ;`

Dynamically renders a reactive branch View driven by a Behavior, merging all branch message Streams.

#### `.def bindMatch ( ( Behavior s ) ( View a ) ( s -- b ) ( b -- ( View a ) ) -- ( Behavior s ) ( View a ) ) ;`

Projects a value from the Behavior underneath and dynamically renders the matching branch View.

#### `.def liveMaybeChild ( ( View a ) ( Behavior ( Maybe b ) ) ( b -- ( View a ) ) -- ( View a ) ) ;`

Dynamically renders an optional View driven by a Maybe Behavior, mounting Blank when Nothing.

#### `.def bindMaybe ( ( Behavior s ) ( View a ) ( s -- ( Maybe b ) ) ( b -- ( View a ) ) -- ( Behavior s ) ( View a ) ) ;`

Projects an optional value from the Behavior underneath and dynamically renders its View when Just.

#### `.def scrollWhen ( ( View a ) ( Behavior Bool ) -- ( View a ) ) ;`

Scrolls this element into view whenever the Behavior becomes true.

#### `.def captureNode ( ( View a ) ( Ref ( Maybe Node ) ) -- ( View a ) ) ;`

Stores this element's mounted DOM Node in the Ref and clears it on unmount.

#### `.def performOn ( ( View a ) ( Stream b ) ( b -- ( Effect Unit ) ) -- ( View a ) ) ;`

Subscribes to a Stream on browser mount, running the Effect for each occurrence, and unsubscribes on unmount.
Never runs during SSR.

#### `.def performEffects ( ( View a ) ( Stream ( Effect Unit ) ) -- ( View a ) ) ;`

Subscribes to a Stream of Effects on browser mount, executing each Effect, and unsubscribes on unmount.
Never runs during SSR.

#### `.def loopReact ( s ( s a -- s ) ( ( Behavior s ) ( Stream a ) -- ( Stream a ) ( Stream ( Effect Unit ) ) ) ( ( Behavior s ) -- ( View a ) ) -- ( Component ( Behavior s ) ) ) ;`

Ties a pure FRP feedback loop with derived async feedback events and client-only side effects.
wire receives (state Behavior, all events Stream) and returns (feedback Stream, effects Stream).
Feedback streams (e.g. switchMap + taskToStream) and effects start lazily on mount and cancel on unmount.

#### `.def loopEffect ( s ( s a -- s ) ( ( Behavior s ) ( Stream a ) -- ( Stream ( Effect Unit ) ) ) ( ( Behavior s ) -- ( View a ) ) -- ( Component ( Behavior s ) ) ) ;`

Ties a pure FRP feedback loop with derived client-only side effects.
effects receives (state Behavior, message Stream) and returns a Stream of Effects run after each DOM patch.

#### `.def loopView ( s ( s a -- s ) ( ( Behavior s ) -- ( View a ) ) -- ( Component ( Behavior s ) ) ) ;`

Ties a pure FRP feedback loop: state Behavior flows down into view,
message Stream flows up into accum with the reducer ( state msg -- state ).
On browser mount, subscribes to state changes so async streams (like fromTask)
start lazily, repaint the DOM on every change, and clean up on unmount.

### Re-exports

- [Attr](#plylangdomattr): `classAttr`
- [Core/Component](#plylangdomcorecomponent): `attr`, `maybeAttr`, `boolAttr`, `showWhen`, `render`, `hydrate`, `when`, `withMaybe`

---

## @plylang/dom/Core/Component

Core DOM typeclasses, component constructors, event wiring, and SSR/hydration entrypoints.

### Classes

#### `.class Connectable a ;`

Connects a source stream into an open stream of the same type.

- `.connect ( Connectable a => a a -- )` — Connects the source stream into the open target stream.

#### `.class BindOutput c o a b ;`

Connects one field of a child component's output into an open stream underneath.

- `.bindOutput ( BindOutput c o a b => a ( c o ) ( o -- b ) -- a ( c o ) )` — Projects an output field from a component and connects it into the stream underneath.

#### `.class Container p c ;`

Nests a child inside a parent, keeping the parent on the stack.

- `.child ( Container p c => p c -- p )` — Appends a child inside the parent container.

#### `.class HasAttr a ;`

Types that accept static HTML attributes.

- `.attr ( HasAttr a => a Str Str -- a )` — Adds a static HTML attribute with the given name and value.

#### `.class Conditional a ;`

Elements or components that mount conditionally based on a boolean Behavior.

- `.showWhen ( Conditional a => a ( Behavior Bool ) -- a )` — Mounts the element or component only while the boolean Behavior is true.

#### `.class Renderable a ;`

DOM trees that can be rendered to HTML strings and hydrated onto live DOM nodes.

- `.render ( Renderable a => a -- Str )` — Renders the tree to an HTML string without touching a host document.
- `.hydrate ( Renderable a => Node a -- ( Effect ( Effect Unit ) ) )` — Hydrates the tree onto a DOM node and returns an unmount effect.

### Instances

- `Connectable ( Stream a )`
- `Connectable a => BindOutput Component o a a`
- `Container ( Html v ) ( Html w )`
- `Container ( Html v ) ( Component o )`
- `Semigroup o => Container ( Component o ) ( Component o )`
- `Container p c => Container p ( Maybe c )`
- `HasAttr ( Html v )`
- `HasAttr ( Component o )`
- `Conditional ( Html v )`
- `Conditional ( Component o )`
- `Renderable ( Html v )`
- `Renderable ( Component o )`
- `Semigroup Panel`
- `Monoid Panel`

### Words

#### `.def wireEvent ( b ( Html a ) Str ( b -- ( Stream Event ) ) -- b ( Html b ) ) ;`

Connects a DOM event on the element into the named stream field of the record underneath.

#### `.def clicked ( ( Html v ) -- ( Stream Unit ) ) ;`

Returns the click event Stream for an Html element.

#### `.def inputValues ( ( Html v ) -- ( Stream Str ) ) ;`

Returns the input event value Stream for an Html element.

#### `.def changed ( ( Html v ) -- ( Stream Str ) ) ;`

Returns the change event value Stream for an Html element.

#### `.def submitted ( ( Html v ) -- ( Stream Unit ) ) ;`

Returns the form submit event Stream for an Html element.

#### `.def keyDowns ( ( Html v ) -- ( Stream Str ) ) ;`

Returns the keydown key-name Stream for an Html element.

#### `.def valueBehavior ( ( Html v ) -- ( Behavior Str ) ) ;`

Returns a Behavior tracking the input value of an Html element.

#### `.def checkedBehavior ( ( Html v ) -- ( Behavior Bool ) ) ;`

Returns a Behavior tracking the checked state of an Html element.

#### `.def childHtml ( ( Html v ) ( Html w ) -- ( Html v ) ) ;`

Appends a child Html element inside a parent Html element.

#### `.def childComponentInHtml ( ( Html v ) ( Component o ) -- ( Html v ) ) ;`

Appends a child Component inside a parent Html element.

#### `.def childComponent ( Semigroup o => ( Component o ) ( Component o ) -- ( Component o ) ) ;`

Appends a child Component inside a parent Component and combines their outputs with concat.

#### `.def maybeChild ( Container p c => p ( Maybe c ) -- p ) ;`

Appends an optional child inside a parent container when Just, leaving the parent unchanged when Nothing.

#### `.def children ( Container p c => p ( Array c ) -- p ) ;`

Appends an array of children inside a parent container in order.

#### `.def childMap ( Container p c => p ( Array a ) ( a -- c ) -- p ) ;`

Maps each item in an array to a child and appends them all inside the parent container.

#### `.def when ( a Bool ( a -- a ) -- a ) ;`

Applies a builder quotation to a value when the condition is true; otherwise leaves it unchanged.

#### `.def withMaybe ( a ( Maybe b ) ( a b -- a ) -- a ) ;`

Applies a builder quotation with the unwrapped value when Just; otherwise leaves the target unchanged.

#### `.def component ( Monoid v, Semigroup v => m ( m v -- o ( Html w ) ) -- ( Component o ) ) ;`

Builds a Component from initial state and a view builder receiving empty event slots.

#### `.def withState ( m ( v m -- m ) ( m -- ( Component v ) ) -- ( Component m ) ) ;`

Builds a Component from a seed model, updating the model output from the inner component's output.

#### `.def mapOutput ( ( Component a ) ( a -- b ) -- ( Component b ) ) ;`

Transforms a Component's output value using the given quotation.

#### `.def attrHtml ( ( Html v ) Str Str -- ( Html v ) ) ;`

Adds a static HTML attribute to an Html element.

#### `.def attrComponent ( ( Component o ) Str Str -- ( Component o ) ) ;`

Adds a static HTML attribute to a Component's root element.

#### `.def maybeAttr ( a. HasAttr a => a Str ( Maybe Str ) -- a ) ;`

Adds a static HTML attribute when Just, or leaves the element unchanged when Nothing.

#### `.def boolAttr ( a. HasAttr a => a Str Bool -- a ) ;`

Adds a boolean HTML attribute when true, or leaves the element unchanged when false.

#### `.def renderHtml ( ( Html v ) -- Str ) ;`

Renders an Html tree to an HTML string.

#### `.def renderComponent ( ( Component o ) -- Str ) ;`

Renders a Component tree to an HTML string.

#### `.def hydrateHtml ( Node ( Html v ) -- ( Effect ( Effect Unit ) ) ) ;`

Hydrates an Html tree onto a DOM node and returns an unmount effect.

#### `.def hydrateComponent ( Node ( Component o ) -- ( Effect ( Effect Unit ) ) ) ;`

Hydrates a Component tree onto a DOM node and returns an unmount effect.

---

## @plylang/dom/Core/Dynamic

Dynamic DOM regions: keyed lists, reactive switches, and conditional mounting.

### Types

#### `.alias OutputMux a = ( Ref ( Array ( a -- ( Effect Unit ) ) ) ) ;`

Multiplexer ref shared by a dynamic region and its output subscribers.

### Classes

#### `.class MergeOutputs a ;`

Combines outputs from dynamically created child components into a single output value.

- `.mergeOutputs ( MergeOutputs a => ( OutputMux a ) -- a )` — Combines outputs registered on the OutputMux into a single merged output value.

### Instances

- `MergeOutputs Unit`
- `MergeOutputs ( Stream a )`

### Words

#### `.def keyedList ( Ord k => ( Behavior ( Array a ) ) ( a -- k ) ( ( Behavior a ) -- ( Component r ) ) -- ( Component ( Behavior ( Array r ) ) ) ) ;`

Renders a keyed reactive list of row components and exposes their outputs as an array Behavior.

#### `.def mergeStream ( ( OutputMux a ) ( a -- ( Stream b ) ) -- ( Stream b ) ) ;`

Projects a stream from each dynamic child into a single merged stream.

#### `.def keyedListMerged ( MergeOutputs o, Ord k => ( Behavior ( Array a ) ) ( a -- k ) ( ( Behavior a ) -- ( Component o ) ) -- ( Component o ) ) ;`

Keyed list that merges every row's output into one combined output.

#### `.def switchComponent ( ( Behavior ( Component o ) ) -- ( Component ( Behavior o ) ) ) ;`

Dynamically switches between components driven by a Behavior, exposing the active output Behavior.

#### `.def whenHtml ( ( Html v ) ( Behavior Bool ) -- ( Html v ) ) ;`

Conditionally mounts an Html element while the boolean Behavior is true.

#### `.def whenBuilt ( ( Component o ) ( Behavior Bool ) -- ( Component o ) ) ;`

Conditionally mounts a Component while the boolean Behavior is true.

#### `.def matchComponent ( MergeOutputs o => ( Behavior s ) ( s -- ( Component o ) ) -- ( Component o ) ) ;`

Builds a component for the current behavior value while maintaining one stable merged output.

