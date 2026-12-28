# @plylang/dom

Reactive FRP DOM library: one Html o type for SSR rendering, hydration, and event streams.

- [Attr](#plylangdomattr)
- [Browser](#plylangdombrowser)
- [Html](#plylangdomhtml)
- [Core/Combine](#plylangdomcorecombine)
- [Core/Dynamic](#plylangdomcoredynamic)
- [Core/Element](#plylangdomcoreelement)

### Types

#### `.foreign Event ;`

A DOM event.

#### `.data EventSource | EventSource ( Ref ElementEvents ) ;`

Wrapper around an element's mutable ElementEvents reference.

#### `.data Point .x Num .y Num ;`

2D coordinate pair (x, y) in document pixels.

### Words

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

- [Core/Element](#plylangdomcoreelement): `Namespace`, `HtmlNs`, `SvgNs`, `CustomNs`, `Html`, `BehaviorAttr`, `AttrValue`, `FlagValue`, `BehaviorValue`, `ValueProp`, `BehaviorText`, `TextValue`, `BehaviorCssProp`, `StylePropValue`, `frag`, `fragment`, `blank`, `out`, `withOut`, `mapOut`, `stream`, `quiet`, `text`, `attr`, `flagAttr`, `boolTextAttr`, `checkedProp`, `toggleClass`, `valueProp`, `cssProp`, `setValueOn`, `focusOn`, `attach`, `events`, `findByAttr`, `collectClasses`, `render`, `hydrate`
- [Core/Combine](#plylangdomcorecombine): `ChildNode`, `child`, `childOut`, `childMap`, `when`, `withMaybe`, `EmitOut`, `emit`, `childEmit`, `maybeChildEmit`, `childEmitAll`, `modelView`, `onEvent`, `onEventMaybe`, `onSample`, `onSampleMaybe`, `onClick`, `onInput`, `onInputValue`, `onChange`, `onChangeValue`, `onChecked`, `onSubmit`, `onSubmitPrevent`, `onFocus`, `onBlur`, `onMouseDown`, `onKeyDown`, `onKeyDownMaybe`, `onKey`, `onEnter`, `onEscape`, `clicked`, `inputValues`, `changed`, `submitted`, `keyDowns`, `valueBehavior`, `checkedBehavior`, `act`, `performOn`, `performEffects`, `share`, `scrollWhen`, `captureNode`
- [Core/Dynamic](#plylangdomcoredynamic): `OutputMux`, `MergeOutputs`, `mergeOutputs`, `mergeStream`, `showWhen`, `keyedList`, `each`, `switchHtml`, `matchHtml`, `liveMaybe`
- [Html](#plylangdomhtml): `div`, `span`, `ul`, `li`, `ol`, `dl`, `dt`, `dd`, `main_`, `header`, `footer`, `section`, `article`, `aside`, `nav`, `details`, `summary`, `a`, `button`, `input`, `output_`, `textarea`, `select`, `option`, `optgroup`, `label`, `form`, `progress`, `meter`, `fieldset`, `legend`, `datalist`, `figure`, `figcaption`, `img`, `picture`, `source`, `video`, `audio`, `iframe`, `embed`, `time`, `mark`, `p`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `code`, `pre`, `blockquote`, `var_`, `kbd`, `samp`, `cite`, `dfn`, `abbr`, `small`, `strong`, `em`, `br`, `hr`, `table`, `caption`, `colgroup`, `col`, `tbody`, `thead`, `tfoot`, `tr`, `td`, `th`, `style`, `script`, `noscript`, `template`, `slot`, `svg`, `g`, `path`, `circle`, `rect`, `line`, `polyline`, `polygon`, `ellipse`, `defs`, `clipPath`, `mask`, `pattern`, `linearGradient`, `radialGradient`, `stop`, `use_`

---

## @plylang/dom/Attr

Typed HTML, ARIA, and data attribute combinators on Html o.
Every attribute combinator accepts both static values and reactive Behaviors via AttrValue / FlagValue / ValueProp.

### Words

#### `.def idAttr ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML id attribute.

#### `.def classAttr ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML class attribute.

#### `.def name ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML name attribute.

#### `.def valueAttr ( ValueProp v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML value attribute / DOM value property (Str, Maybe Str, Behavior Str, or Behavior (Maybe Str)).

#### `.def placeholder ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML placeholder attribute.

#### `.def forAttr ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML for attribute.

#### `.def titleAttr ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML title attribute.

#### `.def langAttr ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML lang attribute.

#### `.def dirAttr ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML dir attribute.

#### `.def dirLtr ( ( Html o ) -- ( Html o ) ) ;`

Sets dir="ltr".

#### `.def dirRtl ( ( Html o ) -- ( Html o ) ) ;`

Sets dir="rtl".

#### `.def dirAuto ( ( Html o ) -- ( Html o ) ) ;`

Sets dir="auto".

#### `.def tabIndex ( ( Html o ) Num -- ( Html o ) ) ;`

Sets the HTML tabindex attribute.

#### `.def href ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML href attribute.

#### `.def src ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML src attribute.

#### `.def alt ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML alt attribute.

#### `.def preload ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML preload attribute.

#### `.def rel ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML rel attribute.

#### `.def target ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML target attribute.

#### `.def targetBlank ( ( Html o ) -- ( Html o ) ) ;`

Sets target="_blank" and rel="noopener noreferrer".

#### `.def action ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML action attribute.

#### `.def method ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML method attribute.

#### `.def methodPost ( ( Html o ) -- ( Html o ) ) ;`

Sets method="post".

#### `.def methodGet ( ( Html o ) -- ( Html o ) ) ;`

Sets method="get".

#### `.def typeAttr ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML type attribute.

#### `.def typeText ( ( Html o ) -- ( Html o ) ) ;`

Sets type="text".

#### `.def typeSearch ( ( Html o ) -- ( Html o ) ) ;`

Sets type="search".

#### `.def typePassword ( ( Html o ) -- ( Html o ) ) ;`

Sets type="password".

#### `.def typeEmail ( ( Html o ) -- ( Html o ) ) ;`

Sets type="email".

#### `.def typeNumber ( ( Html o ) -- ( Html o ) ) ;`

Sets type="number".

#### `.def typeHidden ( ( Html o ) -- ( Html o ) ) ;`

Sets type="hidden".

#### `.def typeCheckbox ( ( Html o ) -- ( Html o ) ) ;`

Sets type="checkbox".

#### `.def typeRadio ( ( Html o ) -- ( Html o ) ) ;`

Sets type="radio".

#### `.def typeButton ( ( Html o ) -- ( Html o ) ) ;`

Sets type="button".

#### `.def typeSubmit ( ( Html o ) -- ( Html o ) ) ;`

Sets type="submit".

#### `.def typeReset ( ( Html o ) -- ( Html o ) ) ;`

Sets type="reset".

#### `.def maxLength ( ( Html o ) Num -- ( Html o ) ) ;`

Sets the HTML maxlength attribute.

#### `.def minLength ( ( Html o ) Num -- ( Html o ) ) ;`

Sets the HTML minlength attribute.

#### `.def rowsAttr ( ( Html o ) Num -- ( Html o ) ) ;`

Sets the HTML rows attribute.

#### `.def colsAttr ( ( Html o ) Num -- ( Html o ) ) ;`

Sets the HTML cols attribute.

#### `.def minAttr ( ( Html o ) Num -- ( Html o ) ) ;`

Sets the HTML min attribute.

#### `.def maxAttr ( ( Html o ) Num -- ( Html o ) ) ;`

Sets the HTML max attribute.

#### `.def stepAttr ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML step attribute.

#### `.def inputMode ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML inputmode attribute.

#### `.def inputModeText ( ( Html o ) -- ( Html o ) ) ;`

Sets inputmode="text".

#### `.def inputModeNumeric ( ( Html o ) -- ( Html o ) ) ;`

Sets inputmode="numeric".

#### `.def inputModeDecimal ( ( Html o ) -- ( Html o ) ) ;`

Sets inputmode="decimal".

#### `.def inputModeSearch ( ( Html o ) -- ( Html o ) ) ;`

Sets inputmode="search".

#### `.def inputModeEmail ( ( Html o ) -- ( Html o ) ) ;`

Sets inputmode="email".

#### `.def patternAttr ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML pattern attribute.

#### `.def autocomplete ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML autocomplete attribute.

#### `.def autocompleteOff ( ( Html o ) -- ( Html o ) ) ;`

Sets autocomplete="off".

#### `.def autocompleteUsername ( ( Html o ) -- ( Html o ) ) ;`

Sets autocomplete="username".

#### `.def autocompleteCurrentPassword ( ( Html o ) -- ( Html o ) ) ;`

Sets autocomplete="current-password".

#### `.def autocompleteNewPassword ( ( Html o ) -- ( Html o ) ) ;`

Sets autocomplete="new-password".

#### `.def autocapitalize ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML autocapitalize attribute.

#### `.def autocapitalizeOff ( ( Html o ) -- ( Html o ) ) ;`

Sets autocapitalize="off".

#### `.def spellcheck ( FlagValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the HTML spellcheck attribute to "true" or "false" (Bool or Behavior Bool).

#### `.def spellcheckFalse ( ( Html o ) -- ( Html o ) ) ;`

Sets spellcheck="false".

#### `.def autofocus ( ( Html o ) -- ( Html o ) ) ;`

Sets the HTML autofocus boolean attribute.

#### `.def disabled ( FlagValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets or omits the HTML disabled boolean attribute (Bool or Behavior Bool).

#### `.def disabledAttr ( ( Html o ) -- ( Html o ) ) ;`

Sets the HTML disabled boolean attribute.

#### `.def hidden ( FlagValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets or omits the HTML hidden boolean attribute (Bool or Behavior Bool).

#### `.def hiddenAttr ( ( Html o ) -- ( Html o ) ) ;`

Sets the HTML hidden boolean attribute.

#### `.def openAttr ( FlagValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets or omits the HTML open boolean attribute (Bool or Behavior Bool).

#### `.def checked ( FlagValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets or binds the HTML checked property/attribute (Bool or Behavior Bool).

#### `.def checkedAttr ( ( Html o ) -- ( Html o ) ) ;`

Sets the HTML checked boolean attribute.

#### `.def required ( FlagValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets or omits the HTML required boolean attribute (Bool or Behavior Bool).

#### `.def requiredAttr ( ( Html o ) -- ( Html o ) ) ;`

Sets the HTML required boolean attribute.

#### `.def readonly ( FlagValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets or omits the HTML readonly boolean attribute (Bool or Behavior Bool).

#### `.def readonlyAttr ( ( Html o ) -- ( Html o ) ) ;`

Sets the HTML readonly boolean attribute.

#### `.def selected ( FlagValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets or omits the HTML selected boolean attribute (Bool or Behavior Bool).

#### `.def selectedAttr ( ( Html o ) -- ( Html o ) ) ;`

Sets the HTML selected boolean attribute.

#### `.def role ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the ARIA role attribute.

#### `.def roleCombobox ( ( Html o ) -- ( Html o ) ) ;`

Sets role="combobox".

#### `.def roleListbox ( ( Html o ) -- ( Html o ) ) ;`

Sets role="listbox".

#### `.def roleOption ( ( Html o ) -- ( Html o ) ) ;`

Sets role="option".

#### `.def roleDialog ( ( Html o ) -- ( Html o ) ) ;`

Sets role="dialog".

#### `.def roleAlert ( ( Html o ) -- ( Html o ) ) ;`

Sets role="alert".

#### `.def roleStatus ( ( Html o ) -- ( Html o ) ) ;`

Sets role="status".

#### `.def ariaLabel ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the aria-label attribute.

#### `.def ariaLabelledBy ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the aria-labelledby attribute.

#### `.def ariaDescribedBy ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the aria-describedby attribute.

#### `.def ariaControls ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the aria-controls attribute.

#### `.def ariaExpanded ( FlagValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the aria-expanded attribute to "true" or "false" (Bool or Behavior Bool).

#### `.def ariaSelected ( FlagValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the aria-selected attribute to "true" or "false" (Bool or Behavior Bool).

#### `.def ariaActiveDescendant ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the aria-activedescendant attribute.

#### `.def ariaAutocomplete ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the aria-autocomplete attribute.

#### `.def ariaCurrent ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the aria-current attribute.

#### `.def ariaCurrentPage ( ( Html o ) -- ( Html o ) ) ;`

Sets aria-current="page".

#### `.def ariaCurrentTrue ( ( Html o ) -- ( Html o ) ) ;`

Sets aria-current="true".

```ply
a "/home" href ariaCurrentPage "Home" text render  ' => "<a href=\"/home\" aria-current=\"page\">Home</a>"
```

#### `.def ariaHidden ( FlagValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the aria-hidden attribute to "true" or "false" (Bool or Behavior Bool).

#### `.def ariaHiddenTrue ( ( Html o ) -- ( Html o ) ) ;`

Sets aria-hidden="true".

#### `.def ariaLive ( AttrValue v => ( Html o ) v -- ( Html o ) ) ;`

Sets the aria-live attribute.

#### `.def ariaLiveOff ( ( Html o ) -- ( Html o ) ) ;`

Sets aria-live="off".

#### `.def ariaLivePolite ( ( Html o ) -- ( Html o ) ) ;`

Sets aria-live="polite".

#### `.def ariaLiveAssertive ( ( Html o ) -- ( Html o ) ) ;`

Sets aria-live="assertive".

#### `.def dataAttr ( AttrValue v => ( Html o ) Str v -- ( Html o ) ) ;`

Sets a data-* attribute with the given suffix and value (Str, Maybe Str, Bool, or Behavior of any of them).

```ply
input typeText "title" name 80 maxLength autocompleteOff spellcheckFalse "field" "main" dataAttr render  ' => "<input type=\"text\" name=\"title\" maxlength=\"80\" autocomplete=\"off\" spellcheck=\"false\" data-field=\"main\">"
```

#### `.def dataFlag ( ( Html o ) Str -- ( Html o ) ) ;`

Sets a boolean data-* attribute with an empty string value.

```ply
button typeSubmit "save" dataFlag render  ' => "<button type=\"submit\" data-save=\"\"></button>"
button true disabled false hidden render  ' => "<button disabled=\"\"></button>"
input "hi" constant valueAttr true constant hidden true constant ariaExpanded "tag" "a" Just constant dataAttr render  ' => "<input value=\"hi\" hidden=\"\" aria-expanded=\"true\" data-tag=\"a\">"
```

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

HTML and SVG element constructors plus reactive Html combinators.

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

### Re-exports

- [Core/Element](#plylangdomcoreelement): `frag`, `fragment`, `blank`, `out`, `withOut`, `mapOut`, `stream`, `quiet`, `text`, `attr`, `toggleClass`, `cssProp`, `setValueOn`, `focusOn`, `attach`, `events`
- [Core/Combine](#plylangdomcorecombine): `ChildNode`, `child`, `childOut`, `childMap`, `when`, `withMaybe`, `emit`, `childEmit`, `maybeChildEmit`, `childEmitAll`, `modelView`, `onEvent`, `onEventMaybe`, `onSample`, `onSampleMaybe`, `onClick`, `onInput`, `onInputValue`, `onChange`, `onChangeValue`, `onChecked`, `onSubmit`, `onSubmitPrevent`, `onFocus`, `onBlur`, `onMouseDown`, `onKeyDown`, `onKeyDownMaybe`, `onKey`, `onEnter`, `onEscape`, `clicked`, `inputValues`, `changed`, `submitted`, `keyDowns`, `valueBehavior`, `checkedBehavior`, `act`, `performOn`, `performEffects`, `share`, `scrollWhen`, `captureNode`
- [Core/Dynamic](#plylangdomcoredynamic): `showWhen`, `keyedList`, `each`, `switchHtml`, `matchHtml`, `liveMaybe`

---

## @plylang/dom/Core/Combine

Composition, event streams, and lifecycle effects on Html o.

### Classes

#### `.class ChildNode n ;`

Values accepted by `child`: Html w, Maybe (Html w), or Array (Html w).

- `.appendChild ( ChildNode n => ( Html o ) n -- ( Html o ) )`

#### `.class EmitOut o a ;`

Upgrades Html Unit to Html (Stream a), or merges a new Stream a into an existing Html (Stream a).

- `.emit ( EmitOut o a => ( Html o ) ( Stream a ) -- ( Html ( Stream a ) ) )` — Merges an external Stream into this Html element's output stream.

### Instances

- `ChildNode ( Html w )`
- `ChildNode ( Maybe ( Html w ) )`
- `ChildNode ( Array ( Html w ) )`
- `EmitOut Unit a`
- `EmitOut ( Stream a ) a`

### Words

#### `.def addSingleChild ( ( Html o ) ( Html w ) -- ( Html o ) ) ;`

#### `.def child ( ChildNode n => ( Html o ) n -- ( Html o ) ) ;`

Appends one, optional, or many child Html nodes inside a parent Html node, keeping the parent's output.

#### `.def childOut ( ( Html o ) ( Html b ) -- ( Html o ) b ) ;`

Appends a child Html node inside a parent Html node and leaves its output value on top of the stack.

#### `.def childMap ( ( Html o ) ( Array a ) ( a -- ( Html w ) ) -- ( Html o ) ) ;`

Maps each item in an array to a child Html node and appends them all in order.

#### `.def when ( a Bool ( a -- a ) -- a ) ;`

Applies a builder quotation to a value when the condition is true; otherwise leaves it unchanged.

#### `.def withMaybe ( a ( Maybe b ) ( a b -- a ) -- a ) ;`

Applies a builder quotation with the unwrapped value when Just; otherwise leaves the target unchanged.

#### `.def childEmit ( EmitOut o a => ( Html o ) ( Html ( Stream a ) ) -- ( Html ( Stream a ) ) ) ;`

Appends a stream-emitting child Html node and merges its Stream into the parent's output Stream.

#### `.def maybeChildEmit ( EmitOut o a => ( Html o ) ( Maybe ( Html ( Stream a ) ) ) -- ( Html ( Stream a ) ) ) ;`

Appends an optional stream-emitting child when Just, merging its Stream (or emptyStream when Nothing).

#### `.def childEmitAll ( EmitOut o a => ( Html o ) ( Array ( Html ( Stream a ) ) ) -- ( Html ( Stream a ) ) ) ;`

Appends an array of stream-emitting child nodes, merging all their Streams into the parent.

#### `.def modelView ( ( ( Stream a ) -- s o ) ( s -- ( Html ( Stream a ) ) ) -- ( Html o ) ) ;`

Ties a reactive Model + View loop: passes an open Stream a into the model (returning view state s and public output o), renders the view from s, seals the stream with the view's output, and returns Html o.

#### `.def onEvent ( EmitOut o a => ( Html o ) Str ( Event -- a ) -- ( Html ( Stream a ) ) ) ;`

Listens for a DOM event on this element and merges mapped values into its output Stream.

#### `.def onEventMaybe ( EmitOut o a => ( Html o ) Str ( Event -- ( Maybe a ) ) -- ( Html ( Stream a ) ) ) ;`

Listens for a DOM event and merges only Just values into this element's output Stream.

#### `.def onSample ( EmitOut o a => ( Html o ) ( Behavior b ) Str ( Event b -- a ) -- ( Html ( Stream a ) ) ) ;`

Samples a Behavior when a DOM event fires, merging the combined value into this element's Stream.

#### `.def onSampleMaybe ( EmitOut o a => ( Html o ) ( Behavior b ) Str ( Event b -- ( Maybe a ) ) -- ( Html ( Stream a ) ) ) ;`

Samples a Behavior when a DOM event fires, merging only Just values into this element's Stream.

#### `.def onClick ( EmitOut o a => ( Html o ) ( Event -- a ) -- ( Html ( Stream a ) ) ) ;`

Listens for click events and emits mapped values.

#### `.def onInput ( EmitOut o a => ( Html o ) ( Event -- a ) -- ( Html ( Stream a ) ) ) ;`

Listens for input events and emits mapped values.

#### `.def onInputValue ( EmitOut o a => ( Html o ) ( Str -- a ) -- ( Html ( Stream a ) ) ) ;`

Listens for input events and emits values mapped from targetValue.

#### `.def onChange ( EmitOut o a => ( Html o ) ( Event -- a ) -- ( Html ( Stream a ) ) ) ;`

Listens for change events and emits mapped values.

#### `.def onChangeValue ( EmitOut o a => ( Html o ) ( Str -- a ) -- ( Html ( Stream a ) ) ) ;`

Listens for change events and emits values mapped from targetValue.

#### `.def onChecked ( EmitOut o a => ( Html o ) ( Bool -- a ) -- ( Html ( Stream a ) ) ) ;`

Listens for change events and emits values mapped from targetChecked.

#### `.def onSubmit ( EmitOut o a => ( Html o ) ( Event -- a ) -- ( Html ( Stream a ) ) ) ;`

Listens for submit events and emits mapped values.

#### `.def onSubmitPrevent ( EmitOut o a => ( Html o ) ( Event -- a ) -- ( Html ( Stream a ) ) ) ;`

Listens for submit events, prevents default browser navigation, and emits mapped values.

#### `.def onFocus ( EmitOut o a => ( Html o ) ( Event -- a ) -- ( Html ( Stream a ) ) ) ;`

Listens for focus events and emits mapped values.

#### `.def onBlur ( EmitOut o a => ( Html o ) ( Event -- a ) -- ( Html ( Stream a ) ) ) ;`

Listens for blur events and emits mapped values.

#### `.def onMouseDown ( EmitOut o a => ( Html o ) ( Event -- a ) -- ( Html ( Stream a ) ) ) ;`

Listens for mousedown events and emits mapped values.

#### `.def onKeyDown ( EmitOut o a => ( Html o ) ( Event -- a ) -- ( Html ( Stream a ) ) ) ;`

Listens for keydown events and emits mapped values.

#### `.def onKeyDownMaybe ( EmitOut o a => ( Html o ) ( Event -- ( Maybe a ) ) -- ( Html ( Stream a ) ) ) ;`

Listens for keydown events and emits only Just values.

#### `.def onKey ( EmitOut o a => ( Html o ) ( Str -- ( Maybe a ) ) -- ( Html ( Stream a ) ) ) ;`

Listens for keydown events outside IME composition and emits Just values from eventKey.

#### `.def onEnter ( EmitOut o a => ( Html o ) ( Event -- a ) -- ( Html ( Stream a ) ) ) ;`

Listens for Enter keydown outside IME composition, prevents default, and emits mapped values.

#### `.def onEscape ( EmitOut o a => ( Html o ) ( Event -- a ) -- ( Html ( Stream a ) ) ) ;`

Listens for Escape keydown outside IME composition, prevents default, and emits mapped values.

#### `.def clicked ( ( Html o ) -- ( Stream Unit ) ) ;`

Returns the click event Stream for an Html element.

#### `.def inputValues ( ( Html o ) -- ( Stream Str ) ) ;`

Returns the input event value Stream for an Html element.

#### `.def changed ( ( Html o ) -- ( Stream Str ) ) ;`

Returns the change event value Stream for an Html element.

#### `.def submitted ( ( Html o ) -- ( Stream Unit ) ) ;`

Returns the form submit event Stream for an Html element.

#### `.def keyDowns ( ( Html o ) -- ( Stream Str ) ) ;`

Returns the keydown key-name Stream for an Html element.

#### `.def valueBehavior ( ( Html o ) -- ( Behavior Str ) ) ;`

Returns a Behavior tracking the input value of an Html element.

#### `.def checkedBehavior ( ( Html o ) -- ( Behavior Bool ) ) ;`

Returns a Behavior tracking the checked state of an Html element.

#### `.def act ( ( Html o ) ( Stream b ) ( Node b -- ( Effect Unit ) ) -- ( Html o ) ) ;`

Runs an Effect against this element's DOM Node on every Stream occurrence, unsubscribing automatically when removed.
Never runs during SSR.

#### `.def performOn ( ( Html o ) ( Stream b ) ( b -- ( Effect Unit ) ) -- ( Html o ) ) ;`

Subscribes to a Stream while mounted, running the Effect for each occurrence, and unsubscribes when removed.
Never runs during SSR.

#### `.def performEffects ( ( Html o ) ( Stream ( Effect Unit ) ) -- ( Html o ) ) ;`

Subscribes to a Stream of Effects while mounted, executing each Effect, and unsubscribes when removed.
Never runs during SSR.

#### `.def share ( ( Html o ) ( Stream a ) -- ( Html o ) ( Stream a ) ) ;`

Shares a cold Stream (such as switchMap or taskToStream) over a single mount-scoped subscription, returning a hot Stream.
Never subscribes during SSR, and unsubscribes automatically on unmount.

#### `.def scrollWhen ( ( Html o ) ( Behavior Bool ) -- ( Html o ) ) ;`

Scrolls this element into view whenever the Behavior becomes true.

#### `.def captureNode ( ( Html o ) ( Ref ( Maybe Node ) ) -- ( Html o ) ) ;`

Stores this element's mounted DOM Node in the Ref and clears it on unmount.

---

## @plylang/dom/Core/Dynamic

Dynamic DOM regions on Html o: keyed lists, reactive switches, conditional mounting, and branches.

### Types

#### `.alias OutputMux a = ( Ref ( Array ( a -- ( Effect Unit ) ) ) ) ;`

Multiplexer ref shared by a dynamic region and its output subscribers.

### Classes

#### `.class MergeOutputs a ;`

Combines outputs from dynamically created child Html nodes into a single output value.

- `.mergeOutputs ( MergeOutputs a => ( OutputMux a ) -- a )` — Combines outputs registered on the OutputMux into a single merged output value.
- `.emptyOutput ( MergeOutputs a => -- a )` — Empty output value used when a dynamic region mounts Blank.

### Instances

- `MergeOutputs Unit`
- `MergeOutputs ( Stream a )`

### Words

#### `.def keyedList ( Ord k => ( Behavior ( Array a ) ) ( a -- k ) ( ( Behavior a ) -- ( Html r ) ) -- ( Html ( Behavior ( Array r ) ) ) ) ;`

Renders a keyed reactive list of row nodes and exposes their outputs as an array Behavior.

#### `.def mergeStream ( ( OutputMux a ) ( a -- ( Stream b ) ) -- ( Stream b ) ) ;`

Projects a stream from each dynamic child into a single merged stream.

#### `.def each ( MergeOutputs o, Ord k => ( Behavior ( Array a ) ) ( a -- k ) ( ( Behavior a ) -- ( Html o ) ) -- ( Html o ) ) ;`

Keyed reactive list that merges every row's output into one combined output.

#### `.def switchHtml ( ( Behavior ( Html o ) ) -- ( Html ( Behavior o ) ) ) ;`

Dynamically switches between Html nodes driven by a Behavior, exposing the active output Behavior.

#### `.def showWhen ( ( Html o ) ( Behavior Bool ) -- ( Html o ) ) ;`

Conditionally mounts an Html node while the boolean Behavior is true, reusing the same subtree across toggles.

#### `.def matchHtml ( MergeOutputs o => ( Behavior s ) ( s -- ( Html o ) ) -- ( Html o ) ) ;`

Builds an Html branch for the current behavior value while maintaining one stable merged output.

#### `.def liveMaybe ( MergeOutputs o => ( Behavior ( Maybe a ) ) ( a -- ( Html o ) ) -- ( Html o ) ) ;`

Dynamically renders an optional Html node driven by a Maybe Behavior, mounting Blank when Nothing.

---

## @plylang/dom/Core/Element

Core Html o element representation: an element VNode tree paired with an output value o.

### Types

#### `.data Html o .out o .tree VNode ;`

An HTML or SVG tree paired with its output value (Unit for static markup, Stream a or Behavior s for reactive UI).

#### `.data Namespace | HtmlNs | SvgNs | CustomNs Str ;`

XML namespace of a DOM element.

### Classes

#### `.class BehaviorAttr a ;`

Inner Behavior payload types accepted by `attr` (Str, Maybe Str, Bool).

- `.behaviorAttrBinding ( BehaviorAttr a => Str ( Behavior a ) -- AttrBinding )`

#### `.class AttrValue v ;`

Values accepted by `attr` and typed HTML attributes: Str, Maybe Str, Bool, or a Behavior of any of them.

- `.attrBinding ( AttrValue v => Str v -- ( Maybe AttrBinding ) )`

#### `.class FlagValue v ;`

Boolean values (Bool or Behavior Bool) accepted by flag, toggleClass, checked, and ARIA true/false attributes.

- `.flagBinding ( FlagValue v => Str v -- ( Maybe AttrBinding ) )`
- `.boolTextBinding ( FlagValue v => Str v -- AttrBinding )`
- `.checkedBinding ( FlagValue v => v -- ( Maybe AttrBinding ) )`
- `.classToggleBinding ( FlagValue v => Str v -- ( Maybe AttrBinding ) )`

#### `.class BehaviorValue a ;`

Inner Behavior payload types accepted by `valueProp` / `valueAttr` (Str, Maybe Str).

- `.behaviorValueBinding ( BehaviorValue a => ( Behavior a ) -- AttrBinding )`

#### `.class ValueProp v ;`

Values accepted by `valueProp` / `valueAttr`: Str, Maybe Str, Behavior Str, or Behavior (Maybe Str).

- `.valueBinding ( ValueProp v => v -- ( Maybe AttrBinding ) )`

#### `.class BehaviorText a ;`

Inner Behavior payload types accepted by `text` (Str, Maybe Str).

- `.behaviorTextNode ( BehaviorText a => ( Behavior a ) -- VNode )`

#### `.class TextValue v ;`

Values accepted by `text`: Str, Maybe Str, Behavior Str, or Behavior (Maybe Str).

- `.textNode ( TextValue v => v -- ( Maybe VNode ) )`

#### `.class BehaviorCssProp a ;`

Inner Behavior payload types accepted by `cssProp` (Str, Maybe Str).

- `.behaviorCssPropBinding ( BehaviorCssProp a => Str ( Behavior a ) -- AttrBinding )`

#### `.class StylePropValue v ;`

Inline CSS property values accepted by `cssProp`: Str, Maybe Str, Behavior Str, or Behavior (Maybe Str).

- `.cssPropBinding ( StylePropValue v => Str v -- ( Maybe AttrBinding ) )`

### Instances

- `Functor Html`
- `BehaviorAttr Str`
- `BehaviorAttr ( Maybe Str )`
- `BehaviorAttr Bool`
- `AttrValue Str`
- `AttrValue ( Maybe Str )`
- `AttrValue Bool`
- `BehaviorAttr a => AttrValue ( Behavior a )`
- `FlagValue Bool`
- `FlagValue ( Behavior Bool )`
- `BehaviorValue Str`
- `BehaviorValue ( Maybe Str )`
- `ValueProp Str`
- `ValueProp ( Maybe Str )`
- `BehaviorValue a => ValueProp ( Behavior a )`
- `BehaviorText Str`
- `BehaviorText ( Maybe Str )`
- `TextValue Str`
- `TextValue ( Maybe Str )`
- `BehaviorText a => TextValue ( Behavior a )`
- `BehaviorCssProp Str`
- `BehaviorCssProp ( Maybe Str )`
- `StylePropValue Str`
- `StylePropValue ( Maybe Str )`
- `BehaviorCssProp a => StylePropValue ( Behavior a )`

### Words

#### `.def tag ( o Namespace Str -- ( Html o ) ) ;`

Creates an element in the given Namespace (HtmlNs, SvgNs, or CustomNs).

#### `.def frag ( -- ( Html Unit ) ) ;`

Creates an empty Html Fragment that accepts children without rendering a wrapper DOM element.

#### `.def fragment ( ( Array ( Html Unit ) ) -- ( Html Unit ) ) ;`

Groups multiple Html nodes into a single Fragment without adding a wrapper DOM element.

#### `.def blank ( -- ( Html Unit ) ) ;`

Creates an empty invisible placeholder node (renders nothing).

#### `.def out ( ( Html o ) -- o ) ;`

Extracts the output value carried by an Html node.

#### `.def withOut ( ( Html a ) b -- ( Html b ) ) ;`

Replaces the output value of an Html node while keeping its VNode tree.

#### `.def mapOut ( ( Html a ) ( a -- b ) -- ( Html b ) ) ;`

Transforms the output value of an Html node using the given quotation.

#### `.def stream ( ( Html Unit ) -- ( Html ( Stream a ) ) ) ;`

Upgrades a static Html Unit node into a stream-collecting Html (Stream a) starting with an empty stream.

#### `.def quiet ( ( Html a ) -- ( Html Unit ) ) ;`

Discards the output value of an Html node, returning Html Unit.

#### `.def rebuildHtml ( VNode ( Html o ) -- ( Html o ) ) ;`

Replaces the VNode tree of an Html node while preserving its output value.

#### `.def addChild ( ( Html o ) VNode -- ( Html o ) ) ;`

Appends a child VNode to an Html element.

#### `.def addBinding ( ( Html o ) AttrBinding -- ( Html o ) ) ;`

Attaches an AttrBinding to an Html element.

#### `.def attr ( AttrValue v => ( Html o ) Str v -- ( Html o ) ) ;`

Sets an HTML attribute on an Html element (Str, Maybe Str, Bool, or a Behavior of any of them).

#### `.def flagAttr ( FlagValue v => ( Html o ) Str v -- ( Html o ) ) ;`

Sets or removes a boolean HTML attribute on an Html element (Bool or Behavior Bool).

#### `.def boolTextAttr ( FlagValue v => ( Html o ) Str v -- ( Html o ) ) ;`

Sets a "true"/"false" HTML/ARIA attribute on an Html element (Bool or Behavior Bool).

#### `.def checkedProp ( FlagValue v => ( Html o ) v -- ( Html o ) ) ;`

Binds an element's checked property and attribute (Bool or Behavior Bool).

#### `.def toggleClass ( FlagValue v => ( Html o ) Str v -- ( Html o ) ) ;`

Toggles a named CSS class on an Html element (Bool or Behavior Bool).

#### `.def valueProp ( ValueProp v => ( Html o ) v -- ( Html o ) ) ;`

Binds an element's value property and attribute (Str, Maybe Str, Behavior Str, or Behavior (Maybe Str)).

#### `.def text ( TextValue v => ( Html o ) v -- ( Html o ) ) ;`

Appends a text node child to an Html element (Str, Maybe Str, Behavior Str, or Behavior (Maybe Str)).

#### `.def cssProp ( StylePropValue v => ( Html o ) Str v -- ( Html o ) ) ;`

Sets an inline CSS style property on an Html element (Str, Maybe Str, Behavior Str, or Behavior (Maybe Str)).

#### `.def setValueOn ( ( Html o ) ( Stream Str ) -- ( Html o ) ) ;`

Imperatively writes an Html element's value whenever the string Stream fires.

#### `.def focusOn ( ( Html o ) ( Stream Event ) -- ( Html o ) ) ;`

Focuses an Html element whenever the Event Stream fires.

#### `.def attach ( ( Html o ) ( Node -- ( Effect Unit ) ) -- ( Html o ) ) ;`

Attaches a DOM resource or third-party integration to this element's live Node.
Runs once when the element is mounted; the returned Effect runs when the element is removed. Never runs during SSR.

#### `.def events ( ( Html o ) -- EventSource ) ;`

Returns the EventSource for an Html element's root node.

#### `.def findByAttr ( ( Html o ) Str Str -- ( Maybe ( Html Unit ) ) ) ;`

Finds the first element with the given static attribute, searching parents before children.

#### `.def collectClasses ( ( Html o ) -- ( Array Str ) ) ;`

Collects all static and toggleable CSS class names present in an Html tree.

#### `.def render ( ( Html o ) -- Str ) ;`

Renders an Html tree to an HTML string without touching a host document.

#### `.def adoptVNode ( Node VNode -- ( Effect Unit ) ) ;`

Hydrates a VNode onto an existing DOM node, starting animation frames if needed and returning an unmount effect.

#### `.def hydrate ( Node ( Html o ) -- ( Effect ( Effect Unit ) ) ) ;`

Hydrates an Html tree onto a DOM node and returns an unmount effect.

