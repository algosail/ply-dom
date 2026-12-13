# @plylang/dom

Reactive DOM components: SSR rendering, hydration, event streams, and HTML builders.

- [Attr](#plylangdomattr)
- [Browser](#plylangdombrowser)
- [Html](#plylangdomhtml)
- [View](#plylangdomview)
- [Core/Component](#plylangdomcorecomponent)
- [Core/Dynamic](#plylangdomcoredynamic)

### Types

#### `.Event () *`

A DOM event.

#### `.Html ( v. Html .out v .tree VNode ) ;`

An HTML or SVG element paired with its carried output value and VNode tree.

#### `.Component ( o. Component .out o .tree VNode ) ;`

A mounted-capable reactive component publishing an output value alongside its VNode tree.

#### `.EventSource ( EventSource ( Ref ElementEvents ) ) ;`

Wrapper around an element's mutable ElementEvents reference.

#### `.Point ( Point .x Num .y Num ) ;`

2D coordinate pair (x, y) in document pixels.

### Words

#### `.text ( ( Html v ) Str -- ( Html v ) ) ::`

Appends a static text node child to an Html element.

#### `.liveText ( ( Html v ) ( Behavior Str ) -- ( Html v ) ) ::`

Appends a reactive text node driven by a string Behavior to an Html element.

#### `.liveAttr ( ( Html v ) Str ( Behavior Str ) -- ( Html v ) ) ::`

Binds a named HTML attribute on an Html element to a string Behavior.

#### `.liveValue ( ( Html v ) ( Behavior Str ) -- ( Html v ) ) ::`

Binds an Html element's value property and attribute to a string Behavior.

#### `.liveChecked ( ( Html v ) ( Behavior Bool ) -- ( Html v ) ) ::`

Binds an Html element's checked property and attribute to a boolean Behavior.

#### `.liveBoolAttr ( ( Html v ) Str ( Behavior Bool ) -- ( Html v ) ) ::`

Binds a named boolean HTML attribute on an Html element to a boolean Behavior.

#### `.liveClass ( ( Html v ) Str ( Behavior Bool ) -- ( Html v ) ) ::`

Toggles a named CSS class on an Html element according to a boolean Behavior.

#### `.liveStyle ( ( Html v ) Str ( Behavior Str ) -- ( Html v ) ) ::`

Binds a named inline CSS style property on an Html element to a string Behavior.

#### `.setValueOn ( ( Html v ) ( Stream Str ) -- ( Html v ) ) ::`

Imperatively writes an Html element's value whenever the string Stream fires.

#### `.focusOn ( ( Html v ) ( Stream Event ) -- ( Html v ) ) ::`

Focuses an Html element whenever the Event Stream fires.

#### `.onMount ( ( Html v ) ( Node -- ( Effect Unit ) ) -- ( Html v ) ) ::`

Runs the quotation when this element is mounted; its returned effect runs on unmount.

#### `.onUnmount ( ( Html v ) ( Effect Unit ) -- ( Html v ) ) ::`

Runs the cleanup effect before unmounting the element. A second unmount is a no-op.

#### `.events ( ( Html v ) -- EventSource ) ::`

Returns the EventSource for an Html element's root node.

#### `.output ( ( Component o ) -- o ) ::`

Extracts the published output value of a Component.

#### `.findByAttr ( ( Html v ) Str Str -- ( Maybe ( Html Unit ) ) ) ::`

Finds the first element with the given static attribute, searching parents before children.

#### `.collectClasses ( ( Html v ) -- ( Array Str ) ) ::`

Collects all static and toggleable CSS class names present in an Html tree.

#### `.event ( EventSource Str -- ( Stream Event ) ) ::`

Returns the memoized raw DOM Event Stream for the given event name.

#### `.pageCoords ( Event -- Point ) ::`

Reads the document-relative (pageX, pageY) coordinates of a DOM Event as a Point.

#### `.eventKey ( Event -- Str ) **`

The key of a keyboard event.

#### `.targetValue ( Event -- Str ) **`

The value string of the event target, or empty string if absent.

#### `.targetChecked ( Event -- Bool ) **`

True when the event target is checked.

#### `.windowMouseMoves ( -- ( Stream Event ) ) ::`

Global Stream of window mousemove DOM events.

### Re-exports

- [Core/Dynamic](#plylangdomcoredynamic): `OutputMux`, `MergeOutputs`, `mergeOutputs`, `mergeStream`, `keyedList`, `keyedListMerged`, `switchComponent`, `matchComponent`
- [Core/Component](#plylangdomcorecomponent): `HasAttr`, `attr`, `Renderable`, `render`, `hydrate`, `Conditional`, `showWhen`, `Container`, `child`, `children`, `BindOutput`, `bindOutput`, `Connectable`, `connect`, `component`, `mapOutput`, `wireEvent`, `withState`, `clicked`, `inputValues`, `changed`, `submitted`, `keyDowns`, `valueBehavior`, `checkedBehavior`
- [Html](#plylangdomhtml): `div`, `span`, `ul`, `li`, `ol`, `dl`, `dt`, `dd`, `main_`, `header`, `footer`, `section`, `article`, `aside`, `nav`, `details`, `summary`, `a`, `button`, `input`, `output_`, `textarea`, `select`, `option`, `optgroup`, `label`, `form`, `progress`, `meter`, `fieldset`, `legend`, `datalist`, `figure`, `figcaption`, `img`, `picture`, `source`, `video`, `audio`, `iframe`, `embed`, `time`, `mark`, `p`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `code`, `pre`, `blockquote`, `var_`, `kbd`, `samp`, `cite`, `dfn`, `abbr`, `small`, `strong`, `em`, `br`, `hr`, `table`, `caption`, `colgroup`, `col`, `tbody`, `thead`, `tfoot`, `tr`, `td`, `th`, `style`, `script`, `noscript`, `template`, `slot`, `svg`, `g`, `path`, `circle`, `rect`, `line`, `polyline`, `polygon`, `ellipse`, `defs`, `clipPath`, `mask`, `pattern`, `linearGradient`, `radialGradient`, `stop`, `use_`

---

## @plylang/dom/Attr

Typed HTML, ARIA, and data attribute combinators.
Polymorphic over HasAttr: works identically on Html, View, and Component.

### Words

#### `.idAttr ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML id attribute.

#### `.classAttr ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML class attribute.

#### `.name ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML name attribute.

#### `.valueAttr ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML value attribute.

#### `.placeholder ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML placeholder attribute.

#### `.forAttr ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML for attribute.

#### `.titleAttr ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML title attribute.

#### `.langAttr ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML lang attribute.

#### `.dirAttr ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML dir attribute.

#### `.tabIndex ( a. HasAttr a => a Num -- a ) ::`

Sets the HTML tabindex attribute.

#### `.href ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML href attribute.

#### `.src ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML src attribute.

#### `.alt ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML alt attribute.

#### `.rel ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML rel attribute.

#### `.target ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML target attribute.

#### `.targetBlank ( a. HasAttr a => a -- a ) ::`

Sets target="_blank" and rel="noopener noreferrer".

#### `.action ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML action attribute.

#### `.method ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML method attribute.

#### `.methodPost ( a. HasAttr a => a -- a ) ::`

Sets method="post".

#### `.methodGet ( a. HasAttr a => a -- a ) ::`

Sets method="get".

#### `.typeAttr ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML type attribute.

#### `.typeText ( a. HasAttr a => a -- a ) ::`

Sets type="text".

#### `.typeSearch ( a. HasAttr a => a -- a ) ::`

Sets type="search".

#### `.typePassword ( a. HasAttr a => a -- a ) ::`

Sets type="password".

#### `.typeEmail ( a. HasAttr a => a -- a ) ::`

Sets type="email".

#### `.typeNumber ( a. HasAttr a => a -- a ) ::`

Sets type="number".

#### `.typeHidden ( a. HasAttr a => a -- a ) ::`

Sets type="hidden".

#### `.typeCheckbox ( a. HasAttr a => a -- a ) ::`

Sets type="checkbox".

#### `.typeRadio ( a. HasAttr a => a -- a ) ::`

Sets type="radio".

#### `.typeButton ( a. HasAttr a => a -- a ) ::`

Sets type="button".

#### `.typeSubmit ( a. HasAttr a => a -- a ) ::`

Sets type="submit".

#### `.typeReset ( a. HasAttr a => a -- a ) ::`

Sets type="reset".

#### `.maxLength ( a. HasAttr a => a Num -- a ) ::`

Sets the HTML maxlength attribute.

#### `.minLength ( a. HasAttr a => a Num -- a ) ::`

Sets the HTML minlength attribute.

#### `.rowsAttr ( a. HasAttr a => a Num -- a ) ::`

Sets the HTML rows attribute.

#### `.colsAttr ( a. HasAttr a => a Num -- a ) ::`

Sets the HTML cols attribute.

#### `.minAttr ( a. HasAttr a => a Num -- a ) ::`

Sets the HTML min attribute.

#### `.maxAttr ( a. HasAttr a => a Num -- a ) ::`

Sets the HTML max attribute.

#### `.stepAttr ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML step attribute.

#### `.inputMode ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML inputmode attribute.

#### `.patternAttr ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML pattern attribute.

#### `.autocomplete ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML autocomplete attribute.

#### `.autocompleteOff ( a. HasAttr a => a -- a ) ::`

Sets autocomplete="off".

#### `.autocapitalize ( a. HasAttr a => a Str -- a ) ::`

Sets the HTML autocapitalize attribute.

#### `.autocapitalizeOff ( a. HasAttr a => a -- a ) ::`

Sets autocapitalize="off".

#### `.spellcheck ( a. HasAttr a => a Bool -- a ) ::`

Sets the HTML spellcheck attribute to "true" or "false".

#### `.spellcheckFalse ( a. HasAttr a => a -- a ) ::`

Sets spellcheck="false".

#### `.autofocus ( a. HasAttr a => a -- a ) ::`

Sets the HTML autofocus boolean attribute.

#### `.disabledAttr ( a. HasAttr a => a -- a ) ::`

Sets the HTML disabled boolean attribute.

#### `.hiddenAttr ( a. HasAttr a => a -- a ) ::`

Sets the HTML hidden boolean attribute.

#### `.checkedAttr ( a. HasAttr a => a -- a ) ::`

Sets the HTML checked boolean attribute.

#### `.requiredAttr ( a. HasAttr a => a -- a ) ::`

Sets the HTML required boolean attribute.

#### `.readonlyAttr ( a. HasAttr a => a -- a ) ::`

Sets the HTML readonly boolean attribute.

#### `.selectedAttr ( a. HasAttr a => a -- a ) ::`

Sets the HTML selected boolean attribute.

#### `.role ( a. HasAttr a => a Str -- a ) ::`

Sets the ARIA role attribute.

#### `.roleCombobox ( a. HasAttr a => a -- a ) ::`

Sets role="combobox".

#### `.roleListbox ( a. HasAttr a => a -- a ) ::`

Sets role="listbox".

#### `.roleOption ( a. HasAttr a => a -- a ) ::`

Sets role="option".

#### `.roleDialog ( a. HasAttr a => a -- a ) ::`

Sets role="dialog".

#### `.roleAlert ( a. HasAttr a => a -- a ) ::`

Sets role="alert".

#### `.roleStatus ( a. HasAttr a => a -- a ) ::`

Sets role="status".

#### `.ariaLabel ( a. HasAttr a => a Str -- a ) ::`

Sets the aria-label attribute.

#### `.ariaLabelledBy ( a. HasAttr a => a Str -- a ) ::`

Sets the aria-labelledby attribute.

#### `.ariaDescribedBy ( a. HasAttr a => a Str -- a ) ::`

Sets the aria-describedby attribute.

#### `.ariaControls ( a. HasAttr a => a Str -- a ) ::`

Sets the aria-controls attribute.

#### `.ariaExpanded ( a. HasAttr a => a Bool -- a ) ::`

Sets the aria-expanded attribute to "true" or "false".

#### `.ariaSelected ( a. HasAttr a => a Bool -- a ) ::`

Sets the aria-selected attribute to "true" or "false".

#### `.ariaActiveDescendant ( a. HasAttr a => a Str -- a ) ::`

Sets the aria-activedescendant attribute.

#### `.ariaAutocomplete ( a. HasAttr a => a Str -- a ) ::`

Sets the aria-autocomplete attribute.

#### `.ariaCurrent ( a. HasAttr a => a Str -- a ) ::`

Sets the aria-current attribute.

#### `.ariaCurrentPage ( a. HasAttr a => a -- a ) ::`

Sets aria-current="page".

```ply
a "/home" href ariaCurrentPage "Home" text render  ' => "<a href=\"/home\" aria-current=\"page\">Home</a>"
```

#### `.ariaHidden ( a. HasAttr a => a Bool -- a ) ::`

Sets the aria-hidden attribute to "true" or "false".

#### `.ariaHiddenTrue ( a. HasAttr a => a -- a ) ::`

Sets aria-hidden="true".

#### `.ariaLive ( a. HasAttr a => a Str -- a ) ::`

Sets the aria-live attribute.

#### `.dataAttr ( a. HasAttr a => a Str Str -- a ) ::`

Sets a data-* attribute with the given suffix and value.

```ply
input typeText "title" name 80 maxLength autocompleteOff spellcheckFalse "field" "main" dataAttr render  ' => "<input type=\"text\" name=\"title\" maxlength=\"80\" autocomplete=\"off\" spellcheck=\"false\" data-field=\"main\">"
```

#### `.dataFlag ( a. HasAttr a => a Str -- a ) ::`

Sets a boolean data-* attribute with an empty string value.

```ply
button typeSubmit "save" dataFlag render  ' => "<button type=\"submit\" data-save=\"\"></button>"
```

---

## @plylang/dom/Browser

Browser DOM and event helpers for client-side islands and event handlers.

### Types

#### `.Node () *`

A DOM node.

#### `.Event () *`

A DOM event.

### Words

#### `.targetValue ( Event -- Str ) **`

The value string of the event target, or empty string if absent.

#### `.targetChecked ( Event -- Bool ) **`

True when the event target is checked.

#### `.eventKey ( Event -- Str ) **`

The key of a keyboard event.

#### `.preventDefault ( Event -- ) **`

Prevents the browser default action for an event.

#### `.isComposing ( Event -- Bool ) **`

True while an IME composition is active on the event.

#### `.cursorOf ( Node -- Num ) **`

Current text selection cursor position on an input node.

#### `.setInputValue ( Node Str Num -- ) **`

Updates an input node's value and caret position.

#### `.scrollIntoView ( Node -- ) **`

Scrolls a DOM element into view if needed (block: nearest).

#### `.formField ( Node Str -- Str ) **`

Reads the value of a named field in the nearest enclosing form, or empty string.

#### `.addEventListener ( Node Str ( Event -- ) -- ( -- Unit ) ) **`

Attaches an event listener to a node; the returned quotation removes it.

#### `.onAnimationFrame ( ( Num -- ) -- ( -- Unit ) ) **`

Calls the quotation with elapsed milliseconds each animation frame. Returns a stop quotation.

#### `.isBrowser ( -- Bool ) **`

True when running in a browser document environment (false during SSR).

---

## @plylang/dom/Html

HTML and SVG element constructors returning Html Unit.
text, attr, and child keep the parent element underneath the value they add.

### Words

#### `.div ( -- ( Html Unit ) ) ::`

Creates an HTML `<div>` element.

#### `.span ( -- ( Html Unit ) ) ::`

Creates an HTML `<span>` element.

#### `.ul ( -- ( Html Unit ) ) ::`

Creates an HTML `<ul>` element.

#### `.li ( -- ( Html Unit ) ) ::`

Creates an HTML `<li>` element.

#### `.ol ( -- ( Html Unit ) ) ::`

Creates an HTML `<ol>` element.

#### `.dl ( -- ( Html Unit ) ) ::`

Creates an HTML `<dl>` element.

#### `.dt ( -- ( Html Unit ) ) ::`

Creates an HTML `<dt>` element.

#### `.dd ( -- ( Html Unit ) ) ::`

Creates an HTML `<dd>` element.

#### `.main_ ( -- ( Html Unit ) ) ::`

Creates an HTML `<main>` element.

#### `.header ( -- ( Html Unit ) ) ::`

Creates an HTML `<header>` element.

#### `.footer ( -- ( Html Unit ) ) ::`

Creates an HTML `<footer>` element.

#### `.section ( -- ( Html Unit ) ) ::`

Creates an HTML `<section>` element.

#### `.article ( -- ( Html Unit ) ) ::`

Creates an HTML `<article>` element.

#### `.aside ( -- ( Html Unit ) ) ::`

Creates an HTML `<aside>` element.

#### `.nav ( -- ( Html Unit ) ) ::`

Creates an HTML `<nav>` element.

#### `.details ( -- ( Html Unit ) ) ::`

Creates an HTML `<details>` element.

#### `.summary ( -- ( Html Unit ) ) ::`

Creates an HTML `<summary>` element.

#### `.a ( -- ( Html Unit ) ) ::`

Creates an HTML `<a>` element.

#### `.button ( -- ( Html Unit ) ) ::`

Creates an HTML `<button>` element.

#### `.input ( -- ( Html Unit ) ) ::`

Creates an HTML `<input>` element.

#### `.output_ ( -- ( Html Unit ) ) ::`

Creates an HTML `<output>` element.

#### `.textarea ( -- ( Html Unit ) ) ::`

Creates an HTML `<textarea>` element.

#### `.select ( -- ( Html Unit ) ) ::`

Creates an HTML `<select>` element.

#### `.option ( -- ( Html Unit ) ) ::`

Creates an HTML `<option>` element.

#### `.optgroup ( -- ( Html Unit ) ) ::`

Creates an HTML `<optgroup>` element.

#### `.label ( -- ( Html Unit ) ) ::`

Creates an HTML `<label>` element.

#### `.form ( -- ( Html Unit ) ) ::`

Creates an HTML `<form>` element.

#### `.progress ( -- ( Html Unit ) ) ::`

Creates an HTML `<progress>` element.

#### `.meter ( -- ( Html Unit ) ) ::`

Creates an HTML `<meter>` element.

#### `.fieldset ( -- ( Html Unit ) ) ::`

Creates an HTML `<fieldset>` element.

#### `.legend ( -- ( Html Unit ) ) ::`

Creates an HTML `<legend>` element.

#### `.datalist ( -- ( Html Unit ) ) ::`

Creates an HTML `<datalist>` element.

#### `.figure ( -- ( Html Unit ) ) ::`

Creates an HTML `<figure>` element.

#### `.figcaption ( -- ( Html Unit ) ) ::`

Creates an HTML `<figcaption>` element.

#### `.img ( -- ( Html Unit ) ) ::`

Creates an HTML `<img>` element.

#### `.picture ( -- ( Html Unit ) ) ::`

Creates an HTML `<picture>` element.

#### `.source ( -- ( Html Unit ) ) ::`

Creates an HTML `<source>` element.

#### `.video ( -- ( Html Unit ) ) ::`

Creates an HTML `<video>` element.

#### `.audio ( -- ( Html Unit ) ) ::`

Creates an HTML `<audio>` element.

#### `.iframe ( -- ( Html Unit ) ) ::`

Creates an HTML `<iframe>` element.

#### `.embed ( -- ( Html Unit ) ) ::`

Creates an HTML `<embed>` element.

#### `.time ( -- ( Html Unit ) ) ::`

Creates an HTML `<time>` element.

#### `.mark ( -- ( Html Unit ) ) ::`

Creates an HTML `<mark>` element.

#### `.p ( -- ( Html Unit ) ) ::`

Creates an HTML `<p>` element.

#### `.h1 ( -- ( Html Unit ) ) ::`

Creates an HTML `<h1>` element.

#### `.h2 ( -- ( Html Unit ) ) ::`

Creates an HTML `<h2>` element.

#### `.h3 ( -- ( Html Unit ) ) ::`

Creates an HTML `<h3>` element.

#### `.h4 ( -- ( Html Unit ) ) ::`

Creates an HTML `<h4>` element.

#### `.h5 ( -- ( Html Unit ) ) ::`

Creates an HTML `<h5>` element.

#### `.h6 ( -- ( Html Unit ) ) ::`

Creates an HTML `<h6>` element.

#### `.code ( -- ( Html Unit ) ) ::`

Creates an HTML `<code>` element.

#### `.pre ( -- ( Html Unit ) ) ::`

Creates an HTML `<pre>` element.

#### `.blockquote ( -- ( Html Unit ) ) ::`

Creates an HTML `<blockquote>` element.

#### `.var_ ( -- ( Html Unit ) ) ::`

Creates an HTML `<var>` element.

#### `.kbd ( -- ( Html Unit ) ) ::`

Creates an HTML `<kbd>` element.

#### `.samp ( -- ( Html Unit ) ) ::`

Creates an HTML `<samp>` element.

#### `.cite ( -- ( Html Unit ) ) ::`

Creates an HTML `<cite>` element.

#### `.dfn ( -- ( Html Unit ) ) ::`

Creates an HTML `<dfn>` element.

#### `.abbr ( -- ( Html Unit ) ) ::`

Creates an HTML `<abbr>` element.

#### `.small ( -- ( Html Unit ) ) ::`

Creates an HTML `<small>` element.

#### `.strong ( -- ( Html Unit ) ) ::`

Creates an HTML `<strong>` element.

#### `.em ( -- ( Html Unit ) ) ::`

Creates an HTML `<em>` element.

#### `.br ( -- ( Html Unit ) ) ::`

Creates an HTML `<br>` element.

#### `.hr ( -- ( Html Unit ) ) ::`

Creates an HTML `<hr>` element.

#### `.table ( -- ( Html Unit ) ) ::`

Creates an HTML `<table>` element.

#### `.caption ( -- ( Html Unit ) ) ::`

Creates an HTML `<caption>` element.

#### `.colgroup ( -- ( Html Unit ) ) ::`

Creates an HTML `<colgroup>` element.

#### `.col ( -- ( Html Unit ) ) ::`

Creates an HTML `<col>` element.

#### `.tbody ( -- ( Html Unit ) ) ::`

Creates an HTML `<tbody>` element.

#### `.thead ( -- ( Html Unit ) ) ::`

Creates an HTML `<thead>` element.

#### `.tfoot ( -- ( Html Unit ) ) ::`

Creates an HTML `<tfoot>` element.

#### `.tr ( -- ( Html Unit ) ) ::`

Creates an HTML `<tr>` element.

#### `.td ( -- ( Html Unit ) ) ::`

Creates an HTML `<td>` element.

#### `.th ( -- ( Html Unit ) ) ::`

Creates an HTML `<th>` element.

#### `.style ( -- ( Html Unit ) ) ::`

Creates an HTML `<style>` element.

#### `.script ( -- ( Html Unit ) ) ::`

Creates an HTML `<script>` element.

#### `.noscript ( -- ( Html Unit ) ) ::`

Creates an HTML `<noscript>` element.

#### `.template ( -- ( Html Unit ) ) ::`

Creates an HTML `<template>` element.

#### `.slot ( -- ( Html Unit ) ) ::`

Creates an HTML `<slot>` element.

#### `.svg ( -- ( Html Unit ) ) ::`

Creates an SVG `<svg>` element.

#### `.g ( -- ( Html Unit ) ) ::`

Creates an SVG `<g>` element.

#### `.path ( -- ( Html Unit ) ) ::`

Creates an SVG `<path>` element.

#### `.circle ( -- ( Html Unit ) ) ::`

Creates an SVG `<circle>` element.

#### `.rect ( -- ( Html Unit ) ) ::`

Creates an SVG `<rect>` element.

#### `.line ( -- ( Html Unit ) ) ::`

Creates an SVG `<line>` element.

#### `.polyline ( -- ( Html Unit ) ) ::`

Creates an SVG `<polyline>` element.

#### `.polygon ( -- ( Html Unit ) ) ::`

Creates an SVG `<polygon>` element.

#### `.ellipse ( -- ( Html Unit ) ) ::`

Creates an SVG `<ellipse>` element.

#### `.defs ( -- ( Html Unit ) ) ::`

Creates an SVG `<defs>` element.

#### `.clipPath ( -- ( Html Unit ) ) ::`

Creates an SVG `<clipPath>` element.

#### `.mask ( -- ( Html Unit ) ) ::`

Creates an SVG `<mask>` element.

#### `.pattern ( -- ( Html Unit ) ) ::`

Creates an SVG `<pattern>` element.

#### `.linearGradient ( -- ( Html Unit ) ) ::`

Creates an SVG `<linearGradient>` element.

#### `.radialGradient ( -- ( Html Unit ) ) ::`

Creates an SVG `<radialGradient>` element.

#### `.stop ( -- ( Html Unit ) ) ::`

Creates an SVG `<stop>` element.

#### `.use_ ( -- ( Html Unit ) ) ::`

Creates an SVG `<use>` element.

#### `.text ( ( Html v ) Str -- ( Html v ) ) ::`

Appends a static text node child to an Html element.

#### `.liveText ( ( Html v ) ( Behavior Str ) -- ( Html v ) ) ::`

Appends a reactive text node driven by a string Behavior to an Html element.

#### `.liveAttr ( ( Html v ) Str ( Behavior Str ) -- ( Html v ) ) ::`

Binds a named HTML attribute on an Html element to a string Behavior.

### Re-exports

- [Core/Component](#plylangdomcorecomponent): `attr`, `child`, `children`, `bindOutput`

---

## @plylang/dom/View

Pure-FRP reactive views.
A View a is a DOM subtree paired with a Stream of messages flowing upward.
Element builders compose point-free on the stack.

### Types

#### `.View ( a. View ( Html ( Stream a ) ) ) ==`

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

#### `.viewStream ( ( View a ) -- ( Stream a ) ) ::`

Extracts the message stream flowing up from a View.

#### `.viewTree ( ( View a ) -- VNode ) ::`

Extracts the underlying VNode of a View.

#### `.toComponent ( ( View a ) -- ( Component ( Stream a ) ) ) ::`

Converts a View into a Component publishing its message Stream.

#### `.discardOutput ( ( Component a ) -- ( Component Unit ) ) ::`

Discards a Component's outward value, producing Component Unit.

#### `.children ( ( View a ) ( Array ( View a ) ) -- ( View a ) ) ::`

Nests an array of child Views inside a parent View, merging all message Streams.

```ply
div < span "a" text span "b" text > children [ drop 1 ] onClick render  ' => "<div><span>a</span><span>b</span></div>"
```

#### `.el ( Str -- ( View a ) ) ::`

Creates an HTML element with an empty message stream.

#### `.div ( -- ( View a ) ) ::`

Creates a reactive `<div>` View element.

#### `.span ( -- ( View a ) ) ::`

Creates a reactive `<span>` View element.

#### `.ul ( -- ( View a ) ) ::`

Creates a reactive `<ul>` View element.

#### `.li ( -- ( View a ) ) ::`

Creates a reactive `<li>` View element.

#### `.p ( -- ( View a ) ) ::`

Creates a reactive `<p>` View element.

#### `.input ( -- ( View a ) ) ::`

Creates a reactive `<input>` View element.

#### `.button ( -- ( View a ) ) ::`

Creates a reactive `<button>` View element.

#### `.section ( -- ( View a ) ) ::`

Creates a reactive `<section>` View element.

#### `.header ( -- ( View a ) ) ::`

Creates a reactive `<header>` View element.

#### `.footer ( -- ( View a ) ) ::`

Creates a reactive `<footer>` View element.

#### `.main_ ( -- ( View a ) ) ::`

Creates a reactive `<main>` View element.

#### `.nav ( -- ( View a ) ) ::`

Creates a reactive `<nav>` View element.

#### `.a ( -- ( View a ) ) ::`

Creates a reactive `<a>` View element.

#### `.label ( -- ( View a ) ) ::`

Creates a reactive `<label>` View element.

#### `.form ( -- ( View a ) ) ::`

Creates a reactive `<form>` View element.

#### `.article ( -- ( View a ) ) ::`

Creates a reactive `<article>` View element.

#### `.h1 ( -- ( View a ) ) ::`

Creates a reactive `<h1>` View element.

#### `.h2 ( -- ( View a ) ) ::`

Creates a reactive `<h2>` View element.

#### `.h3 ( -- ( View a ) ) ::`

Creates a reactive `<h3>` View element.

#### `.h4 ( -- ( View a ) ) ::`

Creates a reactive `<h4>` View element.

#### `.strong ( -- ( View a ) ) ::`

Creates a reactive `<strong>` View element.

#### `.em ( -- ( View a ) ) ::`

Creates a reactive `<em>` View element.

#### `.code ( -- ( View a ) ) ::`

Creates a reactive `<code>` View element.

#### `.pre ( -- ( View a ) ) ::`

Creates a reactive `<pre>` View element.

#### `.textarea ( -- ( View a ) ) ::`

Creates a reactive `<textarea>` View element.

#### `.text ( ( View a ) Str -- ( View a ) ) ::`

Appends a static text child to the View.

#### `.liveText ( ( View a ) ( Behavior Str ) -- ( View a ) ) ::`

Appends a reactive text child driven by a string Behavior.

#### `.liveAttr ( ( View a ) ( Behavior Str ) Str -- ( View a ) ) ::`

Binds a named HTML attribute on the View to a string Behavior.

#### `.liveBoolAttr ( ( View a ) ( Behavior Bool ) Str -- ( View a ) ) ::`

Binds a named boolean HTML attribute on the View to a boolean Behavior.

#### `.liveValue ( ( View a ) ( Behavior Str ) -- ( View a ) ) ::`

Binds the View element's value property and attribute to a string Behavior.

#### `.setValueOn ( ( View a ) ( Stream Str ) -- ( View a ) ) ::`

Imperatively sets the View element's value whenever the string Stream fires.

#### `.liveClass ( ( View a ) ( Behavior Bool ) Str -- ( View a ) ) ::`

Toggles a named CSS class on the View according to a boolean Behavior.

#### `.liveStyle ( ( View a ) ( Behavior Str ) Str -- ( View a ) ) ::`

Binds a named inline CSS style property on the View to a string Behavior.

#### `.focusOn ( ( View a ) ( Stream Event ) -- ( View a ) ) ::`

Focuses the View element whenever the Event Stream fires.

#### `.onMount ( ( View a ) ( Node -- ( Effect Unit ) ) -- ( View a ) ) ::`

Runs a callback with the mounted DOM node; its returned effect runs on unmount.

#### `.onUnmount ( ( View a ) ( Effect Unit ) -- ( View a ) ) ::`

Runs a cleanup effect when the View unmounts.

#### `.emit ( ( View a ) ( Stream a ) -- ( View a ) ) ::`

Merges an external message Stream into the View's output stream.

#### `.onEvent ( ( View a ) Str ( Event -- a ) -- ( View a ) ) ::`

Listens for a DOM event on this element and emits mapped messages into its Stream.

#### `.onEventMaybe ( ( View a ) Str ( Event -- ( Maybe a ) ) -- ( View a ) ) ::`

Listens for a DOM event and emits only Just messages into the View's Stream.

#### `.onSample ( ( View a ) ( Behavior b ) Str ( Event b -- a ) -- ( View a ) ) ::`

Samples a Behavior when a DOM event fires, emitting the combined message into the View's Stream.

#### `.onSampleMaybe ( ( View a ) ( Behavior b ) Str ( Event b -- ( Maybe a ) ) -- ( View a ) ) ::`

Samples a Behavior when a DOM event fires, emitting only Just messages into the View's Stream.

#### `.onClick ( ( View a ) ( Event -- a ) -- ( View a ) ) ::`

Listens for click events on the View and emits mapped messages.

#### `.onInput ( ( View a ) ( Event -- a ) -- ( View a ) ) ::`

Listens for input events on the View and emits mapped messages.

#### `.onChange ( ( View a ) ( Event -- a ) -- ( View a ) ) ::`

Listens for change events on the View and emits mapped messages.

#### `.onSubmit ( ( View a ) ( Event -- a ) -- ( View a ) ) ::`

Listens for submit events on the View and emits mapped messages.

#### `.onFocus ( ( View a ) ( Event -- a ) -- ( View a ) ) ::`

Listens for focus events on the View and emits mapped messages.

#### `.onBlur ( ( View a ) ( Event -- a ) -- ( View a ) ) ::`

Listens for blur events on the View and emits mapped messages.

#### `.onKeyDown ( ( View a ) ( Event -- a ) -- ( View a ) ) ::`

Listens for keydown events on the View and emits mapped messages.

#### `.onKeyDownMaybe ( ( View a ) ( Event -- ( Maybe a ) ) -- ( View a ) ) ::`

Listens for keydown events on the View and emits only Just messages.

#### `.onMouseDown ( ( View a ) ( Event -- a ) -- ( View a ) ) ::`

Listens for mousedown events on the View and emits mapped messages.

#### `.onClickSample ( ( Behavior b ) ( View a ) ( Event b -- a ) -- ( Behavior b ) ( View a ) ) ::`

Samples the Behavior sitting directly under the View on click/mousedown/keydown.

#### `.onMouseDownSample ( ( Behavior b ) ( View a ) ( Event b -- a ) -- ( Behavior b ) ( View a ) ) ::`

Samples the Behavior sitting directly under the View on mousedown and emits mapped messages.

#### `.onKeyDownSampleMaybe ( ( Behavior b ) ( View a ) ( Event b -- ( Maybe a ) ) -- ( Behavior b ) ( View a ) ) ::`

Samples the Behavior sitting directly under the View on keydown and emits only Just messages.

#### `.bindText ( ( Behavior s ) ( View a ) ( s -- Str ) -- ( Behavior s ) ( View a ) ) ::`

Projects text from the Behavior underneath the View and binds it as live text.

#### `.bindAttr ( ( Behavior s ) ( View a ) ( s -- Str ) Str -- ( Behavior s ) ( View a ) ) ::`

Projects a string from the Behavior underneath the View and binds it to a named attribute.

#### `.bindBoolAttr ( ( Behavior s ) ( View a ) ( s -- Bool ) Str -- ( Behavior s ) ( View a ) ) ::`

Projects a boolean from the Behavior underneath the View and binds it to a named boolean attribute.

#### `.bindClass ( ( Behavior s ) ( View a ) ( s -- Bool ) Str -- ( Behavior s ) ( View a ) ) ::`

Projects a boolean from the Behavior underneath the View and toggles a named CSS class.

#### `.bindStyle ( ( Behavior s ) ( View a ) ( s -- Str ) Str -- ( Behavior s ) ( View a ) ) ::`

Projects a string from the Behavior underneath the View and binds it to an inline CSS property.

#### `.bindValue ( ( Behavior s ) ( View a ) ( s -- Str ) -- ( Behavior s ) ( View a ) ) ::`

Projects a string from the Behavior underneath the View and binds it to the element's value.

#### `.bindScroll ( ( Behavior s ) ( View a ) ( s -- Bool ) -- ( Behavior s ) ( View a ) ) ::`

Projects a boolean from the Behavior underneath the View and scrolls into view when true.

#### `.bindChild ( ( Behavior s ) ( View a ) ( ( Behavior s ) -- ( View a ) ) -- ( Behavior s ) ( View a ) ) ::`

Builds a child View from the Behavior underneath and appends it to the parent View.

#### `.bindEach ( Ord k => ( Behavior s ) ( View a ) ( s -- ( Array b ) ) ( b -- k ) ( ( Behavior b ) -- ( View a ) ) -- ( Behavior s ) ( View a ) ) ::`

Projects an array from the Behavior underneath and renders a keyed reactive list of child Views.

#### `.each ( Ord k => ( View a ) ( Behavior ( Array b ) ) ( b -- k ) ( ( Behavior b ) -- ( View a ) ) -- ( View a ) ) ::`

Renders a keyed reactive list of child Views, merging all row streams into the parent View.

#### `.scrollWhen ( ( View a ) ( Behavior Bool ) -- ( View a ) ) ::`

Scrolls this element into view whenever the Behavior becomes true.

#### `.captureNode ( ( View a ) ( Ref ( Maybe Node ) ) -- ( View a ) ) ::`

Stores this element's mounted DOM Node in the Ref and clears it on unmount.

#### `.loopView ( s ( s a -- s ) ( ( Behavior s ) -- ( View a ) ) -- ( Component ( Behavior s ) ) ) ::`

Ties a pure FRP feedback loop: state Behavior flows down into view,
message Stream flows up into accum with the reducer ( state msg -- state ).
On browser mount, subscribes to state changes so async streams (like fromTask)
start lazily, repaint the DOM on every change, and clean up on unmount.

### Re-exports

- [Attr](#plylangdomattr): `classAttr`
- [Core/Component](#plylangdomcorecomponent): `attr`, `showWhen`, `render`, `hydrate`, `child`

---

## @plylang/dom/Core/Component

Core DOM typeclasses, component constructors, event wiring, and SSR/hydration entrypoints.

### Classes

#### `.Connectable ( a. ) &`

Connects a source stream into an open stream of the same type.

- `.connect ( Connectable a => a a -- )` — Connects the source stream into the open target stream.

#### `.BindOutput ( c o a b. ) &`

Connects one field of a child component's output into an open stream underneath.

- `.bindOutput ( BindOutput c o a b => a ( c o ) ( o -- b ) -- a ( c o ) )` — Projects an output field from a component and connects it into the stream underneath.

#### `.Container ( p c. ) &`

Nests a child inside a parent, keeping the parent on the stack.

- `.child ( Container p c => p c -- p )` — Appends a child inside the parent container.

#### `.HasAttr ( a. ) &`

Types that accept static HTML attributes.

- `.attr ( HasAttr a => a Str Str -- a )` — Adds a static HTML attribute with the given name and value.

#### `.Conditional ( a. ) &`

Elements or components that mount conditionally based on a boolean Behavior.

- `.showWhen ( Conditional a => a ( Behavior Bool ) -- a )` — Mounts the element or component only while the boolean Behavior is true.

#### `.Renderable ( a. ) &`

DOM trees that can be rendered to HTML strings and hydrated onto live DOM nodes.

- `.render ( Renderable a => a -- Str )` — Renders the tree to an HTML string without touching a host document.
- `.hydrate ( Renderable a => Node a -- ( Effect ( Effect Unit ) ) )` — Hydrates the tree onto a DOM node and returns an unmount effect.

### Instances

- `Connectable ( Stream a )`
- `Connectable a => BindOutput Component o a a`
- `Container ( Html v ) ( Html w )`
- `Container ( Html v ) ( Component o )`
- `Semigroup o => Container ( Component o ) ( Component o )`
- `HasAttr ( Html v )`
- `HasAttr ( Component o )`
- `Conditional ( Html v )`
- `Conditional ( Component o )`
- `Renderable ( Html v )`
- `Renderable ( Component o )`
- `Semigroup Panel`
- `Monoid Panel`

### Words

#### `.wireEvent ( b ( Html a ) Str ( b -- ( Stream Event ) ) -- b ( Html b ) ) ::`

Connects a DOM event on the element into the named stream field of the record underneath.

#### `.clicked ( ( Html v ) -- ( Stream Unit ) ) ::`

Returns the click event Stream for an Html element.

#### `.inputValues ( ( Html v ) -- ( Stream Str ) ) ::`

Returns the input event value Stream for an Html element.

#### `.changed ( ( Html v ) -- ( Stream Str ) ) ::`

Returns the change event value Stream for an Html element.

#### `.submitted ( ( Html v ) -- ( Stream Unit ) ) ::`

Returns the form submit event Stream for an Html element.

#### `.keyDowns ( ( Html v ) -- ( Stream Str ) ) ::`

Returns the keydown key-name Stream for an Html element.

#### `.valueBehavior ( ( Html v ) -- ( Behavior Str ) ) ::`

Returns a Behavior tracking the input value of an Html element.

#### `.checkedBehavior ( ( Html v ) -- ( Behavior Bool ) ) ::`

Returns a Behavior tracking the checked state of an Html element.

#### `.childHtml ( ( Html v ) ( Html w ) -- ( Html v ) ) ::`

Appends a child Html element inside a parent Html element.

#### `.childComponentInHtml ( ( Html v ) ( Component o ) -- ( Html v ) ) ::`

Appends a child Component inside a parent Html element.

#### `.childComponent ( Semigroup o => ( Component o ) ( Component o ) -- ( Component o ) ) ::`

Appends a child Component inside a parent Component and combines their outputs with concat.

#### `.children ( Container p c => p ( Array c ) -- p ) ::`

Appends an array of children inside a parent container in order.

#### `.component ( Monoid v, Semigroup v => m ( m v -- o ( Html w ) ) -- ( Component o ) ) ::`

Builds a Component from initial state and a view builder receiving empty event slots.

#### `.withState ( m ( v m -- m ) ( m -- ( Component v ) ) -- ( Component m ) ) ::`

Builds a Component from a seed model, updating the model output from the inner component's output.

#### `.mapOutput ( ( Component a ) ( a -- b ) -- ( Component b ) ) ::`

Transforms a Component's output value using the given quotation.

#### `.attrHtml ( ( Html v ) Str Str -- ( Html v ) ) ::`

Adds a static HTML attribute to an Html element.

#### `.attrComponent ( ( Component o ) Str Str -- ( Component o ) ) ::`

Adds a static HTML attribute to a Component's root element.

#### `.renderHtml ( ( Html v ) -- Str ) ::`

Renders an Html tree to an HTML string.

#### `.renderComponent ( ( Component o ) -- Str ) ::`

Renders a Component tree to an HTML string.

#### `.hydrateHtml ( Node ( Html v ) -- ( Effect ( Effect Unit ) ) ) ::`

Hydrates an Html tree onto a DOM node and returns an unmount effect.

#### `.hydrateComponent ( Node ( Component o ) -- ( Effect ( Effect Unit ) ) ) ::`

Hydrates a Component tree onto a DOM node and returns an unmount effect.

---

## @plylang/dom/Core/Dynamic

Dynamic DOM regions: keyed lists, reactive switches, and conditional mounting.

### Types

#### `.OutputMux ( a. ( Ref ( Array ( a -- ( Effect Unit ) ) ) ) ) -`

Multiplexer ref shared by a dynamic region and its output subscribers.

### Classes

#### `.MergeOutputs ( a. ) &`

Combines outputs from dynamically created child components into a single output value.

- `.mergeOutputs ( MergeOutputs a => ( OutputMux a ) -- a )` — Combines outputs registered on the OutputMux into a single merged output value.

### Instances

- `MergeOutputs Unit`
- `MergeOutputs ( Stream a )`

### Words

#### `.keyedList ( Ord k => ( Behavior ( Array a ) ) ( a -- k ) ( ( Behavior a ) -- ( Component r ) ) -- ( Component ( Behavior ( Array r ) ) ) ) ::`

Renders a keyed reactive list of row components and exposes their outputs as an array Behavior.

#### `.mergeStream ( ( OutputMux a ) ( a -- ( Stream b ) ) -- ( Stream b ) ) ::`

Projects a stream from each dynamic child into a single merged stream.

#### `.keyedListMerged ( MergeOutputs o, Ord k => ( Behavior ( Array a ) ) ( a -- k ) ( ( Behavior a ) -- ( Component o ) ) -- ( Component o ) ) ::`

Keyed list that merges every row's output into one combined output.

#### `.switchComponent ( ( Behavior ( Component o ) ) -- ( Component ( Behavior o ) ) ) ::`

Dynamically switches between components driven by a Behavior, exposing the active output Behavior.

#### `.whenHtml ( ( Html v ) ( Behavior Bool ) -- ( Html v ) ) ::`

Conditionally mounts an Html element while the boolean Behavior is true.

#### `.whenBuilt ( ( Component o ) ( Behavior Bool ) -- ( Component o ) ) ::`

Conditionally mounts a Component while the boolean Behavior is true.

#### `.matchComponent ( MergeOutputs o => ( Behavior s ) ( s -- ( Component o ) ) -- ( Component o ) ) ::`

Builds a component for the current behavior value while maintaining one stable merged output.

