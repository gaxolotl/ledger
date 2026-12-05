// Gallery markup: the nodes, attributes and ids the engine expects.
export default function Agents() {
  return (
    <>
      <section className="section" id="agents">
        <div className="section-head">
          <div>
            <h2>For agents</h2>
          </div>
          <span className="section-anchor">15</span>
        </div>

        <div className="tiles tiles-2">
          <div className="tile">
            <div className="spread">
              <div className="tile-title">
                <i className="ico" data-i="bot"></i>SKILL.md
              </div>
              <div className="row">
                <button
                  className="btn btn--sm"
                  data-variant="outline"
                  data-copy-skill
                >
                  <i className="ico" data-i="copy"></i>Copy
                </button>
                <button
                  className="btn btn--sm"
                  data-variant="ghost"
                  data-download-skill
                >
                  <i className="ico" data-i="download"></i>Save
                </button>
              </div>
            </div>
            <div className="skill-doc scroll">
              <div className="skill-doc-body" id="skill-preview"></div>
            </div>
          </div>

          <div className="tile">
            <div className="tile-title">
              <i className="ico" data-i="triangle-alert"></i>Regression registry
            </div>
            <div className="rule-list">
              <div className="rule">
                <span className="rule-n">01</span>
                <div>
                  <div className="rule-title">
                    Row menu clipped by the table
                  </div>
                  <div className="rule-desc">
                    <code>absolute</code> inside <code>overflow:auto</code> —
                    Portal to <code>#layer-root</code>, fixed coords from{" "}
                    <code>getBoundingClientRect()</code>
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">02</span>
                <div>
                  <div className="rule-title">Select stretches the dialog</div>
                  <div className="rule-desc">
                    Listbox rendered inside the modal flex column — Listbox is a
                    sibling of the dialog in <code>#layer-root</code>
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">03</span>
                <div>
                  <div className="rule-title">Sort arrow ambiguous</div>
                  <div className="rule-desc">
                    Two arrows animated independently — One glyph, active
                    direction at 100%, inactive 18%; third click clears
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">04</span>
                <div>
                  <div className="rule-title">
                    Empty search state escapes the panel
                  </div>
                  <div className="rule-desc">
                    Empty node was a sibling of the panel — Empty state is a
                    panel child, hidden with the list
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">05</span>
                <div>
                  <div className="rule-title">Range slider fill wrong</div>
                  <div className="rule-desc">
                    Fill anchored at 0% — Fill runs thumb-to-thumb; thumbs clamp
                    by one step
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">06</span>
                <div>
                  <div className="rule-title">Icons drifted off centre</div>
                  <div className="rule-desc">
                    One contract — the svg box is the centre:{" "}
                    <code>translate: 0</code> on every <code>.icon</code>, never
                    a per-component nudge
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">07</span>
                <div>
                  <div className="rule-title">Preview tiles touch</div>
                  <div className="rule-desc">
                    Margins on children — Tiles are grid items; gutter is{" "}
                    <code>gap: 16px</code>
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">08</span>
                <div>
                  <div className="rule-title">Whole layout pushed aside</div>
                  <div className="rule-desc">
                    Sidebar placed in the grid — Sidebar is a flex sibling;
                    fixed only under 1080px
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">09</span>
                <div>
                  <div className="rule-title">Slider did nothing</div>
                  <div className="rule-desc">
                    No pointer capture — <code>setPointerCapture</code>,
                    pointermove on the thumb, snap to step
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">10</span>
                <div>
                  <div className="rule-title">Calendar half-built</div>
                  <div className="rule-desc">
                    Month view only — Month/year picker, outside days, today
                    dot, arrows/Home/End, range band
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">11</span>
                <div>
                  <div className="rule-title">Table lost its sort state</div>
                  <div className="rule-desc">
                    Class-based state cleared on re-render — State lives in{" "}
                    <code>tableState</code>; headers derive from it
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">12</span>
                <div>
                  <div className="rule-title">
                    Focus lost after closing a layer
                  </div>
                  <div className="rule-desc">
                    No opener stored — The layer keeps <code>opener</code> and
                    restores focus on close
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">13</span>
                <div>
                  <div className="rule-title">Two popups on one trigger</div>
                  <div className="rule-desc">
                    Open path did not check the stack —{" "}
                    <code>openAnchored</code> closes an existing layer with the
                    same opener (tooltips excluded)
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">14</span>
                <div>
                  <div className="rule-title">Popups outlived the dialog</div>
                  <div className="rule-desc">
                    <code>closeLayer</code> removed one node — A modal closes
                    the layers stacked above it
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">15</span>
                <div>
                  <div className="rule-title">
                    Every field showed a double outline
                  </div>
                  <div className="rule-desc">
                    Global{" "}
                    <code>
                      :focus-visible {"{"} box-shadow: ring {"}"}
                    </code>{" "}
                    plus a 1px border — One rule per control class; see the
                    focus contract above
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">16</span>
                <div>
                  <div className="rule-title">
                    Panel pinned to the viewport edge while scrolling
                  </div>
                  <div className="rule-desc">
                    <code>place()</code> clamped <code>top</code> to the
                    viewport — No vertical clamp for anchored layers;{" "}
                    <code>followAnchors()</code> dismisses instead
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">17</span>
                <div>
                  <div className="rule-title">
                    Toasts piled up on repeat actions
                  </div>
                  <div className="rule-desc">
                    Every call appended a node —{" "}
                    <code>
                      toast({"{"} id {"}"})
                    </code>{" "}
                    updates in place, height and opacity morphed
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">18</span>
                <div>
                  <div className="rule-title">
                    Icons jumped when a dialog opened
                  </div>
                  <div className="rule-desc">
                    <code>overflow: hidden</code> removed the classic scrollbar
                    —{" "}
                    <code>
                      html {"{"} scrollbar-gutter: stable {"}"}
                    </code>
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">19</span>
                <div>
                  <div className="rule-title">
                    Avatars rendered as wide ovals
                  </div>
                  <div className="rule-desc">
                    <code>.menu-item &gt; span</code> set{" "}
                    <code>flex: 1 1 auto</code> on every span, avatar included —
                    Avatar spans are excluded and pinned <code>flex: none</code>
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">20</span>
                <div>
                  <div className="rule-title">
                    Switches only responded to clicks
                  </div>
                  <div className="rule-desc">
                    No pointer path — Pointer capture drag inside a 7px
                    threshold, <code>--knob-x</code> while dragging, spring snap
                    after
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">21</span>
                <div>
                  <div className="rule-title">
                    Tooltip stayed after the click, and stacked
                  </div>
                  <div className="rule-desc">
                    <code>focusin</code> opened one on every mouse press and
                    nothing closed it; <code>pointerover</code> overwrote the
                    live reference — One <code>closeTooltip()</code>: 500ms
                    open, dismissed on press, scroll, Escape/Tab, focus loss or
                    any other surface
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">22</span>
                <div>
                  <div className="rule-title">
                    <code>Cmd K</code> poked through the search pill
                  </div>
                  <div className="rule-desc">
                    The trigger was a shrinkable flex item and the keycap could
                    not shrink — <code>flex: none</code> on the trigger,{" "}
                    <code>min-width: 0</code> + <code>white-space: nowrap</code>{" "}
                    on <code>.kbd</code>, trigger folds to its icon under 1060px
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">23</span>
                <div>
                  <div className="rule-title">
                    Affixes read smaller than the typed text
                  </div>
                  <div className="rule-desc">
                    <code>.input-affix</code> was an 11.5px caption next to a
                    13px input — Affix inherits the input size — 13px, same
                    line-height
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">24</span>
                <div>
                  <div className="rule-title">
                    Seat count could not be typed
                  </div>
                  <div className="rule-desc">
                    The stepper input shipped <code>readonly</code> — A real
                    input: digits only, clamped to <code>min</code>/
                    <code>max</code>, arrow keys step it, both ends disable at
                    the limit
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">25</span>
                <div>
                  <div className="rule-title">
                    Slider value could not be typed
                  </div>
                  <div className="rule-desc">
                    The value was a <code>&lt;span&gt;</code> readout — A real
                    input per thumb, clamped and snapped, repainting the track
                    on commit
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">26</span>
                <div>
                  <div className="rule-title">
                    Native scrollbars inside a custom system
                  </div>
                  <div className="rule-desc">
                    Only <code>.scroll</code> was styled — the page, code blocks
                    and table kept the OS bar — <code>*</code>{" "}
                    <code>scrollbar-width/color</code> plus global{" "}
                    <code>::-webkit-scrollbar</code> rules: one thumb,
                    transparent track, 3px transparent border
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">27</span>
                <div>
                  <div className="rule-title">
                    Header select-all lost its dash
                  </div>
                  <div className="rule-desc">
                    The rule targeted <code>.icon-dash</code>, a node that never
                    existed — Filled box plus a 7×1.6px <code>::before</code>{" "}
                    bar centred with <code>left/top: 50%</code>
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">28</span>
                <div>
                  <div className="rule-title">
                    Sorting replayed a per-row fade
                  </div>
                  <div className="rule-desc">
                    <code>animation: row-in</code> on every <code>tr</code>,
                    replayed with a 14ms stagger on each sort — Animation
                    removed; FLIP — measure, reorder, animate the transform
                    260ms. Respects <code>prefers-reduced-motion</code>
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">29</span>
                <div>
                  <div className="rule-title">Keys typed as characters</div>
                  <div className="rule-desc">
                    Command, Return, Shift and the four arrows were text glyphs
                    — they sit on a different baseline in every font and turn to
                    tofu in the wrong one — Every key in a keycap is a sprite
                    symbol; only letters stay text
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">30</span>
                <div>
                  <div className="rule-title">
                    An error turned blue when focused
                  </div>
                  <div className="rule-desc">
                    <code>.input:focus-within</code> sat later in the sheet than{" "}
                    <code>[data-invalid="true"]</code>, so the border returned
                    to <code>--primary</code> under the pointer — The hazard
                    token owns every state: border <code>--danger</code> on
                    hover and focus, halo mixed from the same token
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">31</span>
                <div>
                  <div className="rule-title">Numbers teleported</div>
                  <div className="rule-desc">
                    The stepper and slider readouts were rewritten in place, so
                    +1 looked identical to +100 — <code>rollNumber()</code>: one
                    reel per digit behind the control's clipped window, only the
                    digits that changed move, in-flight reels retarget instead
                    of restarting, motion blur ≤1.15px, 95–260ms, reduced-motion
                    aware
                  </div>
                </div>
              </div>
              <div className="rule">
                <span className="rule-n">32</span>
                <div>
                  <div className="rule-title">
                    The sidebar highlight blinked
                  </div>
                  <div className="rule-desc">
                    The active row was a background painted per link; it
                    appeared under one row and vanished from the old one, and
                    jumped once on first paint — One <code>.side-active</code>{" "}
                    pill rides between rows; geometry picks the row; a click
                    owns the pill until the scroll settles
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
