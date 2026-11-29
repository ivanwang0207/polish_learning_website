/* ==========================================================
   Polish Study Reference — CONTENT DATA
   ==========================================================
   This is the ONLY file you should need to edit to add content.
   See README.md for full instructions. Quick summary:

   - To add a new tab (e.g. "Practice"), add an entry to CONTENT.tabs.
   - To add a new lesson, add an entry to CONTENT.lessons.
   - To add content to an existing lesson, edit its sections.
   ========================================================== */

const CONTENT = {
  "tabs": [
    {
      "id": "grammar",
      "label": "Grammar",
      "kind": "panels",
      "columns": 2,
      "searchable": false
    },
    {
      "id": "vocab",
      "label": "Vocabulary",
      "kind": "vocab",
      "columns": 1,
      "searchable": true
    }
  ],
  "lessons": [
    {
      "number": 1,
      "title": "Co to jest?",
      "subtitle": "What is this?",
      "sections": {
        "grammar": [
          "<div class=\"panel\"><h3>Demonstrative pronouns</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Masc.</th><th>Fem.</th><th>Neut.</th></tr>\n<tr><td class=\"lbl\">this</td><td>ten</td><td>ta</td><td>to</td></tr>\n<tr><td class=\"lbl\">that</td><td>tamten</td><td>tamta</td><td>tamto</td></tr></table></div>\n<p class=\"note\">Rule: tamten/tamta/tamto = tam + ten/ta/to</p>\n<p>Examples: <b>ten komputer</b> (this computer) · <b>tamta gumka</b> (that eraser) · <b>to okno</b> (this window)</p>\n</div>",
          "<div class=\"panel\"><h3>Noun gender — quick reference</h3>\n<div class=\"tblwrap\"><table><tr><th>Gender</th><th>Typical ending</th><th>Example</th></tr>\n<tr><td class=\"lbl\">Masculine</td><td><span class=\"red\">hard consonant</span></td><td>kompute<span class=\"red\">r</span>, bana<span class=\"red\">n</span>, chle<span class=\"red\">b</span></td></tr>\n<tr><td class=\"lbl\">Feminine</td><td><span class=\"red\">-a</span></td><td>gumk<span class=\"red\">a</span>, sałat<span class=\"red\">a</span>, pizz<span class=\"red\">a</span></td></tr>\n<tr><td class=\"lbl\">Neuter</td><td><span class=\"red\">-o</span></td><td>okn<span class=\"red\">o</span>, jabłk<span class=\"red\">o</span>, mlek<span class=\"red\">o</span></td></tr></table></div>\n<p class=\"note\">In Polish, pronouns, nouns, adjectives and numerals all carry gender.</p>\n</div>",
          "<div class=\"panel\"><h3>Sentence formula</h3>\n<p><b>Q:</b> Co to jest? <span class=\"ex-en\">(what + this + is)</span></p>\n<p><b>A:</b> To jest + [noun]</p>\n<div class=\"ex\">Q: Co to jest? — A: <span class=\"red\">To jest ołówek.</span> <span class=\"en\">(This is a pencil.)</span></div>\n</div>"
        ],
        "vocab": [
          {
            "category": "Core words",
            "items": [
              {
                "pl": "co",
                "en": "what"
              },
              {
                "pl": "jest",
                "en": "is"
              },
              {
                "pl": "to",
                "en": "this / that"
              }
            ]
          },
          {
            "category": "Objects",
            "items": [
              {
                "pl": "komputer",
                "en": "computer"
              },
              {
                "pl": "okno",
                "en": "window"
              },
              {
                "pl": "gumka",
                "en": "eraser"
              },
              {
                "pl": "papier",
                "en": "paper"
              },
              {
                "pl": "krzesło",
                "en": "chair"
              },
              {
                "pl": "długopis",
                "en": "pen"
              },
              {
                "pl": "ołówek",
                "en": "pencil"
              }
            ]
          },
          {
            "category": "Food",
            "items": [
              {
                "pl": "banan",
                "en": "banana"
              },
              {
                "pl": "ananas",
                "en": "pineapple"
              },
              {
                "pl": "sałata",
                "en": "lettuce"
              },
              {
                "pl": "jabłko",
                "en": "apple"
              },
              {
                "pl": "kapusta",
                "en": "cabbage"
              },
              {
                "pl": "pizza",
                "en": "pizza"
              },
              {
                "pl": "chleb",
                "en": "bread"
              },
              {
                "pl": "mleko",
                "en": "milk"
              }
            ]
          }
        ]
      }
    },
    {
      "number": 2,
      "title": "Kto to jest?",
      "subtitle": "Who is this?",
      "sections": {
        "grammar": [
          "<div class=\"panel\"><h3>Personal pronouns</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Sing.</th><th></th><th>Plural</th><th></th></tr>\n<tr><td class=\"lbl\">I</td><td>ja</td><td class=\"lbl\">we</td><td>my</td><td></td></tr>\n<tr><td class=\"lbl\">you</td><td>ty</td><td class=\"lbl\">you (pl.)</td><td>wy</td><td></td></tr>\n<tr><td class=\"lbl\">he</td><td>on</td><td class=\"lbl\">they (masc.)</td><td>oni</td><td></td></tr>\n<tr><td class=\"lbl\">she</td><td>ona</td><td class=\"lbl\">they (other)</td><td>one</td><td></td></tr>\n<tr><td class=\"lbl\">it</td><td>ono</td><td></td><td></td><td></td></tr></table></div>\n<p class=\"note\">Plural rule: on + on/ona/ono → <b>oni</b> (any masc. person present) · ona/ono only → <b>one</b></p>\n</div>",
          "<div class=\"panel\"><h3>Gender endings — extended</h3>\n<div class=\"tblwrap\"><table><tr><th>Gender</th><th>Typical ending</th><th>Example</th></tr>\n<tr><td class=\"lbl\">Masculine</td><td><span class=\"red\">hard consonant (often male)</span></td><td>tata, pan, poeta, dom</td></tr>\n<tr><td class=\"lbl\">Feminine</td><td><span class=\"red\">-a, or soft consonant (often female)</span></td><td>pani, mama, twarz, noc</td></tr>\n<tr><td class=\"lbl\">Neuter</td><td><span class=\"red\">-o, -um, -e, -ę</span></td><td>imię, mieszkanie, muzeum, rano</td></tr></table></div>\n</div>",
          "<div class=\"panel\"><h3>Sentence formula</h3>\n<p><b>Q:</b> Kto to jest? <span class=\"en\">(who + this + is)</span> — <b>A:</b> To jest + [person]</p>\n<div class=\"ex\">Q: Kto to jest? — A: <span class=\"red\">To jest tata.</span> <span class=\"en\">(This is dad.)</span><br>\nQ: Co to jest? — A: <span class=\"red\">To jest mieszkanie.</span> <span class=\"en\">(That is an apartment.)</span></div>\n</div>"
        ],
        "vocab": [
          {
            "category": "Core words",
            "items": [
              {
                "pl": "kto",
                "en": "who"
              }
            ]
          },
          {
            "category": "Pronouns",
            "items": [
              {
                "pl": "ja",
                "en": "I"
              },
              {
                "pl": "ty",
                "en": "you"
              },
              {
                "pl": "on",
                "en": "he"
              },
              {
                "pl": "ona",
                "en": "she"
              },
              {
                "pl": "ono",
                "en": "it"
              },
              {
                "pl": "my",
                "en": "we"
              },
              {
                "pl": "wy",
                "en": "you (pl.)"
              },
              {
                "pl": "oni",
                "en": "they (masc.)"
              },
              {
                "pl": "one",
                "en": "they (other)"
              }
            ]
          },
          {
            "category": "People, time & place",
            "items": [
              {
                "pl": "tata",
                "en": "dad"
              },
              {
                "pl": "mama",
                "en": "mom"
              },
              {
                "pl": "pani",
                "en": "lady"
              },
              {
                "pl": "pan",
                "en": "sir"
              },
              {
                "pl": "twarz",
                "en": "face"
              },
              {
                "pl": "imię",
                "en": "first name"
              },
              {
                "pl": "poeta",
                "en": "poet"
              },
              {
                "pl": "noc",
                "en": "night"
              },
              {
                "pl": "rano",
                "en": "morning"
              },
              {
                "pl": "dzień",
                "en": "day"
              },
              {
                "pl": "dom",
                "en": "house"
              },
              {
                "pl": "bank",
                "en": "bank"
              },
              {
                "pl": "ulica",
                "en": "street"
              },
              {
                "pl": "muzeum",
                "en": "museum"
              },
              {
                "pl": "mieszkanie",
                "en": "apartment"
              }
            ]
          }
        ]
      }
    },
    {
      "number": 3,
      "title": "Mam na imię…",
      "subtitle": "My name is…",
      "sections": {
        "grammar": [
          "<div class=\"panel\"><h3>mieć — to have (irregular)</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Sing.</th><th></th><th>Plural</th><th></th></tr>\n<tr><td class=\"lbl\">ja</td><td class=\"red\">mam</td><td class=\"lbl\">my</td><td class=\"red\">mamy</td><td></td></tr>\n<tr><td class=\"lbl\">ty</td><td class=\"red\">masz</td><td class=\"lbl\">wy</td><td class=\"red\">macie</td><td></td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td class=\"red\">ma</td><td class=\"lbl\">oni/one</td><td class=\"red\">mają</td><td></td></tr></table></div>\n<p class=\"note\">Irregular: mie- → ma-, then regular endings -m/-sz…</p>\n<div class=\"ex\"><b>Mam na imię Ania.</b> <span class=\"en\">My name is Ania (lit. \"I have for name Ania\")</span></div>\n</div>",
          "<div class=\"panel\"><h3>nazywać się — to call oneself</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Sing.</th><th></th><th>Plural</th><th></th></tr>\n<tr><td class=\"lbl\">ja</td><td>nazywa<span class=\"red\">m</span></td><td class=\"lbl\">my</td><td>nazywa<span class=\"red\">my</span></td><td></td></tr>\n<tr><td class=\"lbl\">ty</td><td>nazywa<span class=\"red\">sz</span></td><td class=\"lbl\">wy</td><td>nazywa<span class=\"red\">cie</span></td><td></td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td>nazywa</td><td class=\"lbl\">oni/one</td><td>nazywa<span class=\"red\">ją</span></td><td></td></tr></table></div>\n<p class=\"note\">się = reflexive pronoun \"oneself\" · regular: drop ć, add -m/-sz…</p>\n<div class=\"ex\"><b>Nazywam się Nowak. Ania Nowak.</b> <span class=\"en\">My name is Nowak, Ania Nowak.</span></div>\n</div>",
          "<div class=\"panel\"><h3>Polite forms of address</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Sing.</th><th>Plural</th></tr>\n<tr><td class=\"lbl\">Lady</td><td>Pani</td><td>Panie</td></tr>\n<tr><td class=\"lbl\">Sir</td><td>Pan</td><td>Panowie</td></tr>\n<tr><td class=\"lbl\">Mixed</td><td>—</td><td>Państwo</td></tr></table></div>\n<p class=\"note\">Pan / Pani = \"you\" (polite), but literally \"sir/lady\" — verb takes the on/ona form.</p>\n</div>",
          "<div class=\"panel full\"><h3>\"What is your name?\" — two ways</h3>\n<p><b>Informal:</b> Jak masz na imię? / Jak się nazywasz?</p>\n<p><b>Formal:</b> Jak pan/pani ma na imię? / Jak się pan/pani nazywa?</p>\n<div class=\"ex\">Jak się nazywasz? → <span class=\"red\">Nazywam się Tom Bond.</span><br>\nJak pani ma na imię? → <span class=\"red\">Mam na imię Anna.</span> (formal)<br>\nJak się pan nazywa? → <span class=\"red\">Nazywam się Nowak, Jakub Nowak.</span> (formal)</div>\n</div>"
        ],
        "vocab": [
          {
            "category": "ID card terms",
            "items": [
              {
                "pl": "nazwisko",
                "en": "surname"
              },
              {
                "pl": "imię / imiona",
                "en": "first name(s)"
              }
            ]
          },
          {
            "category": "Verbs",
            "items": [
              {
                "pl": "mieć",
                "en": "to have"
              },
              {
                "pl": "nazywać się",
                "en": "to call oneself"
              }
            ]
          },
          {
            "category": "Polite address",
            "items": [
              {
                "pl": "Pani / Panie",
                "en": "lady (sg./pl.)"
              },
              {
                "pl": "Pan / Panowie",
                "en": "sir (sg./pl.)"
              },
              {
                "pl": "Państwo",
                "en": "mixed group (formal \"you\")"
              }
            ]
          }
        ]
      }
    },
    {
      "number": 4,
      "title": "Ile masz lat?",
      "subtitle": "How old are you?",
      "sections": {
        "grammar": [
          "<div class=\"panel\"><h3>Numbers 0–19</h3>\n<div class=\"tblwrap\"><table><tr><th>#</th><th>Polish</th><th>#</th><th>Polish</th></tr>\n<tr><td>0</td><td>zero</td><td>10</td><td>dziesięć</td></tr>\n<tr><td>1</td><td>jeden</td><td>11</td><td>jeden<span class=\"blue\">aście</span></td></tr>\n<tr><td>2</td><td>dwa</td><td>12</td><td>dwa<span class=\"blue\">naście</span></td></tr>\n<tr><td>3</td><td>trzy</td><td>13</td><td>trzy<span class=\"blue\">naście</span></td></tr>\n<tr><td>4</td><td>cztery</td><td>14</td><td>czter<span class=\"blue\">naście</span></td></tr>\n<tr><td>5</td><td>pięć</td><td>15</td><td>pięt<span class=\"blue\">naście</span></td></tr>\n<tr><td>6</td><td>sześć</td><td>16</td><td>szes<span class=\"blue\">naście</span></td></tr>\n<tr><td>7</td><td>siedem</td><td>17</td><td>siedem<span class=\"blue\">naście</span></td></tr>\n<tr><td>8</td><td>osiem</td><td>18</td><td>osiem<span class=\"blue\">naście</span></td></tr>\n<tr><td>9</td><td>dziewięć</td><td>19</td><td>dziewięt<span class=\"blue\">naście</span></td></tr></table></div>\n</div>",
          "<div class=\"panel\"><h3>Tens & bigger numbers</h3>\n<div class=\"tblwrap\"><table><tr><th>#</th><th>Polish</th><th>#</th><th>Polish</th></tr>\n<tr><td>10</td><td>dziesięć</td><td>60</td><td>sześć<span class=\"blue\">dziesiąt</span></td></tr>\n<tr><td>20</td><td>dwa<span class=\"blue\">dzieścia</span></td><td>70</td><td>siedem<span class=\"blue\">dziesiąt</span></td></tr>\n<tr><td>30</td><td>trzy<span class=\"blue\">dzieści</span></td><td>80</td><td>osiem<span class=\"blue\">dziesiąt</span></td></tr>\n<tr><td>40</td><td>czter<span class=\"blue\">dzieści</span></td><td>90</td><td>dziewięć<span class=\"blue\">dziesiąt</span></td></tr>\n<tr><td>50</td><td>pięć<span class=\"blue\">dziesiąt</span></td><td>100</td><td>sto</td></tr></table></div>\n<p class=\"note\">Combine tens + units: 21 dwadzieścia jeden · 43 czterdzieści trzy · 65 sześćdziesiąt pięć · 98 dziewięćdziesiąt osiem</p>\n</div>",
          "<div class=\"panel\"><h3>Which word for \"year(s)\"?</h3>\n<div class=\"tblwrap\"><table><tr><th>Age ends in…</th><th>Use</th></tr>\n<tr><td>1</td><td class=\"red\">rok</td></tr>\n<tr><td>2, 3, 4 (not 12–14)</td><td class=\"red\">lata</td></tr>\n<tr><td>everything else (5–21, 12–14, 25, 26…)</td><td class=\"red\">lat</td></tr></table></div>\n<p class=\"note\">1 rok · 2, 3, 4, 22, 23, 24, 32… lata · 5–21, 25, 26… lat</p>\n</div>",
          "<div class=\"panel\"><h3>Asking & answering age</h3>\n<p><b>Informal:</b> Ile masz lat?</p>\n<p><b>Formal:</b> Ile ma pan/pani lat? / Ile pan/pani ma lat?</p>\n<div class=\"ex\">How old are you? (18, informal) → <span class=\"red\">Mam 18 lat.</span><br>\nSir, your age? (25) → <span class=\"red\">Mam 25 lat.</span><br>\nMa'am, your age? (22) → <span class=\"red\">Mam 22 lata.</span><br>\nHow old is this child? (1) → <span class=\"red\">Ma 1 rok.</span></div>\n</div>"
        ],
        "vocab": [
          {
            "category": "Core words",
            "items": [
              {
                "pl": "ile",
                "en": "how much / how many"
              },
              {
                "pl": "masz",
                "en": "(you) have"
              },
              {
                "pl": "lat / lata / rok",
                "en": "year(s) — see age rule"
              }
            ]
          },
          {
            "category": "Numbers",
            "items": [
              {
                "pl": "zero…dziesięć",
                "en": "0–10"
              },
              {
                "pl": "jedenaście…dziewiętnaście",
                "en": "11–19"
              },
              {
                "pl": "dwadzieścia…sto",
                "en": "20, 30…100"
              }
            ]
          }
        ]
      }
    },
    {
      "number": 5,
      "title": "Ile to kosztuje?",
      "subtitle": "How much does this cost?",
      "sections": {
        "grammar": [
          "<div class=\"panel\"><h3>Currency — złoty &amp; grosz</h3>\n<p><b>złoty</b> — originally \"golden\" (adj.), now the main currency unit.</p>\n<p><b>grosz</b> — from Latin \"grossus\", the subunit like a cent. 100 grosz = 1 złoty.</p>\n<p class=\"note\">Historically ≈1 PLN ≈ 1.65–1.91 RMB (2017–2020). Prices are traditionally lower than Western Europe but rising toward the EU standard; light haggling is possible at tourist stalls.</p>\n</div>",
          "<div class=\"panel\"><h3>Numeral agreement — same rule as rok/lata/lat</h3>\n<div class=\"tblwrap\"><table><tr><th>Amount ends in…</th><th>złoty</th><th>grosz</th></tr>\n<tr><td>1 (not 11)</td><td class=\"red\">złoty</td><td class=\"red\">grosz</td></tr>\n<tr><td>2, 3, 4 (not 12–14)</td><td class=\"red\">złote</td><td class=\"red\">grosze</td></tr>\n<tr><td>5+, and 12–14</td><td class=\"red\">złotych</td><td class=\"red\">groszy</td></tr></table></div>\n<p class=\"note\">1 złoty · 2 złote · 5 złotych · 22 złote · 1 grosz · 3 grosze · 10 groszy</p>\n</div>",
          "<div class=\"panel\"><h3>Hundreds</h3>\n<div class=\"tblwrap\"><table><tr><th>#</th><th>Polish</th><th>#</th><th>Polish</th></tr>\n<tr><td>100</td><td>sto</td><td>600</td><td>sześć<span class=\"blue\">set</span></td></tr>\n<tr><td>200</td><td>dwie<span class=\"blue\">ście</span></td><td>700</td><td>siedem<span class=\"blue\">set</span></td></tr>\n<tr><td>300</td><td>trzy<span class=\"blue\">sta</span></td><td>800</td><td>osiem<span class=\"blue\">set</span></td></tr>\n<tr><td>400</td><td>czter<span class=\"blue\">ysta</span></td><td>900</td><td>dziewięć<span class=\"blue\">set</span></td></tr>\n<tr><td>500</td><td>pięć<span class=\"blue\">set</span></td><td></td><td></td></tr></table></div>\n<p class=\"note\">542 zł = pięćset czterdzieści dwa złote · pół = half</p>\n</div>",
          "<div class=\"panel\"><h3>Thousands &amp; millions</h3>\n<div class=\"tblwrap\"><table><tr><th>Amount</th><th>Polish</th></tr>\n<tr><td>1 000</td><td>tysiąc</td></tr>\n<tr><td>2 000–4 000</td><td>[X] <span class=\"blue\">tysiące</span></td></tr>\n<tr><td>5 000+ / 10 000–90 000</td><td>[X] <span class=\"blue\">tysięcy</span></td></tr>\n<tr><td>100 000</td><td>sto tysięcy</td></tr>\n<tr><td>500 000</td><td>pół miliona</td></tr>\n<tr><td>1 000 000</td><td>milion</td></tr>\n<tr><td>2–4 000 000</td><td>[X] <span class=\"blue\">miliony</span></td></tr>\n<tr><td>5+ 000 000</td><td>[X] <span class=\"blue\">milionów</span></td></tr></table></div>\n</div>",
          "<div class=\"panel\"><h3>Verb pattern: -ować (kosztować)</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Sing.</th><th></th><th>Plural</th><th></th></tr>\n<tr><td class=\"lbl\">ja</td><td>kosztu<span class=\"red\">ję</span></td><td class=\"lbl\">my</td><td>kosztu<span class=\"red\">jemy</span></td><td></td></tr>\n<tr><td class=\"lbl\">ty</td><td>kosztu<span class=\"red\">jesz</span></td><td class=\"lbl\">wy</td><td>kosztu<span class=\"red\">jecie</span></td><td></td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td>kosztu<span class=\"red\">je</span></td><td class=\"lbl\">oni/one</td><td>kosztu<span class=\"red\">ją</span></td><td></td></tr></table></div>\n<p class=\"note\">Pattern: stem + -ję/-jesz/-je/-jemy/-jecie/-ją. Same pattern for gotować (to cook).</p>\n<div class=\"ex\">Ile to kosztuje? <span class=\"en\">How much does this cost?</span><br>To kosztuje 25 złotych. <span class=\"en\">This costs 25 złoty.</span></div>\n</div>",
          "<div class=\"panel full\"><h3>Reading prices aloud</h3>\n<p>102 zł = sto dwa złote · 68 zł = sześćdziesiąt osiem złotych · 54 zł = pięćdziesiąt cztery złote</p>\n<p>10 zł 45 gr = dziesięć złotych czterdzieści pięć groszy · 70 zł 99 gr = siedemdziesiąt złotych dziewięćdziesiąt dziewięć groszy</p>\n<div class=\"tblwrap\"><table><tr><th></th><th>Masc.</th><th>Fem.</th><th>Neut.</th><th>Plural</th></tr>\n<tr><td class=\"lbl\">this</td><td>ten</td><td>ta</td><td>to</td><td>te</td></tr>\n<tr><td class=\"lbl\">that</td><td>tamten</td><td>tamta</td><td>tamto</td><td>tamte</td></tr></table></div>\n</div>"
        ],
        "vocab": [
          {
            "category": "Core words",
            "items": [
              {
                "pl": "ile",
                "en": "how much"
              },
              {
                "pl": "kosztować",
                "en": "to cost"
              }
            ]
          },
          {
            "category": "Currency",
            "items": [
              {
                "pl": "złoty",
                "en": "main currency unit (lit. \"golden\")"
              },
              {
                "pl": "grosz",
                "en": "subunit, ~cent (100 grosz = 1 złoty)"
              }
            ]
          },
          {
            "category": "Verbs",
            "items": [
              {
                "pl": "gotować",
                "en": "to cook (practice verb, -ować pattern)"
              }
            ]
          },
          {
            "category": "Shopping",
            "items": [
              {
                "pl": "spódnica",
                "en": "skirt"
              },
              {
                "pl": "bluzka",
                "en": "blouse (formal)"
              },
              {
                "pl": "podkoszulek",
                "en": "T-shirt"
              },
              {
                "pl": "kapelusz",
                "en": "hat (not a cap)"
              },
              {
                "pl": "buty",
                "en": "shoes"
              },
              {
                "pl": "spodnie",
                "en": "pants"
              },
              {
                "pl": "piwo",
                "en": "beer"
              }
            ]
          }
        ]
      }
    },
    {
      "number": 6,
      "title": "Co jest zielone?",
      "subtitle": "What is green?",
      "sections": {
        "grammar": [
          "<div class=\"panel full\"><h3>Combining shade + color</h3>\n<p><b>dark purple</b> = ciemny + fioletowy → <b>ciemnofioletowy</b> &nbsp;&nbsp; <b>light blue</b> = jasny + niebieski → <b>jasnoniebieski</b></p>\n<p class=\"note\">Rule: drop the -y ending of the shade word and fuse it directly onto the color word.</p>\n</div>",
          "<div class=\"panel\"><h3>Nominative — noun endings</h3>\n<div class=\"tblwrap\"><table><tr><th>Gender</th><th>Typical ending</th><th>Examples</th></tr>\n<tr><td class=\"lbl\">Masc.</td><td class=\"red\">hard consonant</td><td>banan, chleb, ołówek</td></tr>\n<tr><td class=\"lbl\">Masc.</td><td class=\"red\">male-related</td><td>tata, pan, poeta</td></tr>\n<tr><td class=\"lbl\">Fem.</td><td class=\"red\">-a</td><td>pizza, gumka, kapusta</td></tr>\n<tr><td class=\"lbl\">Fem.</td><td class=\"red\">female-related</td><td>mama, pani, studentka</td></tr>\n<tr><td class=\"lbl\">Neut.</td><td class=\"red\">-o</td><td>okno, mleko, krzesło</td></tr>\n<tr><td class=\"lbl\">Neut.</td><td class=\"red\">-um, -e, -ę</td><td>muzeum, mieszkanie, imię</td></tr></table></div>\n</div>",
          "<div class=\"panel\"><h3>Nominative — adjective endings</h3>\n<div class=\"tblwrap\"><table><tr><th>Gender</th><th>Ending</th><th>Examples</th></tr>\n<tr><td class=\"lbl\">Masc.</td><td class=\"red\">-y</td><td>zielony, szary, biały</td></tr>\n<tr><td class=\"lbl\">Masc.</td><td class=\"red\">-k,-g → i</td><td>niebieski, drogi, <span class=\"red\">tani</span></td></tr>\n<tr><td class=\"lbl\">Fem.</td><td class=\"red\">-a</td><td>zielona, szara, <span class=\"red\">tania</span></td></tr>\n<tr><td class=\"lbl\">Neut.</td><td class=\"red\">-e</td><td>zielone, szare, białe</td></tr>\n<tr><td class=\"lbl\">Neut.</td><td class=\"red\">-k,-g → ie</td><td>niebieskie, drogie, <span class=\"red\">tanie</span></td></tr></table></div>\n<p class=\"note\">drogi = expensive · tani = cheap</p>\n</div>",
          "<div class=\"panel full\"><h3>Three places you meet the nominative</h3>\n<p><b>① Subject of a sentence:</b> Kto ma 8 lat? — <span class=\"red\">David ma 8 lat.</span> / Co kosztuje 10 złotych? — <span class=\"red\">Pasek kosztuje 10 złotych.</span></p>\n<p><b>② After \"to jest\", introducing something:</b> Kto to jest? — <span class=\"red\">To jest mama.</span> / Co to jest? — <span class=\"red\">To jest kapelusz.</span></p>\n<p><b>③ być + adjective only:</b> Kto jest wysoki? — <span class=\"red\">On jest wysoki.</span> / Co jest zielone? — <span class=\"red\">Sweter jest zielony.</span></p>\n<p class=\"note\">Careful: if być is followed by BOTH an adjective and a noun, both switch to the instrumental case instead (Lessons 8–9) — e.g. <i>On jest wysokim studentem</i> vs. plain <i>To jest zielony sweter</i> (adj.+noun after \"to jest\" stay nominative).</p>\n</div>"
        ],
        "vocab": [
          {
            "category": "Core words",
            "items": [
              {
                "pl": "zielone",
                "en": "green (neut.)"
              }
            ]
          },
          {
            "category": "Clothing",
            "items": [
              {
                "pl": "kurtka",
                "en": "jacket",
                "g": "fem."
              },
              {
                "pl": "płaszcz",
                "en": "coat",
                "g": "masc."
              },
              {
                "pl": "kapelusz",
                "en": "hat",
                "g": "masc."
              },
              {
                "pl": "sweter",
                "en": "sweater",
                "g": "masc."
              },
              {
                "pl": "dżinsy",
                "en": "jeans",
                "g": "pl."
              },
              {
                "pl": "koszula",
                "en": "shirt",
                "g": "fem."
              },
              {
                "pl": "spodnie",
                "en": "pants",
                "g": "pl."
              },
              {
                "pl": "sukienka",
                "en": "dress",
                "g": "fem."
              },
              {
                "pl": "dres",
                "en": "tracksuit",
                "g": "masc."
              },
              {
                "pl": "kamizelka",
                "en": "vest",
                "g": "fem."
              }
            ]
          },
          {
            "category": "Clothing parts & accessories",
            "items": [
              {
                "pl": "kieszeń",
                "en": "pocket",
                "g": "fem."
              },
              {
                "pl": "guzik",
                "en": "button",
                "g": "masc."
              },
              {
                "pl": "rękaw",
                "en": "sleeve",
                "g": "masc."
              },
              {
                "pl": "kołnierzyk",
                "en": "collar",
                "g": "masc."
              },
              {
                "pl": "bielizna",
                "en": "underwear",
                "g": "fem."
              },
              {
                "pl": "pasek",
                "en": "belt",
                "g": "masc."
              },
              {
                "pl": "adidasy",
                "en": "sneakers",
                "g": "pl."
              },
              {
                "pl": "buty",
                "en": "shoes",
                "g": "pl."
              },
              {
                "pl": "skarpetki",
                "en": "socks",
                "g": "pl."
              },
              {
                "pl": "szalik",
                "en": "scarf",
                "g": "masc."
              }
            ]
          },
          {
            "category": "Colors",
            "items": [
              {
                "pl": "czarny",
                "en": "black"
              },
              {
                "pl": "czerwony",
                "en": "red"
              },
              {
                "pl": "fioletowy",
                "en": "purple"
              },
              {
                "pl": "brązowy",
                "en": "brown"
              },
              {
                "pl": "biały",
                "en": "white"
              },
              {
                "pl": "jasny",
                "en": "light"
              },
              {
                "pl": "ciemny",
                "en": "dark"
              },
              {
                "pl": "beżowy",
                "en": "beige"
              },
              {
                "pl": "różowy",
                "en": "pink"
              },
              {
                "pl": "niebieski",
                "en": "blue"
              },
              {
                "pl": "żółty",
                "en": "yellow"
              },
              {
                "pl": "zielony",
                "en": "green"
              },
              {
                "pl": "szary",
                "en": "gray"
              },
              {
                "pl": "pomarańczowy",
                "en": "orange"
              }
            ]
          }
        ]
      }
    },
    {
      "number": 7,
      "title": "Jaki jest ten student?",
      "subtitle": "What is this student like?",
      "sections": {
        "grammar": [
          "<div class=\"panel full\"><h3>Adjective agreement by gender</h3>\n<div class=\"tblwrap\"><table><tr><th>Adjective</th><th>Masculine</th><th>Feminine</th><th>Neuter</th></tr>\n<tr><td class=\"lbl\">miły(a,e) — kind</td><td>miły student</td><td>miła studentka</td><td>miłe dziecko</td></tr>\n<tr><td class=\"lbl\">wysoki(a,ie) — tall</td><td>wysoki mężczyzna</td><td>wysoka kobieta</td><td>wysokie zwierzę</td></tr>\n<tr><td class=\"lbl\">stary(a,e) — old</td><td>stary nauczyciel</td><td>stara nauczycielka</td><td>stare muzeum</td></tr></table></div>\n<p class=\"note\">One way to make a profession feminine: add <span class=\"red\">-ka</span> to the masculine noun — student → student<span class=\"red\">ka</span></p>\n</div>",
          "<div class=\"panel full\"><h3>Jaki / Jaka / Jakie — asking \"what is … like?\"</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Masc. — Jaki</th><th>Fem. — Jaka</th><th>Neut. — Jakie</th></tr>\n<tr><td class=\"lbl\">Question</td><td>Jaki jest ten student?</td><td>Jaka jest ta studentka?</td><td>Jakie jest to dziecko?</td></tr>\n<tr><td class=\"lbl\">Answer</td><td>Ten student jest <span class=\"red\">wysoki</span>.</td><td>Ta studentka jest <span class=\"red\">ładna</span>.</td><td>To dziecko jest <span class=\"red\">wesołe</span>.</td></tr></table></div>\n<p>Patterns: Jestem… wysoki/wysoka; smutny/smutna… · Jesteś… przystojny/ładna; zmęczony/zmęczona…</p>\n<p><span class=\"red\">Jestem chory / chora.</span> <span class=\"en\">(I am sick.)</span> &nbsp; <span class=\"red\">Na zdrowie!</span> <span class=\"en\">(Cheers! / To your health!)</span></p>\n</div>"
        ],
        "vocab": [
          {
            "category": "Core words",
            "items": [
              {
                "pl": "jaki / jaka / jakie",
                "en": "what kind of"
              },
              {
                "pl": "student / studentka",
                "en": "student (m./f.)"
              }
            ]
          },
          {
            "category": "Appearance",
            "items": [
              {
                "pl": "wysoki",
                "en": "tall"
              },
              {
                "pl": "niski",
                "en": "short"
              },
              {
                "pl": "gruby",
                "en": "fat / plump"
              },
              {
                "pl": "szczupły",
                "en": "slim"
              },
              {
                "pl": "ładny (a)",
                "en": "pretty"
              },
              {
                "pl": "przystojny",
                "en": "handsome"
              },
              {
                "pl": "brzydki",
                "en": "ugly"
              },
              {
                "pl": "młody / nowy",
                "en": "young / new"
              },
              {
                "pl": "stary",
                "en": "old"
              },
              {
                "pl": "wysportowany",
                "en": "athletic"
              }
            ]
          },
          {
            "category": "Personality & state",
            "items": [
              {
                "pl": "miły",
                "en": "nice / kind"
              },
              {
                "pl": "wesoły",
                "en": "cheerful"
              },
              {
                "pl": "smutny",
                "en": "sad"
              },
              {
                "pl": "chory",
                "en": "sick"
              },
              {
                "pl": "zdrowy",
                "en": "healthy"
              },
              {
                "pl": "zmęczony",
                "en": "tired"
              },
              {
                "pl": "sympatyczny",
                "en": "nice / sympathetic"
              },
              {
                "pl": "zły",
                "en": "angry"
              },
              {
                "pl": "leniwy",
                "en": "lazy"
              },
              {
                "pl": "pracowity",
                "en": "hardworking"
              }
            ]
          },
          {
            "category": "Phrases",
            "items": [
              {
                "pl": "Na zdrowie!",
                "en": "Cheers! / To your health!"
              }
            ]
          }
        ]
      }
    },
    {
      "number": 8,
      "title": "Kim jesteś?",
      "subtitle": "What are you (by profession)?",
      "sections": {
        "grammar": [
          "<div class=\"panel\"><h3>być — to be (review)</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Sing.</th><th></th><th>Plural</th><th></th></tr>\n<tr><td class=\"lbl\">ja</td><td>jest<span class=\"red\">em</span></td><td class=\"lbl\">my</td><td>jest<span class=\"red\">eśmy</span></td><td></td></tr>\n<tr><td class=\"lbl\">ty</td><td>jest<span class=\"red\">eś</span></td><td class=\"lbl\">wy</td><td>jest<span class=\"red\">eście</span></td><td></td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td>jest</td><td class=\"lbl\">oni/one</td><td class=\"red\">są</td><td></td></tr></table></div>\n</div>",
          "<div class=\"panel\"><h3>Possessive adjectives — \"my/your/our…\"</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>ja</th><th>ty</th><th>on/ono</th><th>ona</th></tr>\n<tr><td class=\"lbl\">Masc.</td><td>mój</td><td>twój</td><td>jego</td><td>jej</td></tr>\n<tr><td class=\"lbl\">Fem.</td><td>moja</td><td>twoja</td><td>jego</td><td>jej</td></tr>\n<tr><td class=\"lbl\">Neut.</td><td>moje</td><td>twoje</td><td>jego</td><td>jej</td></tr></table></div>\n<div class=\"tblwrap\"><table><tr><th></th><th>my</th><th>wy</th><th>oni/one</th></tr>\n<tr><td class=\"lbl\">Masc.</td><td>nasz</td><td>wasz</td><td>ich</td></tr>\n<tr><td class=\"lbl\">Fem.</td><td>nasza</td><td>wasza</td><td>ich</td></tr>\n<tr><td class=\"lbl\">Neut.</td><td>nasze</td><td>wasze</td><td>ich</td></tr></table></div>\n<p class=\"note\">mój tata = my dad · nasz samochód = our car · To jest jego matka. = This is his mother.</p>\n</div>",
          "<div class=\"panel\"><h3>Profession pairs — male ↔ female</h3>\n<div class=\"tblwrap\"><table><tr><th>Pattern</th><th>Male</th><th>Female</th></tr>\n<tr><td>+ka</td><td>student</td><td>student<span class=\"red\">ka</span></td></tr>\n<tr><td>+ka</td><td>nauczyciel</td><td>nauczyciel<span class=\"red\">ka</span></td></tr>\n<tr><td>+ka</td><td>aktor</td><td>aktor<span class=\"red\">ka</span></td></tr>\n<tr><td>+ka</td><td>kelner</td><td>kelner<span class=\"red\">ka</span></td></tr>\n<tr><td>rz→rka</td><td>lekarz</td><td>leka<span class=\"red\">rka</span></td></tr>\n<tr><td>rz→rka</td><td>dziennikarz</td><td>dziennika<span class=\"red\">rka</span></td></tr>\n<tr><td>rz→rka</td><td>kucharz</td><td>kucha<span class=\"red\">rka</span></td></tr>\n<tr><td>a→ka</td><td>poeta</td><td>poet<span class=\"red\">ka</span></td></tr>\n<tr><td>a→ka</td><td>artysta</td><td>artyst<span class=\"red\">ka</span></td></tr>\n<tr><td>a→ka</td><td>dentysta</td><td>dentyst<span class=\"red\">ka</span></td></tr></table></div>\n<p class=\"note\">Some professions are gender-neutral (prezydent, muzyk, profesor, kierowca, fotograf, inżynier) — add <b>pani</b> to specify: pani inżynier (female engineer).</p>\n</div>",
          "<div class=\"panel full\"><h3>Narzędnik — instrumental case (kto → kim)</h3>\n<div class=\"tblwrap\"><table><tr><th>Gender</th><th>Nominative</th><th>Instrumental</th><th>Example</th></tr>\n<tr><td class=\"lbl\">Masc.</td><td>hard consonant</td><td class=\"red\">-em</td><td>To jest student. → On jest studentem.</td></tr>\n<tr><td class=\"lbl\">Masc.</td><td>k, g</td><td class=\"red\">-iem</td><td>To jest prawnik. → On jest prawnikiem.</td></tr>\n<tr><td class=\"lbl\">Masc. (-a)</td><td>-a ending</td><td class=\"red\">-ą</td><td>To jest poeta. → On jest poetą.</td></tr>\n<tr><td class=\"lbl\">Fem.</td><td>-a</td><td class=\"red\">-ą</td><td>To jest studentka. → Ona jest studentką.</td></tr>\n<tr><td class=\"lbl\">Neut.</td><td>-o</td><td class=\"red\">(same as masc.)</td><td>To jest dziecko. → Ono jest dzieckiem.</td></tr></table></div>\n<p class=\"note\">When być is followed by a noun naming what the subject IS (profession, nationality, role), that noun takes the instrumental case, not the nominative.</p>\n<p><b>Ask:</b> Kim jesteś? / Kim jesteś z zawodu? (specifically your profession) — <b>Answer:</b> <span class=\"red\">Jestem nauczycielem / nauczycielką.</span> (I am a teacher.) Also works with nationality/gender: Jestem Chinką. Jestem mężczyzną.</p>\n</div>"
        ],
        "vocab": [
          {
            "category": "Core words",
            "items": [
              {
                "pl": "kim",
                "en": "who/what (instrumental)"
              },
              {
                "pl": "jesteś",
                "en": "(you) are"
              },
              {
                "pl": "z zawodu",
                "en": "by profession"
              },
              {
                "pl": "prawnik",
                "en": "lawyer"
              }
            ]
          },
          {
            "category": "Professions (pairs)",
            "items": [
              {
                "pl": "student / studentka",
                "en": "student"
              },
              {
                "pl": "nauczyciel / nauczycielka",
                "en": "teacher"
              },
              {
                "pl": "aktor / aktorka",
                "en": "actor"
              },
              {
                "pl": "kelner / kelnerka",
                "en": "waiter"
              },
              {
                "pl": "lekarz / lekarka",
                "en": "doctor"
              },
              {
                "pl": "dziennikarz / dziennikarka",
                "en": "journalist"
              },
              {
                "pl": "kucharz / kucharka",
                "en": "cook"
              },
              {
                "pl": "poeta / poetka",
                "en": "poet"
              },
              {
                "pl": "artysta / artystka",
                "en": "artist"
              },
              {
                "pl": "dentysta / dentystka",
                "en": "dentist"
              }
            ]
          },
          {
            "category": "Professions (gender-neutral)",
            "items": [
              {
                "pl": "prezydent",
                "en": "president"
              },
              {
                "pl": "muzyk",
                "en": "musician"
              },
              {
                "pl": "profesor",
                "en": "professor"
              },
              {
                "pl": "kierowca",
                "en": "driver"
              },
              {
                "pl": "fotograf",
                "en": "photographer"
              },
              {
                "pl": "inżynier",
                "en": "engineer"
              }
            ]
          }
        ]
      }
    },
    {
      "number": 9,
      "title": "Z kim mieszkasz?",
      "subtitle": "Who do you live with?",
      "sections": {
        "grammar": [
          "<div class=\"panel\"><h3>mieszkać — to live</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Sing.</th><th></th><th>Plural</th><th></th></tr>\n<tr><td class=\"lbl\">ja</td><td>mieszk<span class=\"red\">am</span></td><td class=\"lbl\">my</td><td>mieszk<span class=\"red\">amy</span></td><td></td></tr>\n<tr><td class=\"lbl\">ty</td><td>mieszk<span class=\"red\">asz</span></td><td class=\"lbl\">wy</td><td>mieszk<span class=\"red\">acie</span></td><td></td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td>mieszka</td><td class=\"lbl\">oni/one</td><td>mieszk<span class=\"red\">ają</span></td><td></td></tr></table></div>\n</div>",
          "<div class=\"panel\"><h3>iść — to walk / go (on foot)</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Sing.</th><th></th><th>Plural</th><th></th></tr>\n<tr><td class=\"lbl\">ja</td><td>id<span class=\"red\">ę</span></td><td class=\"lbl\">my</td><td>idzie<span class=\"red\">my</span></td><td></td></tr>\n<tr><td class=\"lbl\">ty</td><td>idzie<span class=\"red\">sz</span></td><td class=\"lbl\">wy</td><td>idzie<span class=\"red\">cie</span></td><td></td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td>idzie</td><td class=\"lbl\">oni/one</td><td>id<span class=\"red\">ą</span></td><td></td></tr></table></div>\n<p class=\"note\">iść na spacer = to go for a walk</p>\n</div>",
          "<div class=\"panel\"><h3>jechać — to go (by vehicle)</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Sing.</th><th></th><th>Plural</th><th></th></tr>\n<tr><td class=\"lbl\">ja</td><td>j<span class=\"red\">adę</span></td><td class=\"lbl\">my</td><td>j<span class=\"red\">edziemy</span></td><td></td></tr>\n<tr><td class=\"lbl\">ty</td><td>j<span class=\"red\">edziesz</span></td><td class=\"lbl\">wy</td><td>j<span class=\"red\">edziecie</span></td><td></td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td>j<span class=\"red\">edzie</span></td><td class=\"lbl\">oni/one</td><td>j<span class=\"red\">adą</span></td><td></td></tr></table></div>\n<p class=\"note\">Kto → Kim, Co → Czym · pociąg = train · auto/samochód = car</p>\n<div class=\"ex\">Czym jedziesz do Warszawy? <span class=\"en\">(How are you getting to Warsaw?)</span><br><span class=\"red\">Jadę do Warszawy pociągiem.</span> <span class=\"en\">(I'm going by train.)</span></div>\n</div>",
          "<div class=\"panel\"><h3>Instrumental pronouns — \"with me/you…\"</h3>\n<div class=\"tblwrap\"><table><tr><th>ja</th><th>ty</th><th>on/ono</th><th>ona</th></tr>\n<tr><td class=\"red\">ze mną</td><td class=\"red\">z tobą</td><td class=\"red\">z nim</td><td class=\"red\">z nią</td></tr></table></div>\n<div class=\"tblwrap\"><table><tr><th>my</th><th>wy</th><th>oni/one</th></tr>\n<tr><td class=\"red\">z nami</td><td class=\"red\">z wami</td><td class=\"red\">z nimi</td></tr></table></div>\n</div>",
          "<div class=\"panel full\"><h3>Possessives in the instrumental</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Masc. (nom.→instr.)</th><th>Fem. (nom.→instr.)</th><th>Neut. (nom.→instr.)</th></tr>\n<tr><td class=\"lbl\">ja</td><td>mój → <span class=\"red\">moim</span></td><td>moja → <span class=\"red\">moją</span></td><td>moje → <span class=\"red\">moim</span></td></tr>\n<tr><td class=\"lbl\">ty</td><td>twój → <span class=\"red\">twoim</span></td><td>twoja → <span class=\"red\">twoją</span></td><td>twoje → <span class=\"red\">twoim</span></td></tr>\n<tr><td class=\"lbl\">my</td><td>nasz → <span class=\"red\">naszym</span></td><td>nasza → <span class=\"red\">naszą</span></td><td>nasze → <span class=\"red\">naszym</span></td></tr>\n<tr><td class=\"lbl\">wy</td><td>wasz → <span class=\"red\">waszym</span></td><td>wasza → <span class=\"red\">waszą</span></td><td>wasze → <span class=\"red\">waszym</span></td></tr>\n<tr><td class=\"lbl\">on/ona/oni…</td><td colspan=\"3\">jego / jej / ich — unchanged in every gender</td></tr></table></div>\n<p><span class=\"red\">Idę na spacer z moim bratem.</span> <span class=\"en\">(I'm going for a walk with my brother.)</span> — mój mąż → <span class=\"red\">z moim mężem</span></p>\n</div>",
          "<div class=\"panel full\"><h3>Reading &amp; conversation — composed answers</h3>\n<p style=\"font-size:13px\">Nazywam się Anna Nowicka. Jestem Polką i mam 26 lat. Jestem dziennikarką. Mój brat Piotr ma 30 lat i jest dobrym nauczycielem. On mieszka z żoną w Warszawie, ona ma na imię Hanna, jest ładną kobietą i ma 32 lata. Dzisiaj jadę do Warszawy pociągiem, bardzo się cieszę i wieczorem idziemy na spacer.</p>\n<p class=\"note\"><b>się cieszę</b> = \"I'm happy/glad\" — cieszyć się is reflexive (lit. \"to delight oneself\"), so się is a required part of the verb, not optional.</p>\n<div class=\"tblwrap\"><table><tr><th>Question</th><th>Answer</th></tr>\n<tr><td>Kim jest Anna?</td><td class=\"red\">Jest dziennikarką.</td></tr>\n<tr><td>Ile lat ma Piotr?</td><td class=\"red\">Ma 30 lat.</td></tr>\n<tr><td>Czym Anna jedzie do Warszawy?</td><td class=\"red\">Jedzie pociągiem.</td></tr>\n<tr><td>Z kim Hanna mieszka?</td><td class=\"red\">Mieszka z mężem (z Piotrem).</td></tr>\n<tr><td>Kto idzie na spacer wieczorem?</td><td class=\"red\">Anna z Piotrem i Hanną.</td></tr></table></div>\n<p class=\"note\">These 5 answers were not shown in the source video — composed to fit the passage.</p>\n</div>"
        ],
        "vocab": [
          {
            "category": "Core words",
            "items": [
              {
                "pl": "z",
                "en": "with / and"
              },
              {
                "pl": "kim",
                "en": "whom (instrumental)"
              },
              {
                "pl": "mieszkasz",
                "en": "(you) live"
              }
            ]
          },
          {
            "category": "Family",
            "items": [
              {
                "pl": "matka",
                "en": "mother",
                "g": "+ mój/moja"
              },
              {
                "pl": "ojciec",
                "en": "father"
              },
              {
                "pl": "babcia",
                "en": "grandmother"
              },
              {
                "pl": "dziadek",
                "en": "grandfather"
              },
              {
                "pl": "siostra",
                "en": "sister"
              },
              {
                "pl": "brat",
                "en": "brother"
              },
              {
                "pl": "ciocia",
                "en": "aunt"
              },
              {
                "pl": "wujek",
                "en": "uncle"
              },
              {
                "pl": "żona",
                "en": "wife"
              },
              {
                "pl": "mąż",
                "en": "husband"
              },
              {
                "pl": "córka",
                "en": "daughter"
              },
              {
                "pl": "syn",
                "en": "son"
              }
            ]
          },
          {
            "category": "Verbs",
            "items": [
              {
                "pl": "mieszkać",
                "en": "to live"
              },
              {
                "pl": "iść",
                "en": "to walk / go (on foot)"
              },
              {
                "pl": "jechać",
                "en": "to go (by vehicle)"
              }
            ]
          },
          {
            "category": "Travel & phrases",
            "items": [
              {
                "pl": "na spacer",
                "en": "for a walk"
              },
              {
                "pl": "pociąg",
                "en": "train"
              },
              {
                "pl": "auto / samochód",
                "en": "car"
              }
            ]
          }
        ]
      }
    },
    {
      "number": 10,
      "title": "Proszę iść prosto.",
      "subtitle": "Please go straight.",
      "sections": {
        "grammar": [
          "<div class=\"panel\"><h3>Direction words (方位词)</h3>\n<div class=\"tblwrap\"><table><tr><th>Polish</th><th>English</th></tr>\n<tr><td>prosto</td><td>straight</td></tr>\n<tr><td>iść prosto</td><td>to go straight</td></tr>\n<tr><td>skręcić / iść w lewo</td><td>turn left / go left</td></tr>\n<tr><td>skręcić / iść w prawo</td><td>turn right / go right</td></tr>\n<tr><td>na lewo</td><td>on the left</td></tr>\n<tr><td>na prawo</td><td>on the right</td></tr></table></div>\n<p class=\"note\">w lewo/w prawo = the direction of motion (turning) · na lewo/na prawo = the resulting location (\"is on the left/right\")</p>\n</div>",
          "<div class=\"panel\"><h3>Proszę — usage 1: giving directions</h3>\n<p class=\"note\"><b>Proszę + verb (infinitive)</b> — polite way to instruct someone, used for giving directions</p>\n<div class=\"ex\">Gdzie jest Bank? <span class=\"en\">(Where is the Bank?)</span><br><span class=\"red\">Proszę iść prosto, bank jest na lewo.</span><br>Gdzie jest Hotel?<br><span class=\"red\">Proszę jechać prosto, hotel jest na prawo.</span><br>Gdzie jest Sklep?<br><span class=\"red\">Proszę iść prosto, a potem skręcić w lewo, sklep jest na prawo.</span></div>\n<p class=\"note\">a potem = and then</p>\n</div>",
          "<div class=\"panel\"><h3>Proszę — usage 2: ordering (Proszę + accusative noun)</h3>\n<p class=\"note\"><b>Proszę / Poproszę + noun (biernik, accusative)</b> — used to order or request something</p>\n<div class=\"ex\"><span class=\"red\">Poproszę kawę.</span> <span class=\"en\">(I'd like a coffee, please.)</span></div>\n<p class=\"note\">宾格(biernik)为名词第四格，在句中作宾语，即动作的直接作用对象。</p>\n</div>",
          "<div class=\"panel full\"><h3>Noun accusative (biernik) endings</h3>\n<div class=\"tblwrap\"><table><tr><th>Gender</th><th>Nominative</th><th>Accusative</th><th>Nom. example</th><th>Acc. example</th></tr>\n<tr><td class=\"lbl\">Masc. inanimate</td><td>hard consonant</td><td class=\"red\">unchanged</td><td>dom (house)</td><td>dom</td></tr>\n<tr><td class=\"lbl\">Masc. animate</td><td>hard consonant</td><td class=\"red\">+a</td><td>brat (brother)</td><td>brata</td></tr>\n<tr><td class=\"lbl\">Masc. -a ending</td><td>-a</td><td class=\"red\">-ę</td><td>tata (dad)</td><td>tatę</td></tr>\n<tr><td class=\"lbl\">Fem.</td><td>-a</td><td class=\"red\">-ę</td><td>siostra (sister)</td><td>siostrę</td></tr>\n<tr><td class=\"lbl\">Neut.</td><td>-o</td><td class=\"red\">unchanged</td><td>auto (car)</td><td>auto</td></tr></table></div>\n<p class=\"note\">\"Animate\" masc. nouns = living things (people, animals, plants incl. fruit/veg) and some personified objects (car brands, cigarettes: papieros → papierosa). Neuter and \"inanimate\" masc. nouns keep the nominative form.</p>\n</div>",
          "<div class=\"panel full\"><h3>Ordering with z + instrumental (\"with…\")</h3>\n<div class=\"tblwrap\"><table><tr><th>Gender</th><th>Accusative</th><th>Instrumental</th></tr>\n<tr><td class=\"lbl\">Masc. hard cons.</td><td>unchanged</td><td class=\"red\">-em (k,g → -iem)</td></tr>\n<tr><td class=\"lbl\">Masc./Neut. -a,-o</td><td>-ę / unchanged</td><td class=\"red\">-ą</td></tr>\n<tr><td class=\"lbl\">Fem. -a</td><td>-ę</td><td class=\"red\">-ą</td></tr></table></div>\n<div class=\"ex\">herbata + cukier → <span class=\"red\">Proszę herbatę z cukrem.</span> <span class=\"en\">(Tea with sugar, please.)</span><br>kawa + mleko → <span class=\"red\">Proszę kawę z mlekiem.</span><br>pepsi + lód → <span class=\"red\">Proszę pepsi z lodem.</span><br>mięso + sos → <span class=\"red\">Proszę mięso z sosem.</span></div>\n<p class=\"note\">Pattern: [thing ordered, accusative] + z + [added item, instrumental]. Example: <i>Piszę długopisem.</i> (I write with a pen.) — długopis takes -em because it's the instrumental \"tool\" of the verb pisać.</p>\n</div>",
          "<div class=\"panel full\"><h3>Why cases exist — the quick idea</h3>\n<p>A case ending shows what role the noun plays in the sentence, so the ending alone carries meaning that other languages need extra words for.</p>\n<p>「你怎么去华沙？」 Chinese needs <i>坐火车去的</i> — just 「火车」 sounds wrong. Polish answers with one word: <span class=\"red\">Pociągiem.</span> The instrumental ending already says \"by means of a train\".</p>\n<p class=\"note\">Same for the accusative: it marks the thing an action is done to, so the ending itself tells you the noun is the object.</p>\n</div>"
        ],
        "vocab": [
          {
            "category": "Core words",
            "items": [
              {
                "pl": "proszę",
                "en": "please / here you are"
              },
              {
                "pl": "prosto",
                "en": "straight"
              },
              {
                "pl": "gdzie",
                "en": "where"
              },
              {
                "pl": "a potem",
                "en": "and then"
              }
            ]
          },
          {
            "category": "Directions",
            "items": [
              {
                "pl": "na lewo",
                "en": "on the left"
              },
              {
                "pl": "na prawo",
                "en": "on the right"
              },
              {
                "pl": "w lewo",
                "en": "to the left (turning)"
              },
              {
                "pl": "w prawo",
                "en": "to the right (turning)"
              },
              {
                "pl": "skręcić",
                "en": "to turn"
              }
            ]
          },
          {
            "category": "Places",
            "items": [
              {
                "pl": "sklep",
                "en": "shop"
              },
              {
                "pl": "poczta",
                "en": "post office"
              },
              {
                "pl": "bank",
                "en": "bank"
              },
              {
                "pl": "hotel",
                "en": "hotel"
              }
            ]
          },
          {
            "category": "Food & drink (ordering)",
            "items": [
              {
                "pl": "herbata",
                "en": "tea"
              },
              {
                "pl": "kawa",
                "en": "coffee"
              },
              {
                "pl": "mleko",
                "en": "milk"
              },
              {
                "pl": "cukier",
                "en": "sugar"
              },
              {
                "pl": "lód",
                "en": "ice"
              },
              {
                "pl": "mięso",
                "en": "meat"
              },
              {
                "pl": "sos",
                "en": "sauce"
              },
              {
                "pl": "długopis",
                "en": "pen"
              }
            ]
          }
        ]
      }
    },
    {
      "number": 11,
      "title": "Co lubisz?",
      "subtitle": "What do you like?",
      "sections": {
        "grammar": [
          "<div class=\"panel full\"><h3>Accusative (biernik) — nouns &amp; adjectives</h3>\n<div class=\"tblwrap\"><table><tr><th>Gender</th><th>Nom. noun</th><th>Acc. noun</th><th>Nom. adj.</th><th>Acc. adj.</th></tr>\n<tr><td class=\"lbl\">Masc. inanimate</td><td>hard consonant</td><td>unchanged</td><td>-y, -i</td><td class=\"red\">unchanged</td></tr>\n<tr><td class=\"lbl\">Masc. animate</td><td>hard consonant</td><td class=\"red\">+a</td><td>-y, -i</td><td class=\"red\">-ego (k, g → -iego)</td></tr>\n<tr><td class=\"lbl\">Masc. -a ending</td><td>-a</td><td class=\"red\">-ę</td><td>-y, -i</td><td class=\"red\">-ego (k, g → -iego)</td></tr>\n<tr><td class=\"lbl\">Fem.</td><td>-a</td><td class=\"red\">-ę</td><td>-a</td><td class=\"red\">-ą</td></tr>\n<tr><td class=\"lbl\">Neut.</td><td>-o</td><td>unchanged</td><td>-e</td><td class=\"red\">unchanged</td></tr></table></div>\n<p><b>Masc.:</b> dobry dom → dobry dom · wysoki brat → wysok<span class=\"red\">iego</span> brat<span class=\"red\">a</span> · smutny tata → smutn<span class=\"red\">ego</span> tat<span class=\"red\">ę</span><br>\n<b>Fem.:</b> ładna ciocia → ładn<span class=\"red\">ą</span> cioci<span class=\"red\">ę</span> &nbsp;·&nbsp; <b>Neut.:</b> nowe auto → nowe auto · dobre dziecko → dobr<span class=\"red\">ego</span> dzie<span class=\"red\">ciaka</span></p>\n<p class=\"note\">The adjective copies the noun's gender and animacy. Note the last example switches to <b>dzieciak</b> (colloquial masc. for \"kid\"), which is why it takes the animate masculine ending — plain neuter <i>dziecko</i> would stay <i>dobre dziecko</i>.</p>\n</div>",
          "<div class=\"panel\"><h3>lubić — to like</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Sing.</th><th></th><th>Plural</th><th></th></tr>\n<tr><td class=\"lbl\">ja</td><td>lubi<span class=\"red\">ę</span></td><td class=\"lbl\">my</td><td>lubi<span class=\"red\">my</span></td><td></td></tr>\n<tr><td class=\"lbl\">ty</td><td>lubi<span class=\"red\">sz</span></td><td class=\"lbl\">wy</td><td>lubi<span class=\"red\">cie</span></td><td></td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td>lubi</td><td class=\"lbl\">oni/one</td><td>lubi<span class=\"red\">ą</span></td><td></td></tr></table></div>\n<p class=\"note\">lubić + noun in the <b>accusative</b></p>\n<div class=\"ex\">Co lubisz? — <span class=\"red\">Lubię nowy dom.</span><br>Co on/ona lubi? — <span class=\"red\">On/Ona lubi czarnego kota.</span> <span class=\"en\">(czarny kot = black cat)</span><br>Co lubicie? — <span class=\"red\">Lubimy kawę z mlekiem.</span><br><span class=\"red\">Ja lubię kawę z mlekiem, a ona lubi czarną herbatę z cytryną.</span></div>\n</div>",
          "<div class=\"panel\"><h3>Kogo lubisz? — possessives in the accusative</h3>\n<p class=\"note\">Kto → accusative <b>Kogo</b> (whom)</p>\n<div class=\"tblwrap\"><table><tr><th></th><th>ja</th><th>ty</th><th>on/ono</th><th>ona</th></tr>\n<tr><td class=\"lbl\">Masc. anim.</td><td>mój → <span class=\"red\">mojego</span></td><td>twój → <span class=\"red\">twojego</span></td><td>jego</td><td>jej</td></tr>\n<tr><td class=\"lbl\">Fem.</td><td>moja → <span class=\"red\">moją</span></td><td>twoja → <span class=\"red\">twoją</span></td><td>jego</td><td>jej</td></tr>\n<tr><td class=\"lbl\">Neut.</td><td>moje</td><td>twoje</td><td>jego</td><td>jej</td></tr></table></div>\n<div class=\"tblwrap\"><table><tr><th></th><th>my</th><th>wy</th><th>oni/one</th></tr>\n<tr><td class=\"lbl\">Masc. anim.</td><td>nasz → <span class=\"red\">naszego</span></td><td>wasz → <span class=\"red\">waszego</span></td><td>ich</td></tr>\n<tr><td class=\"lbl\">Fem.</td><td>nasza → <span class=\"red\">naszą</span></td><td>wasza → <span class=\"red\">waszą</span></td><td>ich</td></tr>\n<tr><td class=\"lbl\">Neut.</td><td>nasze</td><td>wasze</td><td>ich</td></tr></table></div>\n<p class=\"note\">Neuter (and inanimate masc.) possessives keep the nominative form: moje / twoje / nasze / wasze. jego, jej, ich never change.</p>\n<div class=\"ex\"><span class=\"red\">Lubię twoją siostrę.</span> <span class=\"en\">(I like your sister.)</span><br><span class=\"red\">Ona lubi naszego brata.</span><br>Wasz syn jest bardzo przystojny. — <span class=\"red\">Dziękuję, bo on ma przystojnego ojca.</span> <span class=\"en\">(ojciec → ojca)</span></div>\n</div>",
          "<div class=\"panel full\"><h3>interesować się — to be interested in (+ instrumental)</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Sing.</th><th></th><th>Plural</th><th></th></tr>\n<tr><td class=\"lbl\">ja</td><td>interesuj<span class=\"red\">ę</span></td><td class=\"lbl\">my</td><td>interesuje<span class=\"red\">my</span></td><td></td></tr>\n<tr><td class=\"lbl\">ty</td><td>interesuje<span class=\"red\">sz</span></td><td class=\"lbl\">wy</td><td>interesuje<span class=\"red\">cie</span></td><td></td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td>interesuje</td><td class=\"lbl\">oni/one</td><td>interesuj<span class=\"red\">ą</span></td><td></td></tr></table></div>\n<div class=\"tblwrap\"><table><tr><th>Gender</th><th>Nom. noun</th><th>Instr. noun</th><th>Instr. adj.</th></tr>\n<tr><td class=\"lbl\">Masc.</td><td>hard consonant</td><td class=\"red\">-em (k, g → -iem)</td><td class=\"red\">-ym (k, g → -im)</td></tr>\n<tr><td class=\"lbl\">Masc. -a ending</td><td>-a</td><td class=\"red\">-ą</td><td class=\"red\">-ym (k, g → -im)</td></tr>\n<tr><td class=\"lbl\">Fem.</td><td>-a</td><td class=\"red\">-ą</td><td class=\"red\">-ą</td></tr>\n<tr><td class=\"lbl\">Neut.</td><td>-o</td><td>same as masc.</td><td>same as masc.</td></tr></table></div>\n<div class=\"ex\"><b>Czym się interesujesz?</b> <span class=\"en\">(What are you interested in?)</span> &nbsp;·&nbsp; <b>Kim się interesujesz?</b> <span class=\"en\">(Who are you interested in?)</span></div>\n<p class=\"note\">Contrast: lubić takes the accusative, interesować się takes the instrumental — Lubię jazz. vs. Interesuję się jazzem.</p>\n</div>",
          "<div class=\"panel full\"><h3>Accusative vs. instrumental — side by side</h3>\n<div class=\"tblwrap\"><table><tr><th>Gender</th><th>Nominative</th><th>Accusative (lubić)</th><th>Instrumental (interesować się)</th></tr>\n<tr><td class=\"lbl\">Masc. inanimate</td><td>dobry dom</td><td>dobry dom</td><td>dobr<span class=\"red\">ym</span> dom<span class=\"red\">em</span></td></tr>\n<tr><td class=\"lbl\">Masc. animate</td><td>wysoki brat</td><td>wysok<span class=\"red\">iego</span> brat<span class=\"red\">a</span></td><td>wysok<span class=\"red\">im</span> brat<span class=\"red\">em</span></td></tr>\n<tr><td class=\"lbl\">Masc. -a ending</td><td>smutny tata</td><td>smutn<span class=\"red\">ego</span> tat<span class=\"red\">ę</span></td><td>smutn<span class=\"red\">ym</span> tat<span class=\"red\">ą</span></td></tr>\n<tr><td class=\"lbl\">Fem.</td><td>ładna ciocia</td><td>ładn<span class=\"red\">ą</span> cioci<span class=\"red\">ę</span></td><td>ładn<span class=\"red\">ą</span> cioci<span class=\"red\">ą</span></td></tr>\n<tr><td class=\"lbl\">Neut.</td><td>nowe auto</td><td>nowe auto</td><td>now<span class=\"red\">ym</span> aut<span class=\"red\">em</span></td></tr>\n<tr><td class=\"lbl\">Neut. (colloq.)</td><td>dobre dziecko</td><td>dobr<span class=\"red\">ego</span> dzie<span class=\"red\">ciaka</span></td><td>dobr<span class=\"red\">ym</span> dzie<span class=\"red\">ckiem</span></td></tr></table></div>\n<p class=\"note\">Feminine is the tricky one: the adjective is <b>-ą</b> in both cases, so only the noun ending tells them apart — <b>-ę</b> accusative vs. <b>-ą</b> instrumental.</p>\n</div>",
          "<div class=\"panel full\"><h3>Practice — the same 15 words in both cases</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Nominative</th><th>On lubi… (acc.)</th><th>Ona interesuje się… (instr.)</th></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"ogrodnictwo, ogrodnictwem\" aria-label=\"Play ogrodnictwo\">🔊</button></td><td>ogrodnictwo <span class=\"en\">(gardening)</span></td><td>ogrodnictwo</td><td>ogrodnictw<span class=\"red\">em</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"malarstwo, malarstwem\" aria-label=\"Play malarstwo\">🔊</button></td><td>malarstwo <span class=\"en\">(painting)</span></td><td>malarstwo</td><td>malarstw<span class=\"red\">em</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"bilard, bilardem\" aria-label=\"Play bilard\">🔊</button></td><td>bilard <span class=\"en\">(billiards)</span></td><td>bilard</td><td>bilard<span class=\"red\">em</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"koszykówka, koszykówkę, koszykówką\" aria-label=\"Play koszykówka\">🔊</button></td><td>koszykówka <span class=\"en\">(basketball)</span></td><td>koszykówk<span class=\"red\">ę</span></td><td>koszykówk<span class=\"red\">ą</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"archeologia, archeologię, archeologią\" aria-label=\"Play archeologia\">🔊</button></td><td>archeologia <span class=\"en\">(archaeology)</span></td><td>archeologi<span class=\"red\">ę</span></td><td>archeologi<span class=\"red\">ą</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"socjologia, socjologię, socjologią\" aria-label=\"Play socjologia\">🔊</button></td><td>socjologia <span class=\"en\">(sociology)</span></td><td>socjologi<span class=\"red\">ę</span></td><td>socjologi<span class=\"red\">ą</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"boks, boksem\" aria-label=\"Play boks\">🔊</button></td><td>boks <span class=\"en\">(boxing)</span></td><td>boks</td><td>boks<span class=\"red\">em</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"Szekspir, Szekspira, Szekspirem\" aria-label=\"Play Szekspir\">🔊</button></td><td>Szekspir <span class=\"en\">(Shakespeare)</span></td><td>Szekspir<span class=\"red\">a</span></td><td>Szekspir<span class=\"red\">em</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"komunizm, komunizmem\" aria-label=\"Play komunizm\">🔊</button></td><td>komunizm <span class=\"en\">(communism)</span></td><td>komunizm</td><td>komunizm<span class=\"red\">em</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"nurkowanie, nurkowaniem\" aria-label=\"Play nurkowanie\">🔊</button></td><td>nurkowanie <span class=\"en\">(diving)</span></td><td>nurkowanie</td><td>nurkowani<span class=\"red\">em</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"fotografowanie, fotografowaniem\" aria-label=\"Play fotografowanie\">🔊</button></td><td>fotografowanie <span class=\"en\">(photography)</span></td><td>fotografowanie</td><td>fotografowani<span class=\"red\">em</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"Beckett, Becketta, Beckettem\" aria-label=\"Play Beckett\">🔊</button></td><td>Beckett</td><td>Beckett<span class=\"red\">a</span></td><td>Beckett<span class=\"red\">em</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"reklama, reklamę, reklamą\" aria-label=\"Play reklama\">🔊</button></td><td>reklama <span class=\"en\">(advertising)</span></td><td>reklam<span class=\"red\">ę</span></td><td>reklam<span class=\"red\">ą</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"siatkówka, siatkówkę, siatkówką\" aria-label=\"Play siatkówka\">🔊</button></td><td>siatkówka <span class=\"en\">(volleyball)</span></td><td>siatkówk<span class=\"red\">ę</span></td><td>siatkówk<span class=\"red\">ą</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"hipika, hipikę, hipiką\" aria-label=\"Play hipika\">🔊</button></td><td>hipika <span class=\"en\">(horse riding)</span></td><td>hipik<span class=\"red\">ę</span></td><td>hipik<span class=\"red\">ą</span></td></tr></table></div>\n<p class=\"note\">Click 🔊 to hear the forms read in Polish. People's names decline too: Szekspir → Szekspira (animate masc.), Beckett → Becketta. Neuter words in -o and -nie, and inanimate masc. words, don't change in the accusative at all.</p>\n</div>",
          "<div class=\"panel full\"><h3>Reading — Co lubisz? Czym się interesujesz?</h3>\n<p style=\"font-size:13px\">Li Yundi jest muzykiem. Interesuje się muzyką klasyczną i turystyką. On bardzo lubi stare kino.<br>\nIzumi jest studentką. Lubi sport ekstremalny: wspinaczkę. Interesuje się jazzem i pływaniem. Ona lubi czekoladę.<br>\nEla jest informatykiem. Interesuje się reklamą i sportem. Lubi taniec. Lubi geografię i historię.</p>\n<p><b>Exercise:</b> put the nouns and adjectives back into the nominative</p>\n<div class=\"tblwrap\"><table><tr><th>Person</th><th>Nominative forms</th></tr>\n<tr><td class=\"lbl\">Li Yundi</td><td class=\"red\">muzyka klasyczna, turystyka, stare kino</td></tr>\n<tr><td class=\"lbl\">Izumi</td><td class=\"red\">sport ekstremalny, wspinaczka, jazz, pływanie, czekolada</td></tr>\n<tr><td class=\"lbl\">Ela</td><td class=\"red\">informatyk, reklama, sport, taniec, geografia, historia</td></tr></table></div>\n</div>"
        ],
        "vocab": [
          {
            "category": "Core words",
            "items": [
              {
                "pl": "lubić",
                "en": "to like (+ accusative)"
              },
              {
                "pl": "interesować się",
                "en": "to be interested in (+ instrumental)"
              },
              {
                "pl": "kogo",
                "en": "whom (accusative of kto)"
              },
              {
                "pl": "czym",
                "en": "what (instrumental)"
              },
              {
                "pl": "bardzo",
                "en": "very / a lot"
              }
            ]
          },
          {
            "category": "Interests & hobbies",
            "items": [
              {
                "pl": "muzyka klasyczna",
                "en": "classical music"
              },
              {
                "pl": "turystyka",
                "en": "tourism / travel"
              },
              {
                "pl": "kino",
                "en": "cinema"
              },
              {
                "pl": "sport",
                "en": "sport"
              },
              {
                "pl": "sport ekstremalny",
                "en": "extreme sport"
              },
              {
                "pl": "wspinaczka",
                "en": "rock climbing"
              },
              {
                "pl": "pływanie",
                "en": "swimming"
              },
              {
                "pl": "jazz",
                "en": "jazz"
              },
              {
                "pl": "taniec",
                "en": "dance"
              },
              {
                "pl": "reklama",
                "en": "advertising"
              },
              {
                "pl": "geografia",
                "en": "geography"
              },
              {
                "pl": "historia",
                "en": "history"
              }
            ]
          },
          {
            "category": "More interests (review drill)",
            "items": [
              {
                "pl": "ogrodnictwo",
                "en": "gardening"
              },
              {
                "pl": "malarstwo",
                "en": "painting"
              },
              {
                "pl": "bilard",
                "en": "billiards"
              },
              {
                "pl": "koszykówka",
                "en": "basketball"
              },
              {
                "pl": "siatkówka",
                "en": "volleyball"
              },
              {
                "pl": "boks",
                "en": "boxing"
              },
              {
                "pl": "hipika",
                "en": "horse riding"
              },
              {
                "pl": "nurkowanie",
                "en": "diving"
              },
              {
                "pl": "fotografowanie",
                "en": "photography"
              },
              {
                "pl": "archeologia",
                "en": "archaeology"
              },
              {
                "pl": "socjologia",
                "en": "sociology"
              },
              {
                "pl": "komunizm",
                "en": "communism"
              }
            ]
          },
          {
            "category": "Other nouns",
            "items": [
              {
                "pl": "kot",
                "en": "cat"
              },
              {
                "pl": "cytryna",
                "en": "lemon"
              },
              {
                "pl": "czekolada",
                "en": "chocolate"
              },
              {
                "pl": "ciocia",
                "en": "aunt"
              },
              {
                "pl": "syn",
                "en": "son"
              },
              {
                "pl": "ojciec",
                "en": "father (acc. ojca)"
              },
              {
                "pl": "dziecko / dzieciak",
                "en": "child / kid (colloq.)"
              },
              {
                "pl": "informatyk",
                "en": "IT specialist"
              },
              {
                "pl": "muzyk",
                "en": "musician"
              }
            ]
          }
        ]
      }
    },
    {
      "number": 12,
      "title": "Co lubisz robić?",
      "subtitle": "What do you like to do?",
      "sections": {
        "grammar": [
          "<div class=\"panel full\"><h3>Hobbies — verbs (喜好——动词)</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Polish</th><th>English</th><th>中文</th><th>Base word</th></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"czytać książki\" aria-label=\"Play czytać książki\">🔊</button></td><td>czytać książki</td><td><span class=\"en\">to read books</span></td><td>阅读、读书</td><td><span class=\"en\">książka = book</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"malować\" aria-label=\"Play malować\">🔊</button></td><td>malować</td><td><span class=\"en\">to paint</span></td><td>绘画</td><td><span class=\"en\"></span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"oglądać filmy\" aria-label=\"Play oglądać filmy\">🔊</button></td><td>oglądać filmy</td><td><span class=\"en\">to watch films</span></td><td>看电影</td><td><span class=\"en\">film = film</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"grać na gitarze\" aria-label=\"Play grać na gitarze\">🔊</button></td><td>grać na gitarze</td><td><span class=\"en\">to play the guitar</span></td><td>弹吉他</td><td><span class=\"en\">gitara = guitar</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"rysować\" aria-label=\"Play rysować\">🔊</button></td><td>rysować</td><td><span class=\"en\">to draw</span></td><td>画图、设计</td><td><span class=\"en\"></span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"uprawiać sport\" aria-label=\"Play uprawiać sport\">🔊</button></td><td>uprawiać sport</td><td><span class=\"en\">to do sport</span></td><td>做运动</td><td><span class=\"en\"></span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"słuchać muzyki\" aria-label=\"Play słuchać muzyki\">🔊</button></td><td>słuchać muzyki</td><td><span class=\"en\">to listen to music</span></td><td>听音乐</td><td><span class=\"en\">muzyka = music</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"pływać\" aria-label=\"Play pływać\">🔊</button></td><td>pływać</td><td><span class=\"en\">to swim</span></td><td>游泳</td><td><span class=\"en\"></span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"biegać\" aria-label=\"Play biegać\">🔊</button></td><td>biegać</td><td><span class=\"en\">to run / jog</span></td><td>跑步</td><td><span class=\"en\"></span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"śpiewać\" aria-label=\"Play śpiewać\">🔊</button></td><td>śpiewać</td><td><span class=\"en\">to sing</span></td><td>唱歌</td><td><span class=\"en\"></span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"podróżować\" aria-label=\"Play podróżować\">🔊</button></td><td>podróżować</td><td><span class=\"en\">to travel</span></td><td>旅游</td><td><span class=\"en\"></span></td></tr></table></div>\n<p class=\"note\">Learn these as fixed phrases for now: <b>słuchać</b> takes the genitive (muzyka → muzyki), and <b>grać na</b> + instrument takes the locative (gitara → na gitarze). malować = paint (with paint) · rysować = draw (pencil/pen, also technical drawing).</p>\n</div>",
          "<div class=\"panel full\"><h3>Verb aspect — imperfective vs. perfective (未完成 / 完成动词)</h3>\n<p>Polish verbs come in two kinds. At the beginner level we only learn <b>imperfective</b> verbs and their forms.</p>\n<div class=\"tblwrap\"><table><tr><th>Aspect</th><th>Meaning</th><th>Present-tense form means…</th></tr>\n<tr><td class=\"lbl\">Imperfective (未完成动词)</td><td>ongoing, repeated or habitual action — focus on the <b>process</b></td><td>present: \"I read / I am reading\" (has past and future forms too)</td></tr>\n<tr><td class=\"lbl\">Perfective (完成动词)</td><td>a completed, one-off action — focus on the <b>result</b></td><td class=\"red\">future: \"I will (finish)…\" — no real present tense; has a past form</td></tr></table></div>\n<div class=\"ex\"><span class=\"red\">Czytam książkę.</span> <span class=\"en\">(I'm reading the book — the process.)</span><br><span class=\"red\">Przeczytam książkę.</span> <span class=\"en\">(I will finish reading the book — the result.)</span></div>\n<p class=\"note\">我在读这本书，强调读书的过程 · 我将要读完这本书，强调读书的结果。</p>\n</div>",
          "<div class=\"panel full\"><h3>Present tense, group 1: -ować → -uję</h3>\n<p class=\"note\">Verbs ending in <b>-ować</b> drop -owa- and take -uję, -ujesz, … -ują (ja, ty, oni/one).</p>\n<div class=\"tblwrap\"><table class=\"conj\"><tr><th></th><th>malować</th><th>rysować</th><th>podróżować</th></tr>\n<tr><td class=\"lbl\">ja</td><td>mal<span class=\"red\">uję</span></td><td>rys<span class=\"red\">uję</span></td><td>podróż<span class=\"red\">uję</span></td></tr>\n<tr><td class=\"lbl\">ty</td><td>mal<span class=\"red\">ujesz</span></td><td>rys<span class=\"red\">ujesz</span></td><td>podróż<span class=\"red\">ujesz</span></td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td>mal<span class=\"red\">uje</span></td><td>rys<span class=\"red\">uje</span></td><td>podróż<span class=\"red\">uje</span></td></tr>\n<tr><td class=\"lbl\">my</td><td>mal<span class=\"red\">ujemy</span></td><td>rys<span class=\"red\">ujemy</span></td><td>podróż<span class=\"red\">ujemy</span></td></tr>\n<tr><td class=\"lbl\">wy</td><td>mal<span class=\"red\">ujecie</span></td><td>rys<span class=\"red\">ujecie</span></td><td>podróż<span class=\"red\">ujecie</span></td></tr>\n<tr><td class=\"lbl\">oni/one</td><td>mal<span class=\"red\">ują</span></td><td>rys<span class=\"red\">ują</span></td><td>podróż<span class=\"red\">ują</span></td></tr></table></div>\n<p class=\"note\">Same pattern you saw in ch.11: interesować się → interesuję się. Click 🔊 in a column header to hear the whole verb.</p>\n</div>",
          "<div class=\"panel full\"><h3>Present tense, group 2: -ać → -am</h3>\n<p class=\"note\">Verbs ending in <b>-ać</b> drop -ć and take -am, -asz, -a, -amy, -acie, -ają. Also in this group: oglądać (oglądam), pływać (pływam).</p>\n<div class=\"tblwrap\"><table class=\"conj\"><tr><th></th><th>biegać</th><th>czytać</th><th>śpiewać</th><th>grać</th><th>słuchać</th><th>uprawiać</th></tr>\n<tr><td class=\"lbl\">ja</td><td>bieg<span class=\"red\">am</span></td><td>czyt<span class=\"red\">am</span></td><td>śpiew<span class=\"red\">am</span></td><td>gr<span class=\"red\">am</span></td><td>słuch<span class=\"red\">am</span></td><td>uprawi<span class=\"red\">am</span></td></tr>\n<tr><td class=\"lbl\">ty</td><td>bieg<span class=\"red\">asz</span></td><td>czyt<span class=\"red\">asz</span></td><td>śpiew<span class=\"red\">asz</span></td><td>gr<span class=\"red\">asz</span></td><td>słuch<span class=\"red\">asz</span></td><td>uprawi<span class=\"red\">asz</span></td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td>bieg<span class=\"red\">a</span></td><td>czyt<span class=\"red\">a</span></td><td>śpiew<span class=\"red\">a</span></td><td>gr<span class=\"red\">a</span></td><td>słuch<span class=\"red\">a</span></td><td>uprawi<span class=\"red\">a</span></td></tr>\n<tr><td class=\"lbl\">my</td><td>bieg<span class=\"red\">amy</span></td><td>czyt<span class=\"red\">amy</span></td><td>śpiew<span class=\"red\">amy</span></td><td>gr<span class=\"red\">amy</span></td><td>słuch<span class=\"red\">amy</span></td><td>uprawi<span class=\"red\">amy</span></td></tr>\n<tr><td class=\"lbl\">wy</td><td>bieg<span class=\"red\">acie</span></td><td>czyt<span class=\"red\">acie</span></td><td>śpiew<span class=\"red\">acie</span></td><td>gr<span class=\"red\">acie</span></td><td>słuch<span class=\"red\">acie</span></td><td>uprawi<span class=\"red\">acie</span></td></tr>\n<tr><td class=\"lbl\">oni/one</td><td>bieg<span class=\"red\">ają</span></td><td>czyt<span class=\"red\">ają</span></td><td>śpiew<span class=\"red\">ają</span></td><td>gr<span class=\"red\">ają</span></td><td>słuch<span class=\"red\">ają</span></td><td>uprawi<span class=\"red\">ają</span></td></tr></table></div>\n</div>",
          "<div class=\"panel\"><h3>lubić + noun or + infinitive</h3>\n<p class=\"note\">1. <b>lubić + accusative</b> (ch.11): Lubię kawę.<br>2. <b>lubić + infinitive</b> (动词原型): Lubię biegać.</p>\n<div class=\"ex\">Co lubisz robić? <span class=\"en\">(What do you like to do?)</span><br><span class=\"red\">Lubię biegać i pływać.</span><br>Co on lubi robić?<br><span class=\"red\">On lubi słuchać muzyki.</span><br>Co lubi robić twoja siostra?<br><span class=\"red\">Ona lubi malować.</span></div>\n<p class=\"note\">Only lubić changes for the person — the second verb stays in the infinitive.</p>\n</div>",
          "<div class=\"panel\"><h3>Translation practice (翻译)</h3>\n<p>我是Zofia。我喜欢音乐和读书。这是我的兄弟，他是学生。他对运动感兴趣，喜欢游泳和跑步。</p>\n<div class=\"ex\"><span class=\"red\">Jestem Zofia.</span><br><span class=\"red\">Lubię muzykę i czytać książki.</span><br><span class=\"red\">To jest mój brat, on jest studentem.</span><br><span class=\"red\">Interesuje się sportem, lubi pływać i biegać.</span></div>\n<p class=\"note\">The slide writes \"Interesuję się\", but the subject is the brother (on), so it should be <b>interesuje</b> się. muzykę = accusative (lubić + noun), czytać = infinitive (lubić + verb); sportem = instrumental (interesować się).</p>\n</div>"
        ],
        "vocab": [
          {
            "category": "Core words",
            "items": [
              {
                "pl": "robić",
                "en": "to do / make"
              },
              {
                "pl": "Co lubisz robić?",
                "en": "What do you like to do?"
              },
              {
                "pl": "hobby",
                "en": "hobby"
              }
            ]
          },
          {
            "category": "Hobbies (verbs)",
            "items": [
              {
                "pl": "czytać książki",
                "en": "to read books"
              },
              {
                "pl": "malować",
                "en": "to paint"
              },
              {
                "pl": "oglądać filmy",
                "en": "to watch films"
              },
              {
                "pl": "grać na gitarze",
                "en": "to play the guitar"
              },
              {
                "pl": "rysować",
                "en": "to draw"
              },
              {
                "pl": "uprawiać sport",
                "en": "to do sport"
              },
              {
                "pl": "słuchać muzyki",
                "en": "to listen to music"
              },
              {
                "pl": "pływać",
                "en": "to swim"
              },
              {
                "pl": "biegać",
                "en": "to run / jog"
              },
              {
                "pl": "śpiewać",
                "en": "to sing"
              },
              {
                "pl": "podróżować",
                "en": "to travel"
              }
            ]
          },
          {
            "category": "Nouns",
            "items": [
              {
                "pl": "książka",
                "en": "book"
              },
              {
                "pl": "film",
                "en": "film"
              },
              {
                "pl": "gitara",
                "en": "guitar"
              },
              {
                "pl": "muzyka",
                "en": "music"
              }
            ]
          },
          {
            "category": "Aspect pair",
            "items": [
              {
                "pl": "czytać",
                "en": "to read (imperfective — process)"
              },
              {
                "pl": "przeczytać",
                "en": "to read through / finish reading (perfective — result)"
              }
            ]
          }
        ]
      }
    },
    {
      "number": 13,
      "title": "Co robisz?",
      "subtitle": "What are you doing?",
      "sections": {
        "grammar": [
          "<div class=\"panel full\"><h3>Review: -ać verbs (-am, -asz, -a, -amy, -acie, -ają)</h3>\n<div class=\"tblwrap\"><table class=\"conj\"><tr><th></th><th>czytać</th><th>oglądać</th><th>wyglądać</th></tr>\n<tr><td class=\"lbl\">ja</td><td>czyt<span class=\"red\">am</span></td><td>ogląd<span class=\"red\">am</span></td><td>wygląd<span class=\"red\">am</span></td></tr>\n<tr><td class=\"lbl\">ty</td><td>czyt<span class=\"red\">asz</span></td><td>ogląd<span class=\"red\">asz</span></td><td>wygląd<span class=\"red\">asz</span></td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td>czyt<span class=\"red\">a</span></td><td>ogląd<span class=\"red\">a</span></td><td>wygląd<span class=\"red\">a</span></td></tr>\n<tr><td class=\"lbl\">my</td><td>czyt<span class=\"red\">amy</span></td><td>ogląd<span class=\"red\">amy</span></td><td>wygląd<span class=\"red\">amy</span></td></tr>\n<tr><td class=\"lbl\">wy</td><td>czyt<span class=\"red\">acie</span></td><td>ogląd<span class=\"red\">acie</span></td><td>wygląd<span class=\"red\">acie</span></td></tr>\n<tr><td class=\"lbl\">oni/one</td><td>czyt<span class=\"red\">ają</span></td><td>ogląd<span class=\"red\">ają</span></td><td>wygląd<span class=\"red\">ają</span></td></tr></table></div>\n</div>",
          "<div class=\"panel\"><h3>czytać vs. oglądać</h3>\n<p class=\"note\"><b>czytać</b> = to read (things with words: books, newspapers) · 阅读，读，看（书、报纸——有字）</p>\n<div class=\"ex\"><span class=\"red\">Lubię czytać książki.</span><br><span class=\"red\">On czyta książkę.</span></div>\n<p class=\"note\"><b>oglądać</b> = to watch / look at (no words: TV, photos, films) · 看，收看（电视、照片——没有字）</p>\n<div class=\"ex\"><span class=\"red\">Lubię oglądać filmy.</span><br><span class=\"red\">Ona ogląda film.</span></div>\n</div>",
          "<div class=\"panel\"><h3>wyglądać — to look (like)</h3>\n<p class=\"note\">wyglądać = how a person or thing looks · 看起来（人/物）</p>\n<div class=\"ex\"><span class=\"red\">Lubię, jak wyglądasz.</span> <span class=\"en\">(I like how you look.)</span><br><span class=\"red\">Wyglądasz pięknie.</span> <span class=\"en\">(You look beautiful.)</span></div>\n<p class=\"note\">wyglądać + adverb: piękny (beautiful, adj.) → pięknie (beautifully, adv.).</p>\n</div>",
          "<div class=\"panel full\"><h3>Study tip: build your own sentences (学以致用，融会贯通，温故知新)</h3>\n<p>Polish grammar is complex but mostly regular. Once you know some words, combine them with the grammar you've learned. New words <b>czytać</b> + <b>książka</b> → what can you say?</p>\n<div class=\"tblwrap\"><table><tr><th>Question</th><th>Answer</th></tr>\n<tr><td>Co lubisz czytać? <span class=\"en\">(What do you like to read?)</span></td><td>Lubię czytać książki.</td></tr>\n<tr><td>Co czytasz? <span class=\"en\">(What are you reading?)</span></td><td>Czytam książkę.</td></tr>\n<tr><td>Jaką książkę czytasz? <span class=\"en\">(What book are you reading?)</span></td><td>Czytam książkę biograficzną. <span class=\"en\">(a biography)</span></td></tr></table></div>\n<p class=\"note\"><b>Jaki / jaka / jakie</b> = what kind of (agrees like an adjective): Jaki on jest? · Jaka ona jest? · Jakie ono jest?<br>Accusative: jaki/<b>jakiego</b> (masc. inanim./anim.) · <b>jaką</b> (fem.) · jakie (neut.) — so <i>książka</i> (fem.) → <b>Jaką</b> książkę? (The slide has a typo \"księżkę\".)</p>\n<div class=\"ex\">思考：你喜欢看什么书？我喜欢看生物书。<br><span class=\"red\">Jakie książki lubisz czytać?</span><br><span class=\"red\">Lubię czytać książki biologiczne.</span></div>\n<p class=\"note\">Suggested answer. lubić czytać + plural accusative: książki (fem. plural looks like the nominative).</p>\n</div>",
          "<div class=\"panel full\"><h3>Study tip: one root, many words — czytać</h3>\n<p class=\"note\">Like English, Polish builds longer words from a basic one with prefixes and suffixes.</p>\n<div class=\"tblwrap\"><table><tr><th></th><th>Word</th><th>Meaning</th></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"czytać\" aria-label=\"Play czytać\">🔊</button></td><td>czytać</td><td>to read — imperfective, ongoing/habitual</td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"poczytać\" aria-label=\"Play poczytać\">🔊</button></td><td><span class=\"red\">po</span>czytać</td><td>perfective; <b>po-</b> = a bit, for a while (完成一点)</td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"przeczytać\" aria-label=\"Play przeczytać\">🔊</button></td><td><span class=\"red\">prze</span>czytać</td><td>perfective; <b>prze-</b> ≈ English over-/re-: through to the end (完成、结束)</td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"czytany\" aria-label=\"Play czytany\">🔊</button></td><td>czyta<span class=\"red\">ny</span></td><td>read (passive participle, \"being read\")</td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"oczytany\" aria-label=\"Play oczytany\">🔊</button></td><td><span class=\"red\">o</span>czyta<span class=\"red\">ny</span></td><td>well-read</td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"czytanie\" aria-label=\"Play czytanie\">🔊</button></td><td>czyta<span class=\"red\">nie</span></td><td>reading (the noun)</td></tr></table></div>\n<div class=\"ex\"><span class=\"red\">Bardzo lubię czytać książki.</span> <span class=\"en\">(I really like reading books — a long-term habit.)</span><br><span class=\"red\">Idę poczytać tę książkę.</span> <span class=\"en\">(I'm going to read some of this book.)</span><br><span class=\"red\">Przeczytam tę książkę.</span> <span class=\"en\">(I will read this book to the end.)</span><br><span class=\"red\">Książka jest czytana przez Pawła.</span> <span class=\"en\">(The book is being read by Paweł.)</span><br><span class=\"red\">Bardzo dużo czytam — jestem oczytany.</span> <span class=\"en\">(I read a lot — I'm well-read.)</span><br><span class=\"red\">Lubię czytanie.</span> <span class=\"en\">(= Lubię czytać. I like reading.)</span></div>\n<p class=\"note\">this: ten, ta, to → accusative ten/tego (masc. inanim./anim.), tę (fem.; colloquially tą), to (neut.).</p>\n</div>",
          "<div class=\"panel full\"><h3>-ić / -yć verbs: -(i)ę, -i/ysz, -i/y, -i/ymy, -i/ycie, -(i)ą</h3>\n<div class=\"tblwrap\"><table class=\"conj\"><tr><th></th><th>lubić</th><th>robić</th><th>uczyć (się)</th></tr>\n<tr><td class=\"lbl\">ja</td><td>lubi<span class=\"red\">ę</span></td><td>robi<span class=\"red\">ę</span></td><td>ucz<span class=\"red\">ę</span> (się)</td></tr>\n<tr><td class=\"lbl\">ty</td><td>lubi<span class=\"red\">sz</span></td><td>robi<span class=\"red\">sz</span></td><td>ucz<span class=\"red\">ysz</span> (się)</td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td>lubi<span class=\"red\"></span></td><td>robi<span class=\"red\"></span></td><td>ucz<span class=\"red\">y</span> (się)</td></tr>\n<tr><td class=\"lbl\">my</td><td>lubi<span class=\"red\">my</span></td><td>robi<span class=\"red\">my</span></td><td>ucz<span class=\"red\">ymy</span> (się)</td></tr>\n<tr><td class=\"lbl\">wy</td><td>lubi<span class=\"red\">cie</span></td><td>robi<span class=\"red\">cie</span></td><td>ucz<span class=\"red\">ycie</span> (się)</td></tr>\n<tr><td class=\"lbl\">oni/one</td><td>lubi<span class=\"red\">ą</span></td><td>robi<span class=\"red\">ą</span></td><td>ucz<span class=\"red\">ą</span> (się)</td></tr></table></div>\n<div class=\"ex\">Co lubisz? — <span class=\"red\">Lubię czytanie.</span><br>Co lubisz robić? — <span class=\"red\">Lubię się uczyć.</span><br>Co robisz? — <span class=\"red\">Uczę się.</span> <span class=\"en\">(I'm studying.)</span></div>\n<p class=\"note\">uczyć = to teach (教) · uczyć się = to teach oneself → to learn, study (学习). After -i- in the stem (lubić, robić) the endings are -ę/-ą; after -cz- (uczyć) the -y- shows up instead of -i-.</p>\n</div>",
          "<div class=\"panel full\"><h3>More -ić verbs: mówić, umówić, zamówić, płacić</h3>\n<div class=\"tblwrap\"><table class=\"conj\"><tr><th></th><th>mówić</th><th>umówić</th><th>zamówić</th><th>płacić</th></tr>\n<tr><td class=\"lbl\">ja</td><td>mówi<span class=\"red\">ę</span></td><td>umówi<span class=\"red\">ę</span></td><td>zamówi<span class=\"red\">ę</span></td><td>płac<span class=\"red\">ę</span></td></tr>\n<tr><td class=\"lbl\">ty</td><td>mówi<span class=\"red\">sz</span></td><td>umówi<span class=\"red\">sz</span></td><td>zamówi<span class=\"red\">sz</span></td><td>płac<span class=\"red\">isz</span></td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td>mówi<span class=\"red\"></span></td><td>umówi<span class=\"red\"></span></td><td>zamówi<span class=\"red\"></span></td><td>płac<span class=\"red\">i</span></td></tr>\n<tr><td class=\"lbl\">my</td><td>mówi<span class=\"red\">my</span></td><td>umówi<span class=\"red\">my</span></td><td>zamówi<span class=\"red\">my</span></td><td>płac<span class=\"red\">imy</span></td></tr>\n<tr><td class=\"lbl\">wy</td><td>mówi<span class=\"red\">cie</span></td><td>umówi<span class=\"red\">cie</span></td><td>zamówi<span class=\"red\">cie</span></td><td>płac<span class=\"red\">icie</span></td></tr>\n<tr><td class=\"lbl\">oni/one</td><td>mówi<span class=\"red\">ą</span></td><td>umówi<span class=\"red\">ą</span></td><td>zamówi<span class=\"red\">ą</span></td><td>płac<span class=\"red\">ą</span></td></tr></table></div>\n<div class=\"ex\"><b>mówić</b> — to speak, say (说)<br><span class=\"red\">On mówi, że lubi czytać.</span> <span class=\"en\">(He says that he likes reading.)</span><br><b>umówić się</b> — to make an appointment (预约)<br><span class=\"red\">Umówię się na wizytę.</span> <span class=\"en\">(I'll make an appointment. wizyta = visit, 拜访)</span><br><b>zamówić</b> — to order (订购)<br><span class=\"red\">Zamówię taksówkę.</span> <span class=\"en\">(I'll order a taxi. taksówka = taxi, 出租车)</span></div>\n<p class=\"note\">umówić and zamówić are <b>perfective</b> (prefix u- / za- on mówić), so these \"present\" forms actually mean the future — umówię się = I will make an appointment (see the aspect panel in ch.12). płacić: c + i → <b>płacę, płacą</b> (no -i- before -ę/-ą; the slide's \"płacię / płacią\" is a typo).</p>\n</div>"
        ],
        "vocab": [
          {
            "category": "Core words",
            "items": [
              {
                "pl": "Co robisz?",
                "en": "What are you doing?"
              },
              {
                "pl": "jaki / jaka / jakie",
                "en": "what kind of (m. / f. / n.)"
              },
              {
                "pl": "ten / ta / to",
                "en": "this (m. / f. / n.)"
              },
              {
                "pl": "że",
                "en": "that (conjunction)"
              }
            ]
          },
          {
            "category": "Verbs",
            "items": [
              {
                "pl": "czytać",
                "en": "to read (things with words)"
              },
              {
                "pl": "oglądać",
                "en": "to watch (TV, films, photos)"
              },
              {
                "pl": "wyglądać",
                "en": "to look (appearance)"
              },
              {
                "pl": "poczytać",
                "en": "to read for a while (perf.)"
              },
              {
                "pl": "przeczytać",
                "en": "to read to the end (perf.)"
              },
              {
                "pl": "lubić",
                "en": "to like"
              },
              {
                "pl": "robić",
                "en": "to do / make"
              },
              {
                "pl": "uczyć",
                "en": "to teach"
              },
              {
                "pl": "uczyć się",
                "en": "to learn / study"
              },
              {
                "pl": "mówić",
                "en": "to speak / say"
              },
              {
                "pl": "umówić się",
                "en": "to make an appointment (perf.)"
              },
              {
                "pl": "zamówić",
                "en": "to order (perf.)"
              },
              {
                "pl": "płacić",
                "en": "to pay"
              }
            ]
          },
          {
            "category": "Word family: czytać",
            "items": [
              {
                "pl": "czytanie",
                "en": "reading (noun)"
              },
              {
                "pl": "czytany",
                "en": "read, being read (participle)"
              },
              {
                "pl": "oczytany",
                "en": "well-read"
              }
            ]
          },
          {
            "category": "Other words",
            "items": [
              {
                "pl": "książka biograficzna",
                "en": "biography (book)"
              },
              {
                "pl": "książka biologiczna",
                "en": "biology book"
              },
              {
                "pl": "gazeta",
                "en": "newspaper"
              },
              {
                "pl": "telewizja",
                "en": "television"
              },
              {
                "pl": "zdjęcie",
                "en": "photo"
              },
              {
                "pl": "piękny / pięknie",
                "en": "beautiful / beautifully"
              },
              {
                "pl": "wizyta",
                "en": "visit / appointment"
              },
              {
                "pl": "taksówka",
                "en": "taxi"
              },
              {
                "pl": "bardzo dużo",
                "en": "very much / a lot"
              }
            ]
          }
        ]
      }
    },
    {
      "number": 14,
      "title": "Co wiesz?",
      "subtitle": "What do you know?",
      "sections": {
        "grammar": [
          "<div class=\"panel full\"><h3>Review: -ić / -yć verbs — mówić, umówić, zamówić, płacić</h3>\n<p class=\"note\">Endings: -(i)ę, -i/ysz, -i/y, -i/ymy, -i/ycie, -(i)ą</p>\n<div class=\"tblwrap\"><table class=\"conj\"><tr><th></th><th>mówić</th><th>umówić</th><th>zamówić</th><th>płacić</th></tr>\n<tr><td class=\"lbl\">ja</td><td>mówi<span class=\"red\">ę</span></td><td>umówi<span class=\"red\">ę</span></td><td>zamówi<span class=\"red\">ę</span></td><td>płac<span class=\"red\">ę</span></td></tr>\n<tr><td class=\"lbl\">ty</td><td>mówi<span class=\"red\">sz</span></td><td>umówi<span class=\"red\">sz</span></td><td>zamówi<span class=\"red\">sz</span></td><td>płac<span class=\"red\">isz</span></td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td>mówi<span class=\"red\"></span></td><td>umówi<span class=\"red\"></span></td><td>zamówi<span class=\"red\"></span></td><td>płac<span class=\"red\">i</span></td></tr>\n<tr><td class=\"lbl\">my</td><td>mówi<span class=\"red\">my</span></td><td>umówi<span class=\"red\">my</span></td><td>zamówi<span class=\"red\">my</span></td><td>płac<span class=\"red\">imy</span></td></tr>\n<tr><td class=\"lbl\">wy</td><td>mówi<span class=\"red\">cie</span></td><td>umówi<span class=\"red\">cie</span></td><td>zamówi<span class=\"red\">cie</span></td><td>płac<span class=\"red\">icie</span></td></tr>\n<tr><td class=\"lbl\">oni/one</td><td>mówi<span class=\"red\">ą</span></td><td>umówi<span class=\"red\">ą</span></td><td>zamówi<span class=\"red\">ą</span></td><td>płac<span class=\"red\">ą</span></td></tr></table></div>\n<div class=\"ex\"><span class=\"red\">On mówi, że lubi czytać.</span> <span class=\"en\">(He says that he likes reading.)</span><br><span class=\"red\">Umówię się na wizytę.</span> <span class=\"en\">(I'll make an appointment.)</span><br><span class=\"red\">Zamówię taksówkę.</span> <span class=\"en\">(I'll order a taxi.)</span></div>\n<p class=\"note\"><b>płacić</b> = to pay / spend (money), settle (a bill) · 花（钱），付（款），结（账）. Note płacę / płacą — no -i- before -ę/-ą (ch.13).</p>\n</div>",
          "<div class=\"panel full\"><h3>Paying — płacić + accusative or instrumental</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Polish</th><th>English</th><th>中文</th></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"rachunek\" aria-label=\"Play rachunek\">🔊</button></td><td>rachunek</td><td><span class=\"en\">bill</span></td><td>账单</td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"gotówka\" aria-label=\"Play gotówka\">🔊</button></td><td>gotówka</td><td><span class=\"en\">cash</span></td><td>现金</td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"karta\" aria-label=\"Play karta\">🔊</button></td><td>karta</td><td><span class=\"en\">card</span></td><td>卡</td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"karta kredytowa\" aria-label=\"Play karta kredytowa\">🔊</button></td><td>karta kredytowa</td><td><span class=\"en\">credit card</span></td><td>信用卡</td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"karta debetowa\" aria-label=\"Play karta debetowa\">🔊</button></td><td>karta debetowa</td><td><span class=\"en\">debit card</span></td><td>借记卡</td></tr></table></div>\n<div class=\"tblwrap\"><table><tr><th>What you pay → accusative (biernik)</th><th>How you pay → instrumental (narzędnik)</th></tr>\n<tr><td>Płacę <span class=\"red\">rachunek</span>. <span class=\"en\">(I pay the bill.)</span></td><td>Płacę <span class=\"red\">kartą kredytową</span>. <span class=\"en\">(I pay by credit card.)</span></td></tr>\n<tr><td>Płacę <span class=\"red\">za kawę</span>. <span class=\"en\">(I pay for the coffee.)</span></td><td>Płacę <span class=\"red\">gotówką</span>. <span class=\"en\">(I pay in cash.)</span></td></tr></table></div>\n<div class=\"ex\">Płacę rachunek. <span class=\"en\">(我付账单。)</span><br>Płacę kartą kredytową. <span class=\"en\">(我用信用卡结账。)</span><br>Płacę gotówką. <span class=\"en\">(我用现金。)</span><br>Płaci pan kartą czy gotówką? <span class=\"en\">(Card or cash, sir?)</span></div>\n<p class=\"note\">Same idea as ch.10–11: the accusative marks the thing the action is done to, the instrumental marks the means (\"with / by\"). rachunek is masc. inanimate → unchanged; karta kredytowa → kart<b>ą</b> kredytow<b>ą</b>; gotówka → gotówk<b>ą</b>. \"Płacę za kawę\" (za + acc. = pay <i>for</i>) and \"Płaci pan… czy…?\" are extra examples, not on the slide.</p>\n</div>",
          "<div class=\"panel full\"><h3>-eć verbs (and jeść): -em, -esz, -e, -emy, -ecie, -eją / -edzą</h3>\n<div class=\"tblwrap\"><table class=\"conj\"><tr><th></th><th>umieć</th><th>wiedzieć</th><th>jeść</th><th>rozumieć</th></tr>\n<tr><td class=\"lbl\">ja</td><td>umi<span class=\"red\">em</span></td><td>wi<span class=\"red\">em</span></td><td>j<span class=\"red\">em</span></td><td>rozumi<span class=\"red\">em</span></td></tr>\n<tr><td class=\"lbl\">ty</td><td>umi<span class=\"red\">esz</span></td><td>wi<span class=\"red\">esz</span></td><td>j<span class=\"red\">esz</span></td><td>rozumi<span class=\"red\">esz</span></td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td>umi<span class=\"red\">e</span></td><td>wi<span class=\"red\">e</span></td><td>j<span class=\"red\">e</span></td><td>rozumi<span class=\"red\">e</span></td></tr>\n<tr><td class=\"lbl\">my</td><td>umi<span class=\"red\">emy</span></td><td>wi<span class=\"red\">emy</span></td><td>j<span class=\"red\">emy</span></td><td>rozumi<span class=\"red\">emy</span></td></tr>\n<tr><td class=\"lbl\">wy</td><td>umi<span class=\"red\">ecie</span></td><td>wi<span class=\"red\">ecie</span></td><td>j<span class=\"red\">ecie</span></td><td>rozumi<span class=\"red\">ecie</span></td></tr>\n<tr><td class=\"lbl\">oni/one</td><td>umi<span class=\"red\">eją</span></td><td>wi<span class=\"red\">edzą</span></td><td>j<span class=\"red\">edzą</span></td><td>rozumi<span class=\"red\">eją</span></td></tr></table></div>\n<p class=\"note\"><b>umieć</b> = to know how, can (知道；会) · <b>rozumieć</b> = to understand (知道；明白) · <b>wiedzieć</b> = to know (a fact) (知道) · <b>jeść</b> = to eat (吃). wiedzieć and jeść are irregular: only oni/one changes to -dzą (wiedzą, jedzą).</p>\n<div class=\"ex\">Co jesz? Co ona je? <span class=\"en\">(What are you eating? What is she eating?)</span><br>Kto je? <span class=\"en\">(Who is eating?)</span><br>Co jesz? — <span class=\"red\">Jem banana.</span><br>Kto je banana? — <span class=\"red\">Ona je banana.</span></div>\n<p class=\"note\">banan (banana, 香蕉) is masculine and counts as <b>animate</b> (fruit &amp; veg do — ch.10), so the accusative adds -a: banan → banan<b>a</b>.</p>\n</div>",
          "<div class=\"panel full\"><h3>Do you know? — umieć, rozumieć, wiedzieć, znać</h3>\n<p class=\"note\">All four translate as \"know / understand\" (知道、了解), but each has its own job.</p>\n<div class=\"tblwrap\"><table><tr><th>Verb</th><th>Used for</th><th>Example</th></tr>\n<tr><td class=\"lbl\">umieć</td><td>a skill — know <i>how</i> to do something (懂、会), not necessarily well; + infinitive</td><td>Oni umieją mówić po chińsku.</td></tr>\n<tr><td class=\"lbl\">rozumieć</td><td>understanding, often in depth (理解、明白)</td><td>On nie rozumie, czym jest miłość.</td></tr>\n<tr><td class=\"lbl\">wiedzieć</td><td>a fact or piece of information; + że / co / ile / gdzie…</td><td>Wiem, że…  ·  Nie wiem, gdzie on jest.</td></tr>\n<tr><td class=\"lbl\">znać</td><td>being familiar with a person, place or thing; + accusative</td><td>Znam Ewę.  ·  Znam to miasto.</td></tr></table></div>\n<div class=\"ex\"><span class=\"red\">Oni umieją mówić po chińsku.</span> <span class=\"en\">(They can speak Chinese.)</span><br><span class=\"red\">On nie rozumie, czym jest miłość.</span> <span class=\"en\">(He doesn't understand what love is.)</span></div>\n<p class=\"note\"><b>roz-</b> has two common meanings: (1) apart / undoing, moving away from a process — a bit like English un-; (2) speeding up or deepening something. 一个表示远离、不再持续过程；另一个表示加速、加深程度。</p>\n</div>",
          "<div class=\"panel\"><h3>In class — Rozumiesz?</h3>\n<div class=\"ex\">Rozumiesz? Rozumiecie? <span class=\"en\">(Do you understand? — you / you all)</span><br><span class=\"red\">Tak, rozumiem.</span> <span class=\"en\">(Yes, I understand.)</span><br><span class=\"red\">Tak, rozumiemy.</span> <span class=\"en\">(Yes, we understand.)</span><br><span class=\"red\">Nie, nie rozumiem.</span> <span class=\"en\">(No, I don't understand.)</span></div>\n<p class=\"note\">你（们）明白了吗？ — 是的，我（们）明白了。 — 不，我不明白。</p>\n</div>",
          "<div class=\"panel\"><h3>znać — to know (be familiar with)</h3>\n<div class=\"tblwrap\"><table class=\"conj\"><tr><th></th><th>znać</th></tr>\n<tr><td class=\"lbl\">ja</td><td>zn<span class=\"red\">am</span></td></tr>\n<tr><td class=\"lbl\">ty</td><td>zn<span class=\"red\">asz</span></td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td>zn<span class=\"red\">a</span></td></tr>\n<tr><td class=\"lbl\">my</td><td>zn<span class=\"red\">amy</span></td></tr>\n<tr><td class=\"lbl\">wy</td><td>zn<span class=\"red\">acie</span></td></tr>\n<tr><td class=\"lbl\">oni/one</td><td>zn<span class=\"red\">ają</span></td></tr></table></div>\n<p class=\"note\">A regular -ać verb (ch.12): znam, znasz, zna, znamy, znacie, znają.<br><b>znać + person</b>: someone you know, or a celebrity · <b>znać + thing/place</b>: something you know well or have experienced yourself (<i>Znam to uczucie.</i> = I know that feeling).</p>\n</div>",
          "<div class=\"panel full\"><h3>Reading — wiedzieć vs. znać</h3>\n<div class=\"ex\">Jestem już pół roku w Polsce, ale jeszcze nie <b>znam</b> kraju.<br><b>Wiem</b>, że są ładne miejsca, które warto zobaczyć i zwiedzić.<br>Tymczasem ja dobrze <b>znam</b> tylko biuro, bo ja cały czas pracuję.</div>\n<p class=\"note\">我在波兰已经半年了，但我还是不了解这个国家。我知道，这里有值得去看和参观的旅游胜地。但与此同时我真正了解的（地方）只有办公室，因为我总是不停地工作。</p>\n<p class=\"note\">znam kraju — after a negation (nie znam) the object goes into the genitive: kraj → kraju. The slide writes \"ładna miejsca\"; miejsca is neuter plural, so it should be <b>ładne</b> miejsca.</p>\n<div class=\"ex\"><span class=\"red\">Znam Ewę, jest moją znajomą.</span> <span class=\"en\">(I know Ewa — she's an acquaintance of mine.)</span><br><span class=\"red\">Znam Ewę, jest moją przyjaciółką.</span> <span class=\"en\">(I know Ewa — she's my good friend.)</span><br><span class=\"red\">Wiem, kim jest Ewa.</span> <span class=\"en\">(I know who Ewa is.)</span></div>\n<p class=\"note\">The slide's first line is \"Wiem Ewę\", but <b>wiedzieć</b> can't take a person as a direct object — for people always use <b>znać</b> (Znam Ewę). With wiedzieć you'd say \"Wiem, kim jest Ewa\" (I know who Ewa is). Ewa → Ewę (fem. accusative); moja znajoma → moją znajomą (instrumental after jest).</p>\n</div>",
          "<div class=\"panel full\"><h3>Practice — fill in the right verb and form (填写合适的动词及形式)</h3>\n<p class=\"note\">Choose from: umieć, rozumieć, wiedzieć, znać</p>\n<div class=\"tblwrap\"><table><tr><th></th><th>Sentence</th><th>Answer</th><th>English</th></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"Rozumiem, co mówisz.\" aria-label=\"Play answer 1\">🔊</button></td><td>(1) _____ co mówisz. (ja)</td><td class=\"red\">Rozumiem, co mówisz.</td><td><span class=\"en\">I understand what you're saying.</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"Umiesz malować?\" aria-label=\"Play answer 2\">🔊</button></td><td>(2) _____ malować? (ty)</td><td class=\"red\">Umiesz malować?</td><td><span class=\"en\">Can you paint?</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"Nie wiem, ile ona ma lat.\" aria-label=\"Play answer 3\">🔊</button></td><td>(3) Nie _____, ile ona ma lat. (ja)</td><td class=\"red\">Nie wiem, ile ona ma lat.</td><td><span class=\"en\">I don't know how old she is.</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"On zna cię bardzo dobrze.\" aria-label=\"Play answer 4\">🔊</button></td><td>(4) On _____ cię bardzo dobrze. (on)</td><td class=\"red\">On zna cię bardzo dobrze.</td><td><span class=\"en\">He knows you very well.</span></td></tr></table></div>\n<p class=\"note\">Why: (1) understanding → rozumieć · (2) a skill + infinitive → umieć · (3) a fact, \"ile…\" → wiedzieć · (4) knowing a person → znać. cię = you (accusative of ty).</p>\n</div>"
        ],
        "vocab": [
          {
            "category": "Core words",
            "items": [
              {
                "pl": "Co wiesz?",
                "en": "What do you know?"
              },
              {
                "pl": "Rozumiesz?",
                "en": "Do you understand?"
              },
              {
                "pl": "Nie rozumiem.",
                "en": "I don't understand."
              },
              {
                "pl": "cię",
                "en": "you (accusative of ty)"
              }
            ]
          },
          {
            "category": "Verbs: knowing",
            "items": [
              {
                "pl": "umieć",
                "en": "to know how / can (a skill)"
              },
              {
                "pl": "rozumieć",
                "en": "to understand"
              },
              {
                "pl": "wiedzieć",
                "en": "to know (a fact)"
              },
              {
                "pl": "znać",
                "en": "to know (a person, place, thing)"
              }
            ]
          },
          {
            "category": "Other verbs",
            "items": [
              {
                "pl": "jeść",
                "en": "to eat"
              },
              {
                "pl": "płacić",
                "en": "to pay"
              },
              {
                "pl": "zobaczyć",
                "en": "to see (perf.)"
              },
              {
                "pl": "zwiedzić",
                "en": "to visit, go sightseeing (perf.)"
              },
              {
                "pl": "pracować",
                "en": "to work"
              }
            ]
          },
          {
            "category": "Money & paying",
            "items": [
              {
                "pl": "rachunek",
                "en": "bill"
              },
              {
                "pl": "gotówka",
                "en": "cash"
              },
              {
                "pl": "karta",
                "en": "card"
              },
              {
                "pl": "karta kredytowa",
                "en": "credit card"
              },
              {
                "pl": "karta debetowa",
                "en": "debit card"
              }
            ]
          },
          {
            "category": "Other words",
            "items": [
              {
                "pl": "banan",
                "en": "banana (acc. banana)"
              },
              {
                "pl": "po chińsku",
                "en": "in Chinese"
              },
              {
                "pl": "miłość",
                "en": "love"
              },
              {
                "pl": "kraj",
                "en": "country"
              },
              {
                "pl": "miejsce",
                "en": "place"
              },
              {
                "pl": "biuro",
                "en": "office"
              },
              {
                "pl": "znajomy / znajoma",
                "en": "acquaintance (m. / f.)"
              },
              {
                "pl": "przyjaciel / przyjaciółka",
                "en": "(close) friend (m. / f.)"
              },
              {
                "pl": "uczucie",
                "en": "feeling"
              },
              {
                "pl": "już",
                "en": "already"
              },
              {
                "pl": "jeszcze nie",
                "en": "not yet"
              },
              {
                "pl": "pół roku",
                "en": "half a year"
              },
              {
                "pl": "warto",
                "en": "it's worth (doing)"
              },
              {
                "pl": "tymczasem",
                "en": "meanwhile"
              },
              {
                "pl": "tylko",
                "en": "only"
              },
              {
                "pl": "cały czas",
                "en": "all the time"
              }
            ]
          }
        ]
      }
    },
    {
      "number": 15,
      "title": "Czy mogę…?",
      "subtitle": "Can I…?",
      "sections": {
        "grammar": [
          "<div class=\"panel full\"><h3>To go: iść (on foot) vs. jechać (by vehicle)</h3>\n<div class=\"tblwrap\"><table class=\"conj\"><tr><th></th><th>iść</th><th>jechać</th></tr>\n<tr><td class=\"lbl\">ja</td><td>id<span class=\"red\">ę</span></td><td>jad<span class=\"red\">ę</span></td></tr>\n<tr><td class=\"lbl\">ty</td><td>idzi<span class=\"red\">esz</span></td><td>jedzi<span class=\"red\">esz</span></td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td>idzi<span class=\"red\">e</span></td><td>jedzi<span class=\"red\">e</span></td></tr>\n<tr><td class=\"lbl\">my</td><td>idzi<span class=\"red\">emy</span></td><td>jedzi<span class=\"red\">emy</span></td></tr>\n<tr><td class=\"lbl\">wy</td><td>idzi<span class=\"red\">ecie</span></td><td>jedzi<span class=\"red\">ecie</span></td></tr>\n<tr><td class=\"lbl\">oni/one</td><td>id<span class=\"red\">ą</span></td><td>jad<span class=\"red\">ą</span></td></tr></table></div>\n<p class=\"note\"><b>iść</b> = to go on foot, walk (步行，去) · <b>jechać</b> = to go by some means of transport (去，交通工具). Both are irregular: the stem changes between ja/oni (id-, jad-) and the other persons (idzi-, jedzi-).</p>\n<div class=\"ex\"><b>iść na spacer</b> — to go for a walk (散步)<br><span class=\"red\">Z kim idziesz na spacer?</span> <span class=\"en\">(Who are you going for a walk with?)</span><br><span class=\"red\">Proszę iść prosto, sklep jest na prawo.</span> <span class=\"en\">(Please go straight, the shop is on the right — ch.10)</span></div>\n<div class=\"ex\"><span class=\"red\">Czym jedziesz do Warszawy?</span> <span class=\"en\">(How are you getting to Warsaw?)</span><br><span class=\"red\">Jadę do Warszawy pociągiem.</span> <span class=\"en\">(I'm going to Warsaw by train.)</span><br><span class=\"red\">Jadę do Warszawy samochodem.</span> <span class=\"en\">(I'm going to Warsaw by car. samochód = car, 汽车)</span></div>\n<p class=\"note\">Czym? = \"by what?\" (instrumental of co) → answer in the instrumental: pociąg → pociąg<b>iem</b>, samochód → samochod<b>em</b>. do + genitive: Warszawa → do Warszaw<b>y</b>.</p>\n</div>",
          "<div class=\"panel full\"><h3>Irregular -ść / -ć verbs — the pattern</h3>\n<p class=\"note\">The endings are regular — <b>-ę, -esz, -e, -emy, -ecie, -ą</b> — but the stem in front of them (the \"?\") has to be learned for each verb. Usually ja and oni/one share one stem, and ty/on/my/wy share another.</p>\n<div class=\"tblwrap\"><table class=\"nosay\"><tr><th>Verb</th><th>ja / oni</th><th>ty / on / my / wy</th><th>Endings</th></tr>\n<tr><td class=\"lbl\">iść</td><td>id-</td><td>idzi-</td><td>-ę, -esz, -e, -emy, -ecie, -ą</td></tr>\n<tr><td class=\"lbl\">jechać</td><td>jad-</td><td>jedzi-</td><td>-ę, -esz, -e, -emy, -ecie, -ą</td></tr>\n<tr><td class=\"lbl\">brać</td><td>bior-</td><td>bierz-</td><td>-ę, -esz, -e, -emy, -ecie, -ą</td></tr>\n<tr><td class=\"lbl\">nieść</td><td>nios-</td><td>niesi-</td><td>-ę, -esz, -e, -emy, -ecie, -ą</td></tr>\n<tr><td class=\"lbl\">móc</td><td>mog-</td><td>moż-</td><td>-ę, -esz, -e, -emy, -ecie, -ą</td></tr>\n<tr><td class=\"lbl\">pić</td><td>pij-</td><td>pij-</td><td>-ę, -esz, -e, -emy, -ecie, -ą</td></tr></table></div>\n<p class=\"note\">Don't mix these up with <b>jeść</b> (ch.14), which looks similar to iść but uses the -em type: jem, jesz, je, jemy, jecie, jedzą.</p>\n<div class=\"ex\">iść: ja idę, ty idziesz, on idzie, my idziemy, wy idziecie, oni idą<br>jeść: ja jem, ty jesz, on je, my jemy, wy jecie, oni jedzą</div>\n</div>",
          "<div class=\"panel full\"><h3>brać, pić, nieść, móc</h3>\n<div class=\"tblwrap\"><table class=\"conj\"><tr><th></th><th>brać</th><th>pić</th><th>nieść</th><th>móc</th></tr>\n<tr><td class=\"lbl\">ja</td><td>bior<span class=\"red\">ę</span></td><td>pij<span class=\"red\">ę</span></td><td>nios<span class=\"red\">ę</span></td><td>mog<span class=\"red\">ę</span></td></tr>\n<tr><td class=\"lbl\">ty</td><td>bierz<span class=\"red\">esz</span></td><td>pij<span class=\"red\">esz</span></td><td>niesi<span class=\"red\">esz</span></td><td>moż<span class=\"red\">esz</span></td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td>bierz<span class=\"red\">e</span></td><td>pij<span class=\"red\">e</span></td><td>niesi<span class=\"red\">e</span></td><td>moż<span class=\"red\">e</span></td></tr>\n<tr><td class=\"lbl\">my</td><td>bierz<span class=\"red\">emy</span></td><td>pij<span class=\"red\">emy</span></td><td>niesi<span class=\"red\">emy</span></td><td>moż<span class=\"red\">emy</span></td></tr>\n<tr><td class=\"lbl\">wy</td><td>bierz<span class=\"red\">ecie</span></td><td>pij<span class=\"red\">ecie</span></td><td>niesi<span class=\"red\">ecie</span></td><td>moż<span class=\"red\">ecie</span></td></tr>\n<tr><td class=\"lbl\">oni/one</td><td>bior<span class=\"red\">ą</span></td><td>pij<span class=\"red\">ą</span></td><td>nios<span class=\"red\">ą</span></td><td>mog<span class=\"red\">ą</span></td></tr></table></div>\n<p class=\"note\">brać = to take · pić = to drink · nieść = to carry · móc = can, to be able to. The slides spell the infinitive \"moc\"; it's <b>móc</b> with ó (moc without the accent is a noun meaning \"power\").</p>\n</div>",
          "<div class=\"panel\"><h3>brać — to take</h3>\n<p class=\"note\">拿…… — the meaning depends on the noun that follows.</p>\n<div class=\"ex\">我吃/用药，因为我生病了。<br><span class=\"red\">Biorę leki, bo jestem chora.</span> <span class=\"en\">(I'm taking medicine because I'm ill.)</span></div>\n<p class=\"note\">leki = medicine (药) · bo = because (因为) · chory / chora = ill (m. / f.)</p>\n<div class=\"ex\">我通常在早上/晚上洗澡。<br><span class=\"red\">Zwykle rano biorę prysznic.</span> <span class=\"en\">(I usually shower in the morning.)</span><br><span class=\"red\">Zwykle biorę prysznic wieczorem.</span> <span class=\"en\">(I usually shower in the evening.)</span></div>\n<p class=\"note\">zwykle = usually · brać prysznic = to take a shower · rano = in the morning · wieczorem = in the evening</p>\n</div>",
          "<div class=\"panel\"><h3>pić — to drink</h3>\n<div class=\"ex\">我喝橙汁。<br><span class=\"red\">Piję sok pomarańczowy.</span> <span class=\"en\">(I drink orange juice.)</span><br>你喝草莓汁。<br><span class=\"red\">Pijesz sok truskawkowy.</span> <span class=\"en\">(You drink strawberry juice.)</span></div>\n<p class=\"note\">sok = juice · pomarańcza (orange) → sok pomarańczowy · truskawka (strawberry) → sok truskawkowy. The adjective is made from the fruit with <b>-owy</b>. sok is masc. inanimate, so the accusative doesn't change.</p>\n</div>",
          "<div class=\"panel\"><h3>nieść — to carry</h3>\n<p class=\"note\">携带，带，搬运，提，端</p>\n<div class=\"ex\">她提着沉重的手提袋。<br><span class=\"red\">Ona niesie ciężką torbę.</span> <span class=\"en\">(She's carrying a heavy bag.)</span></div>\n<p class=\"note\">ciężki = heavy (沉重的) · torba = bag (袋子、手提袋) → accusative ciężk<b>ą</b> torb<b>ę</b></p>\n<div class=\"ex\"><span class=\"red\">nieść kogoś na barana</span> <span class=\"en\">(to give someone a piggyback ride)</span><br><span class=\"red\">Tata niesie córkę na barana.</span> <span class=\"en\">(Dad is carrying his daughter piggyback.)</span></div>\n<p class=\"note\">kogoś = someone (某人) · na barana = piggyback (背着). The second sentence is an extra example, not on the slide.</p>\n</div>",
          "<div class=\"panel\"><h3>móc — can, may (能，可以)</h3>\n<div class=\"ex\">我(们)能拍照吗？<br><span class=\"red\">Czy mogę zrobić zdjęcie?</span> <span class=\"en\">(Can I take a photo?)</span><br><span class=\"red\">Czy możemy zrobić zdjęcie?</span> <span class=\"en\">(Can we take a photo?)</span></div>\n<p class=\"note\">zrobić zdjęcie = to take a photo (拍照). móc + infinitive, like lubić + infinitive (ch.12).</p>\n<div class=\"ex\">A: Czy mogę zrobić zdjęcie? <span class=\"en\">(我能拍照吗？)</span><br>B: <span class=\"red\">Tak, możesz zrobić zdjęcie.</span> <span class=\"en\">(可以，你可以拍照。)</span><br>B: <span class=\"red\">Nie, nie możesz zrobić zdjęcia.</span> <span class=\"en\">(不行，你不能拍照。)</span></div>\n<p class=\"note\">The slide has \"Nie, nie możesz zrobić zdjęcie\". After a negation the object goes into the genitive (as with nie znam kraju in ch.14), so it should be <b>zdjęcia</b>.</p>\n</div>",
          "<div class=\"panel full\"><h3>Czy — three uses</h3>\n<div class=\"tblwrap\"><table><tr><th>Use</th><th>Polish</th><th>English</th><th>中文</th></tr>\n<tr><td class=\"lbl\">(1) yes/no question</td><td>Ona lubi kawę. → <span class=\"red\">Czy</span> ona lubi kawę?</td><td><span class=\"en\">She likes coffee. → Does she like coffee?</span></td><td>她喜欢咖啡。→ 她喜欢咖啡吗？</td></tr>\n<tr><td class=\"lbl\">(2) \"or\" in a question</td><td>Lubisz kawę <span class=\"red\">czy</span> herbatę?</td><td><span class=\"en\">Do you like coffee or tea?</span></td><td>你喜欢咖啡，还是茶？</td></tr>\n<tr><td class=\"lbl\">(3) \"if / whether\" clause</td><td>Nie wiem, <span class=\"red\">czy</span> lubisz kawę.</td><td><span class=\"en\">I don't know whether you like coffee.</span></td><td>我不知道你是否喜欢咖啡。</td></tr></table></div>\n<div class=\"ex\">Czy mogę zrobić zdjęcie?<br><span class=\"red\">Czy ona lubi kawę?</span> — Tak. / Nie.<br><span class=\"red\">Lubisz kawę czy herbatę?</span><br><span class=\"red\">Nie wiem, czy lubisz kawę.</span></div>\n<p class=\"note\">(1) czy at the start turns a statement into a yes/no question (like English \"Does…?\"), answered with Tak / Nie. (3) The slide translates this as 「如果」, but here czy means \"whether\" (是否), not \"if (condition)\" — for a condition Polish uses <i>jeśli</i>.</p>\n</div>"
        ],
        "vocab": [
          {
            "category": "Core words",
            "items": [
              {
                "pl": "czy",
                "en": "question word / or / whether"
              },
              {
                "pl": "Czy mogę…?",
                "en": "Can I…?"
              },
              {
                "pl": "tak / nie",
                "en": "yes / no"
              },
              {
                "pl": "bo",
                "en": "because"
              },
              {
                "pl": "zwykle",
                "en": "usually"
              },
              {
                "pl": "kogoś",
                "en": "someone (acc.)"
              }
            ]
          },
          {
            "category": "Verbs",
            "items": [
              {
                "pl": "iść",
                "en": "to go (on foot)"
              },
              {
                "pl": "jechać",
                "en": "to go (by vehicle)"
              },
              {
                "pl": "iść na spacer",
                "en": "to go for a walk"
              },
              {
                "pl": "brać",
                "en": "to take"
              },
              {
                "pl": "brać prysznic",
                "en": "to take a shower"
              },
              {
                "pl": "pić",
                "en": "to drink"
              },
              {
                "pl": "nieść",
                "en": "to carry"
              },
              {
                "pl": "nieść kogoś na barana",
                "en": "to give someone a piggyback"
              },
              {
                "pl": "móc",
                "en": "can, to be able to"
              },
              {
                "pl": "zrobić zdjęcie",
                "en": "to take a photo"
              }
            ]
          },
          {
            "category": "Nouns",
            "items": [
              {
                "pl": "spacer",
                "en": "walk, stroll"
              },
              {
                "pl": "samochód",
                "en": "car (instr. samochodem)"
              },
              {
                "pl": "pociąg",
                "en": "train (instr. pociągiem)"
              },
              {
                "pl": "Warszawa",
                "en": "Warsaw (do Warszawy)"
              },
              {
                "pl": "leki",
                "en": "medicine"
              },
              {
                "pl": "prysznic",
                "en": "shower"
              },
              {
                "pl": "sok",
                "en": "juice"
              },
              {
                "pl": "pomarańcza",
                "en": "orange"
              },
              {
                "pl": "truskawka",
                "en": "strawberry"
              },
              {
                "pl": "torba",
                "en": "bag"
              },
              {
                "pl": "zdjęcie",
                "en": "photo"
              },
              {
                "pl": "kawa / herbata",
                "en": "coffee / tea"
              }
            ]
          },
          {
            "category": "Adjectives & adverbs",
            "items": [
              {
                "pl": "chory / chora",
                "en": "ill (m. / f.)"
              },
              {
                "pl": "ciężki",
                "en": "heavy"
              },
              {
                "pl": "sok pomarańczowy",
                "en": "orange juice"
              },
              {
                "pl": "sok truskawkowy",
                "en": "strawberry juice"
              },
              {
                "pl": "rano",
                "en": "in the morning"
              },
              {
                "pl": "wieczorem",
                "en": "in the evening"
              }
            ]
          }
        ]
      }
    },
    {
      "number": 16,
      "title": "Gdzie mieszkasz?",
      "subtitle": "Where do you live?",
      "sections": {
        "grammar": [
          "<div class=\"panel full\"><h3>The four verb groups — summary (四类动词汇总)</h3>\n<div class=\"tblwrap\"><table class=\"nosay\"><tr><th>Group</th><th>Infinitive</th><th>ja / ty / oni</th><th>Examples</th><th>Seen in</th></tr>\n<tr><td class=\"lbl\">(1)</td><td>-ać</td><td class=\"red\">-am, -asz, -ają</td><td>biegać, czytać, mieszkać</td><td>ch.12–13</td></tr>\n<tr><td class=\"lbl\">(1) special</td><td>-ować</td><td class=\"red\">-uję, -ujesz, -ują</td><td>gotować, malować, interesować się</td><td>ch.11–12</td></tr>\n<tr><td class=\"lbl\">(2)</td><td>-ić / -yć</td><td class=\"red\">-(i)ę, -i/ysz, -(i)ą</td><td>lubić, robić, uczyć się</td><td>ch.13</td></tr>\n<tr><td class=\"lbl\">(3)</td><td>-eć</td><td class=\"red\">-em, -esz, -eją / -edzą</td><td>rozumieć, umieć, wiedzieć</td><td>ch.14</td></tr>\n<tr><td class=\"lbl\">(3) special</td><td>jeść</td><td class=\"red\">jem, jesz, jedzą</td><td>jeść</td><td>ch.14</td></tr>\n<tr><td class=\"lbl\">(4)</td><td>other -ć / -c</td><td class=\"red\">-ę, -esz, -ą</td><td>pisać, myć się, móc, iść, brać</td><td>ch.15</td></tr></table></div>\n<div class=\"ex\"><b>(1)</b> biegać (跑步): ja biegam, ty biegasz, on biega, my biegamy, wy biegacie, oni biegają<br>gotować (煮，烹饪): ja gotuję, ty gotujesz, on gotuje, my gotujemy, wy gotujecie, oni gotują<br><b>(2)</b> lubić (喜欢): ja lubię, ty lubisz, on lubi, my lubimy, wy lubicie, oni lubią<br>uczyć się (学习): ja uczę się, ty uczysz się, on uczy się, my uczymy się, wy uczycie się, oni uczą się<br><b>(3)</b> rozumieć (明白，理解): ja rozumiem, ty rozumiesz, on rozumie, my rozumiemy, wy rozumiecie, oni rozumieją<br>jeść (吃): ja jem, ty jesz, on je, my jemy, wy jecie, oni jedzą<br><b>(4)</b> pisać (写): ja piszę, ty piszesz, on pisze, my piszemy, wy piszecie, oni piszą<br>myć się (清洗，洗脸): ja myję się, ty myjesz się, on myje się, my myjemy się, wy myjecie się, oni myją się<br>móc (能): ja mogę, ty możesz, on może, my możemy, wy możecie, oni mogą</div>\n<p class=\"note\">Group 4 is the catch-all: <b>pisać</b> ends in -ać but conjugates like group 4 (s → sz: piszę), so always check the ja form, not just the infinitive. Slide fixes: the special ending is <b>-ować</b> (not \"-oać\"); rozumieć means 明白/理解 (not 跑步); ty <b>rozumiesz</b> (not \"roumiesz\"); móc has an ó.</p>\n</div>",
          "<div class=\"panel full\"><h3>Gdzie mieszkasz? — preposition w (在……)</h3>\n<div class=\"tblwrap\"><table class=\"conj\"><tr><th></th><th>mieszkać</th></tr>\n<tr><td class=\"lbl\">ja</td><td>mieszk<span class=\"red\">am</span></td></tr>\n<tr><td class=\"lbl\">ty</td><td>mieszk<span class=\"red\">asz</span></td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td>mieszk<span class=\"red\">a</span></td></tr>\n<tr><td class=\"lbl\">my</td><td>mieszk<span class=\"red\">amy</span></td></tr>\n<tr><td class=\"lbl\">wy</td><td>mieszk<span class=\"red\">acie</span></td></tr>\n<tr><td class=\"lbl\">oni/one</td><td>mieszk<span class=\"red\">ają</span></td></tr></table></div>\n<div class=\"ex\"><span class=\"red\">Gdzie mieszkasz?</span> <span class=\"en\">(Where do you live? — gdzie 哪儿 + mieszkasz 你居住)</span><br><span class=\"red\">Mieszkam w Polsce.</span> <span class=\"en\">(I live in Poland. 我住在……)</span></div>\n<p class=\"note\">Polish prepositions usually have several meanings. With a <b>place</b>, w means \"in / at\" (在), and the noun goes into the <b>locative</b> case (miejscownik, 位格) — see below.</p>\n<p class=\"note\">Extra: <b>z</b> (和，跟) + <b>instrumental</b> = \"with\" (ch.9).</p>\n<div class=\"ex\"><span class=\"red\">Z kim mieszkasz?</span> <span class=\"en\">(Who do you live with? 你和谁住在一起？)</span><br><span class=\"red\">Mieszkam z moją mamą.</span> <span class=\"en\">(I live with my mum. moja mama → z moją mamą)</span><br><span class=\"red\">Z kim mieszka twoja mama?</span> <span class=\"en\">(Who does your mum live with?)</span><br><span class=\"red\">Moja mama mieszka ze mną.</span> <span class=\"en\">(My mum lives with me.)</span></div>\n<p class=\"note\">z becomes <b>ze</b> before mną (ja → ze mną) to make it easier to pronounce. Notice the Chinese 「我妈妈和我住在一起」 puts \"and I\" in the subject, but Polish says \"my mum lives with me\".</p>\n</div>",
          "<div class=\"panel full\"><h3>w + place → locative (位格)</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Nominative</th><th>Locative</th><th>中文</th><th>English</th></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"dom, w domu\" aria-label=\"Play dom\">🔊</button></td><td>dom</td><td>w dom<span class=\"red\">u</span></td><td>在家</td><td><span class=\"en\">at home</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"kino, w kinie\" aria-label=\"Play kino\">🔊</button></td><td>kino</td><td>w ki<span class=\"red\">nie</span></td><td>在电影院</td><td><span class=\"en\">at the cinema</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"teatr, w teatrze\" aria-label=\"Play teatr\">🔊</button></td><td>teatr</td><td>w teat<span class=\"red\">rze</span></td><td>在剧院</td><td><span class=\"en\">at the theatre</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"szkoła, w szkole\" aria-label=\"Play szkoła\">🔊</button></td><td>szkoła</td><td>w szko<span class=\"red\">le</span></td><td>在学校</td><td><span class=\"en\">at school</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"szafa, w szafie\" aria-label=\"Play szafa\">🔊</button></td><td>szafa</td><td>w sza<span class=\"red\">fie</span></td><td>在衣柜里</td><td><span class=\"en\">in the wardrobe</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"film, w filmie\" aria-label=\"Play film\">🔊</button></td><td>film</td><td>w fil<span class=\"red\">mie</span></td><td>在电影里</td><td><span class=\"en\">in the film</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"internet, w internecie\" aria-label=\"Play internet\">🔊</button></td><td>internet</td><td>w interne<span class=\"red\">cie</span></td><td>在网上</td><td><span class=\"en\">on the internet</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"blog, w blogu\" aria-label=\"Play blog\">🔊</button></td><td>blog</td><td>w blog<span class=\"red\">u</span></td><td>在博客上</td><td><span class=\"en\">on the blog</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"Dania, w Danii\" aria-label=\"Play Dania\">🔊</button></td><td>Dania</td><td>w Dan<span class=\"red\">ii</span></td><td>在丹麦</td><td><span class=\"en\">in Denmark</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"Grecja, w Grecji\" aria-label=\"Play Grecja\">🔊</button></td><td>Grecja</td><td>w Grec<span class=\"red\">ji</span></td><td>在希腊</td><td><span class=\"en\">in Greece</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"kuchnia, w kuchni\" aria-label=\"Play kuchnia\">🔊</button></td><td>kuchnia</td><td>w kuch<span class=\"red\">ni</span></td><td>在厨房</td><td><span class=\"en\">in the kitchen</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"ulica, na ulicy\" aria-label=\"Play ulica\">🔊</button></td><td>ulica</td><td><span class=\"red\">na</span> uli<span class=\"red\">cy</span></td><td>在街上</td><td><span class=\"en\">on the street</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"muzeum, w muzeum\" aria-label=\"Play muzeum\">🔊</button></td><td>muzeum</td><td>w muzeum<span class=\"red\"></span></td><td>在博物馆</td><td><span class=\"en\">in the museum</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"Monachium, w Monachium\" aria-label=\"Play Monachium\">🔊</button></td><td>Monachium</td><td>w Monachium<span class=\"red\"></span></td><td>在慕尼黑</td><td><span class=\"en\">in Munich</span></td></tr></table></div>\n<p class=\"note\">Some places take <b>na</b> instead of w: <b>na ulicy</b> (on the street). Words ending in <b>-um</b> don't change: w muzeum, w Monachium. \"w blogu\" is from the slide; in everyday Polish <b>na blogu</b> is more common.</p>\n</div>",
          "<div class=\"panel full\"><h3>Locative endings — the four forms (初级了解)</h3>\n<div class=\"tblwrap\"><table class=\"nosay\"><tr><th>Ending</th><th>When</th><th>Examples</th></tr>\n<tr><td class=\"lbl red\">-e (-ie, -cie, -ze, -le)</td><td>most nouns ending in a hard consonant; the consonant softens: n→nie, m→mie, f→fie, t→cie, r→rze, ł→le</td><td>kinie, filmie, szafie, internecie, teatrze, szkole</td></tr>\n<tr><td class=\"lbl red\">-u</td><td>masc./neut. nouns ending in a soft consonant or in k, g, ch (and a few like dom)</td><td>domu, blogu, akademiku</td></tr>\n<tr><td class=\"lbl red\">-i</td><td>fem. nouns ending in -ia (after a soft consonant)</td><td>Danii, kuchni</td></tr>\n<tr><td class=\"lbl red\">-y</td><td>fem. nouns where -a follows certain consonants (c, cz, sz, rz, ż, dz…)</td><td>ulicy, Grecji (j → -ji)</td></tr></table></div>\n<p class=\"note\">Soft consonants (软辅音): letters with an accent mark (ć, ń, ś, ź…), digraphs (cz, sz, rz…), plus k, g, c, l in this context. Treat this as a first overview — the full locative comes later.</p>\n</div>",
          "<div class=\"panel full\"><h3>Practice — fill in the right case and preposition (填写正确的格和介词)</h3>\n<div class=\"ex\">A: Gdzie mieszkasz?<br>B: Mieszkam <span class=\"red\">w akademiku</span> (akademik), a ty?<br>A: Nie mieszkam <span class=\"red\">w akademiku</span> (akademik). Mieszkam <span class=\"red\">z siostrą</span> (siostra). Gdzie jest twój akademik?<br>B: <span class=\"red\">Na ulicy A</span> (ulica A).</div>\n<div class=\"ex\">A: Co robisz?<br>B: Gotuję.<br>A: Gdzie?<br>B: <span class=\"red\">W kuchni</span> (kuchnia).</div>\n<p class=\"note\">akademik = student dorm (k → -u) · a ty? = and you? · z + instrumental: siostra → z siostrą · ulica → na ulicy · kuchnia → w kuchni</p>\n</div>"
        ],
        "vocab": [
          {
            "category": "Core words",
            "items": [
              {
                "pl": "Gdzie mieszkasz?",
                "en": "Where do you live?"
              },
              {
                "pl": "mieszkać",
                "en": "to live"
              },
              {
                "pl": "w",
                "en": "in, at (+ locative)"
              },
              {
                "pl": "na",
                "en": "on, at (+ locative)"
              },
              {
                "pl": "z / ze",
                "en": "with (+ instrumental)"
              },
              {
                "pl": "ze mną",
                "en": "with me"
              },
              {
                "pl": "a ty?",
                "en": "and you?"
              }
            ]
          },
          {
            "category": "Verbs (group review)",
            "items": [
              {
                "pl": "gotować",
                "en": "to cook"
              },
              {
                "pl": "pisać",
                "en": "to write"
              },
              {
                "pl": "myć się",
                "en": "to wash (oneself)"
              }
            ]
          },
          {
            "category": "Places (nominative → locative)",
            "items": [
              {
                "pl": "w domu",
                "en": "at home (dom)"
              },
              {
                "pl": "w kinie",
                "en": "at the cinema (kino)"
              },
              {
                "pl": "w teatrze",
                "en": "at the theatre (teatr)"
              },
              {
                "pl": "w szkole",
                "en": "at school (szkoła)"
              },
              {
                "pl": "w szafie",
                "en": "in the wardrobe (szafa)"
              },
              {
                "pl": "w filmie",
                "en": "in the film (film)"
              },
              {
                "pl": "w internecie",
                "en": "on the internet (internet)"
              },
              {
                "pl": "w blogu",
                "en": "on the blog (blog)"
              },
              {
                "pl": "w Danii",
                "en": "in Denmark (Dania)"
              },
              {
                "pl": "w Grecji",
                "en": "in Greece (Grecja)"
              },
              {
                "pl": "w kuchni",
                "en": "in the kitchen (kuchnia)"
              },
              {
                "pl": "na ulicy",
                "en": "on the street (ulica)"
              },
              {
                "pl": "w muzeum",
                "en": "in the museum (muzeum)"
              },
              {
                "pl": "w Monachium",
                "en": "in Munich (Monachium)"
              },
              {
                "pl": "w akademiku",
                "en": "in the dorm (akademik)"
              }
            ]
          }
        ]
      }
    },
    {
      "number": 17,
      "title": "Jakie masz plany?",
      "subtitle": "What are your plans?",
      "sections": {
        "grammar": [
          "<div class=\"panel\"><h3>Jakie masz plany? — breaking down the question</h3>\n<div class=\"ex\"><span class=\"red\">Jakie masz plany?</span> <span class=\"en\">(What plans do you have? 你有什么计划？)</span></div>\n<p class=\"note\"><b>plan</b> = plan (计划) → <b>plany</b> = plural; here it's the accusative plural, which looks the same as the nominative plural for things.<br><b>masz</b> = you have — ty form of <b>mieć</b>. mieć is transitive, so its object goes into the accusative (宾格).<br><b>jakie</b> = what kind of — the plural form of jaki / jaka / jakie (ch.13), agreeing with plany.</p>\n<div class=\"ex\"><span class=\"red\">Jakie masz plany na weekend?</span> <span class=\"en\">(What are your plans for the weekend?)</span><br><span class=\"red\">W sobotę idę do kina.</span> <span class=\"en\">(On Saturday I'm going to the cinema.)</span></div>\n<p class=\"note\">The second box is an extra example, not on the slides. na weekend = for the weekend.</p>\n</div>",
          "<div class=\"panel full\"><h3>Days of the week + w (on Monday…)</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Day</th><th>Gender</th><th>on…</th><th>中文</th><th>English</th></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"poniedziałek, w poniedziałek\" aria-label=\"Play poniedziałek\">🔊</button></td><td>poniedziałek</td><td>m.</td><td>w poniedziałek<span class=\"red\"></span></td><td>在星期一</td><td><span class=\"en\">on Monday</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"wtorek, we wtorek\" aria-label=\"Play wtorek\">🔊</button></td><td>wtorek</td><td>m.</td><td><span class=\"red\">we</span> wtorek<span class=\"red\"></span></td><td>在星期二</td><td><span class=\"en\">on Tuesday</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"środa, w środę\" aria-label=\"Play środa\">🔊</button></td><td>środa</td><td>f.</td><td>w środ<span class=\"red\">ę</span></td><td>在星期三</td><td><span class=\"en\">on Wednesday</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"czwartek, w czwartek\" aria-label=\"Play czwartek\">🔊</button></td><td>czwartek</td><td>m.</td><td>w czwartek<span class=\"red\"></span></td><td>在星期四</td><td><span class=\"en\">on Thursday</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"piątek, w piątek\" aria-label=\"Play piątek\">🔊</button></td><td>piątek</td><td>m.</td><td>w piątek<span class=\"red\"></span></td><td>在星期五</td><td><span class=\"en\">on Friday</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"sobota, w sobotę\" aria-label=\"Play sobota\">🔊</button></td><td>sobota</td><td>f.</td><td>w sobot<span class=\"red\">ę</span></td><td>在星期六</td><td><span class=\"en\">on Saturday</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"niedziela, w niedzielę\" aria-label=\"Play niedziela\">🔊</button></td><td>niedziela</td><td>f.</td><td>w niedziel<span class=\"red\">ę</span></td><td>在星期天</td><td><span class=\"en\">on Sunday</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"weekend, w weekend\" aria-label=\"Play weekend\">🔊</button></td><td>weekend</td><td>m.</td><td>w weekend<span class=\"red\"></span></td><td>在周末</td><td><span class=\"en\">on weekend</span></td></tr></table></div>\n<p class=\"note\"><b>w + day</b> takes the <b>accusative</b> (not the locative like w + place in ch.16): masculine days stay the same (inanimate), feminine days change -a → <b>-ę</b> (środa → w środę). <b>we</b> wtorek: w becomes we before another w, just like z → ze in ze mną. tydzień = week (星期, 一周).</p>\n</div>",
          "<div class=\"panel full\"><h3>Times of day (一天中的时间)</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Polish</th><th>中文</th><th>English</th><th>Grammar</th></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"rano\" aria-label=\"Play rano\">🔊</button></td><td>rano</td><td>在早上</td><td><span class=\"en\">in the morning</span></td><td><span class=\"en\">rano (n.) — same word</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"przed południem\" aria-label=\"Play przed południem\">🔊</button></td><td>przed południem</td><td>在上午（12点前）</td><td><span class=\"en\">before noon</span></td><td><span class=\"en\">przed + instrumental</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"w południe\" aria-label=\"Play w południe\">🔊</button></td><td>w południe</td><td>在中午（12点）</td><td><span class=\"en\">at noon</span></td><td><span class=\"en\">w + accusative</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"po południu\" aria-label=\"Play po południu\">🔊</button></td><td>po południu</td><td>在下午（12点后）</td><td><span class=\"en\">in the afternoon</span></td><td><span class=\"en\">po + locative</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"wieczorem\" aria-label=\"Play wieczorem\">🔊</button></td><td>wieczorem</td><td>在晚上</td><td><span class=\"en\">in the evening</span></td><td><span class=\"en\">wieczór → instrumental</span></td></tr></table></div>\n<p class=\"note\">Nouns: rano (morning, 早上) · południe (noon, 中午) · wieczór (evening, 晚上). Just learn the five expressions as set phrases for now.</p>\n<div class=\"ex\">w poniedziałek rano <span class=\"en\">(on Monday morning)</span><br>we wtorek wieczorem <span class=\"en\">(on Tuesday evening)</span><br>w środę w południe <span class=\"en\">(on Wednesday at noon)</span><br>w piątek przed południem <span class=\"en\">(on Friday before noon)</span><br>w czwartek po południu <span class=\"en\">(on Thursday afternoon)</span></div>\n</div>",
          "<div class=\"panel full\"><h3>One-time vs. habitual: iść / chodzić, jechać / jeździć (一次性和常规性)</h3>\n<div class=\"tblwrap\"><table class=\"conj\"><tr><th></th><th>iść (一次性)</th><th>chodzić (常规性)</th><th>jechać (一次性)</th><th>jeździć (常规性)</th></tr>\n<tr><td class=\"lbl\">ja</td><td>id<span class=\"red\">ę</span></td><td>chodz<span class=\"red\">ę</span></td><td>jad<span class=\"red\">ę</span></td><td>jeżdż<span class=\"red\">ę</span></td></tr>\n<tr><td class=\"lbl\">ty</td><td>idzi<span class=\"red\">esz</span></td><td>chodz<span class=\"red\">isz</span></td><td>jedzi<span class=\"red\">esz</span></td><td>jeźdz<span class=\"red\">isz</span></td></tr>\n<tr><td class=\"lbl\">on/ona/ono</td><td>idzi<span class=\"red\">e</span></td><td>chodz<span class=\"red\">i</span></td><td>jedzi<span class=\"red\">e</span></td><td>jeźdz<span class=\"red\">i</span></td></tr>\n<tr><td class=\"lbl\">my</td><td>idzi<span class=\"red\">emy</span></td><td>chodz<span class=\"red\">imy</span></td><td>jedzi<span class=\"red\">emy</span></td><td>jeźdz<span class=\"red\">imy</span></td></tr>\n<tr><td class=\"lbl\">wy</td><td>idzi<span class=\"red\">ecie</span></td><td>chodz<span class=\"red\">icie</span></td><td>jedzi<span class=\"red\">ecie</span></td><td>jeźdz<span class=\"red\">icie</span></td></tr>\n<tr><td class=\"lbl\">oni/one</td><td>id<span class=\"red\">ą</span></td><td>chodz<span class=\"red\">ą</span></td><td>jad<span class=\"red\">ą</span></td><td>jeżdż<span class=\"red\">ą</span></td></tr></table></div>\n<div class=\"tblwrap\"><table class=\"nosay\"><tr><th></th><th>One trip — now or planned</th><th>Habit, repeated, in general</th></tr>\n<tr><td class=\"lbl\">on foot</td><td>iść — Dzisiaj idę do kina.</td><td>chodzić — Często chodzę do kina.</td></tr>\n<tr><td class=\"lbl\">by vehicle</td><td>jechać — Jutro jadę do Krakowa.</td><td>jeździć — Codziennie jeżdżę autobusem.</td></tr></table></div>\n<p class=\"note\">iść / jechać = one specific trip, in one direction, happening now or planned (一次性). chodzić / jeździć = going regularly or as a habit (常规性) — they go together with zwykle, często, codziennie, zawsze. chodzić and jeździć are regular group-2 verbs (-ić) with a consonant change in ja/oni: dzi → dz (chodzę), ździ → żdż (jeżdżę). The sentences in this small table are extra examples, not on the slides.</p>\n</div>",
          "<div class=\"panel full\"><h3>When & how often (时间和频率)</h3>\n<div class=\"tblwrap\"><table><tr><th></th><th>Polish</th><th>中文</th><th>English</th></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"dzisiaj\" aria-label=\"Play dzisiaj\">🔊</button></td><td>dzisiaj</td><td>今天</td><td><span class=\"en\">today</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"jutro\" aria-label=\"Play jutro\">🔊</button></td><td>jutro</td><td>明天</td><td><span class=\"en\">tomorrow</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"pojutrze\" aria-label=\"Play pojutrze\">🔊</button></td><td>pojutrze</td><td>后天</td><td><span class=\"en\">the day after tomorrow</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"zwykle, zazwyczaj\" aria-label=\"Play zwykle / zazwyczaj\">🔊</button></td><td>zwykle / zazwyczaj</td><td>通常</td><td><span class=\"en\">usually</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"często\" aria-label=\"Play często\">🔊</button></td><td>często</td><td>常常</td><td><span class=\"en\">often</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"codziennie\" aria-label=\"Play codziennie\">🔊</button></td><td>codziennie</td><td>每天</td><td><span class=\"en\">every day</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"zawsze\" aria-label=\"Play zawsze\">🔊</button></td><td>zawsze</td><td>总是</td><td><span class=\"en\">always</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"rzadko\" aria-label=\"Play rzadko\">🔊</button></td><td>rzadko</td><td>很少</td><td><span class=\"en\">rarely</span></td></tr>\n<tr><td class=\"speak\"><button type=\"button\" class=\"speak-btn\" data-speak=\"nigdy nie\" aria-label=\"Play nigdy nie\">🔊</button></td><td>nigdy nie</td><td>从来不</td><td><span class=\"en\">never</span></td></tr></table></div>\n<p class=\"note\"><b>zawsze</b> = always (总是) — the slide's 「通常是」 is misleading; 通常 is zwykle/zazwyczaj. <b>nigdy</b> always needs <b>nie</b> before the verb: Nigdy nie jem mięsa. (double negation, 双重否定).</p>\n<div class=\"ex\"><span class=\"red\">Dzisiaj jest poniedziałek. W poniedziałek zazwyczaj chodzę do pracy.</span> <span class=\"en\">(Today is Monday. On Mondays I usually go to work.)</span><br><span class=\"red\">Pojutrze idę na urodziny kolegi.</span> <span class=\"en\">(The day after tomorrow I'm going to a friend's birthday party.)</span><br><span class=\"red\">We wtorek po pracy Tomek lubi chodzić do kina.</span> <span class=\"en\">(On Tuesdays after work Tomek likes going to the cinema.)</span><br><span class=\"red\">Oni codziennie chodzą na siłownię.</span> <span class=\"en\">(They go to the gym every day.)</span></div>\n<p class=\"note\">do pracy, do kina = do + genitive (praca → pracy, kino → kina) · na urodziny, na siłownię = na + accusative (going to an event / a place) · kolegi = genitive of kolega (\"a friend's\") · po pracy = after work. Note how habits use chodzić and the one-off birthday party uses iść.</p>\n<div class=\"ex\">练习：星期天我（通常）在早上/晚上洗澡。 <span class=\"en\">(brać prysznic = to take a shower, ch.15)</span><br><span class=\"red\">W niedzielę rano (zwykle) biorę prysznic.</span><br><span class=\"red\">W niedzielę (zazwyczaj) biorę prysznic wieczorem.</span></div>\n</div>",
          "<div class=\"panel full\"><h3>Practice — a week of plans (练习)</h3>\n<div class=\"ex\"><span class=\"red\">W poniedziałek rano</span> Asia <span class=\"red\">jedzie pociągiem</span> do Poznania.<br>Jej mama <span class=\"red\">idzie na zakupy</span> we wtorek po południu.<br><span class=\"red\">W środę wieczorem</span> Ola <span class=\"red\">spotyka się</span> ze znajomym.<br><span class=\"red\">W czwartek po południu</span> uczę się gotować z <span class=\"red\">moim tatą</span>.<br>Zawsze <span class=\"red\">jeżdżę</span> do teatru autobusem, ale dzisiaj nie <span class=\"red\">jadę</span>.<br>W weekend Asia z Olą <span class=\"red\">jadą rowerem</span> do lasu.</div>\n<div class=\"tblwrap\"><table class=\"nosay\"><tr><th></th><th>English</th><th>Why this form</th></tr>\n<tr><td class=\"lbl\">(1)</td><td><span class=\"en\">On Monday morning Asia is going to Poznań by train.</span></td><td><span class=\"en\">one specific trip by train → jechać</span></td></tr>\n<tr><td class=\"lbl\">(2)</td><td><span class=\"en\">Her mum is going shopping on Tuesday afternoon.</span></td><td><span class=\"en\">one specific trip on foot → iść</span></td></tr>\n<tr><td class=\"lbl\">(3)</td><td><span class=\"en\">On Wednesday evening Ola is meeting a friend.</span></td><td><span class=\"en\">spotykać się z + instr. = to meet up with</span></td></tr>\n<tr><td class=\"lbl\">(4)</td><td><span class=\"en\">On Thursday afternoon I'm learning to cook with my dad.</span></td><td><span class=\"en\">z + instrumental (ch.9)</span></td></tr>\n<tr><td class=\"lbl\">(5)</td><td><span class=\"en\">I always go to the theatre by bus, but today I'm not going.</span></td><td><span class=\"en\">zawsze = habit → jeździć; dzisiaj = this one time → jechać</span></td></tr>\n<tr><td class=\"lbl\">(6)</td><td><span class=\"en\">At the weekend Asia and Ola are cycling to the forest.</span></td><td><span class=\"en\">this weekend, one trip → jechać; Asia z Olą = they → jadą</span></td></tr></table></div>\n<p class=\"note\">Poznań → do Poznania · las (forest) → do lasu (do + genitive) · autobus → autobusem, rower → rowerem (instrumental = by means of) · ze znajomym = with a friend (z + instr.) · iść na zakupy = to go shopping.</p>\n</div>"
        ],
        "vocab": [
          {
            "category": "Core words",
            "items": [
              {
                "pl": "Jakie masz plany?",
                "en": "What are your plans?"
              },
              {
                "pl": "plan / plany",
                "en": "plan / plans"
              },
              {
                "pl": "mieć",
                "en": "to have"
              },
              {
                "pl": "tydzień",
                "en": "week"
              },
              {
                "pl": "weekend",
                "en": "weekend"
              }
            ]
          },
          {
            "category": "Days of the week",
            "items": [
              {
                "pl": "poniedziałek",
                "en": "Monday",
                "g": "m."
              },
              {
                "pl": "wtorek",
                "en": "Tuesday",
                "g": "m."
              },
              {
                "pl": "środa",
                "en": "Wednesday",
                "g": "f."
              },
              {
                "pl": "czwartek",
                "en": "Thursday",
                "g": "m."
              },
              {
                "pl": "piątek",
                "en": "Friday",
                "g": "m."
              },
              {
                "pl": "sobota",
                "en": "Saturday",
                "g": "f."
              },
              {
                "pl": "niedziela",
                "en": "Sunday",
                "g": "f."
              },
              {
                "pl": "w poniedziałek",
                "en": "on Monday"
              },
              {
                "pl": "we wtorek",
                "en": "on Tuesday"
              },
              {
                "pl": "w środę",
                "en": "on Wednesday"
              },
              {
                "pl": "w sobotę",
                "en": "on Saturday"
              },
              {
                "pl": "w niedzielę",
                "en": "on Sunday"
              }
            ]
          },
          {
            "category": "Times of day",
            "items": [
              {
                "pl": "rano",
                "en": "(in the) morning"
              },
              {
                "pl": "przed południem",
                "en": "before noon"
              },
              {
                "pl": "południe",
                "en": "noon"
              },
              {
                "pl": "w południe",
                "en": "at noon"
              },
              {
                "pl": "po południu",
                "en": "in the afternoon"
              },
              {
                "pl": "wieczór",
                "en": "evening"
              },
              {
                "pl": "wieczorem",
                "en": "in the evening"
              }
            ]
          },
          {
            "category": "When & how often",
            "items": [
              {
                "pl": "dzisiaj",
                "en": "today"
              },
              {
                "pl": "jutro",
                "en": "tomorrow"
              },
              {
                "pl": "pojutrze",
                "en": "the day after tomorrow"
              },
              {
                "pl": "zwykle",
                "en": "usually"
              },
              {
                "pl": "zazwyczaj",
                "en": "usually"
              },
              {
                "pl": "często",
                "en": "often"
              },
              {
                "pl": "codziennie",
                "en": "every day"
              },
              {
                "pl": "zawsze",
                "en": "always"
              },
              {
                "pl": "rzadko",
                "en": "rarely"
              },
              {
                "pl": "nigdy nie",
                "en": "never"
              }
            ]
          },
          {
            "category": "Verbs",
            "items": [
              {
                "pl": "chodzić",
                "en": "to go on foot (regularly)"
              },
              {
                "pl": "jeździć",
                "en": "to go by vehicle (regularly)"
              },
              {
                "pl": "spotykać się z",
                "en": "to meet up with"
              },
              {
                "pl": "iść na zakupy",
                "en": "to go shopping"
              }
            ]
          },
          {
            "category": "Other words",
            "items": [
              {
                "pl": "praca",
                "en": "work (do pracy, po pracy)"
              },
              {
                "pl": "urodziny",
                "en": "birthday (party)"
              },
              {
                "pl": "kolega",
                "en": "friend, colleague (m.)"
              },
              {
                "pl": "siłownia",
                "en": "gym"
              },
              {
                "pl": "zakupy",
                "en": "shopping"
              },
              {
                "pl": "znajomy",
                "en": "acquaintance, friend"
              },
              {
                "pl": "autobus",
                "en": "bus"
              },
              {
                "pl": "rower",
                "en": "bicycle"
              },
              {
                "pl": "las",
                "en": "forest"
              },
              {
                "pl": "Poznań",
                "en": "Poznań (city)"
              }
            ]
          }
        ]
      }
    }
  ]
};
