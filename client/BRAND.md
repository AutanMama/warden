# Warden brand guide

Warden is a registry of decisions: people file requests, a different person checks them, and every action is written down. It's designed to feel like a well-run **official registry**, the filing office of a regulator or a bank, digitised. It shouldn't look like another generic admin dashboard.

## Principles

1. **Every request is a document.** It has a reference number, numbered particulars, maker and checker signature lines, and a stamp.
2. **Decisions are stamped.** Approved, rejected and pending are rubber-stamp marks, never just coloured dots.
3. **The rules are visible.** Locked sections show a padlock. Your own filing tells you another officer must decide it. A refused page is stamped RESTRICTED.
4. **Nothing is decoration.** The seal, stamps and ledger all describe what the system actually does.

## Colour

All colours are tokens in `src/styles/index.css`. Components never use raw hex values (chart colours mirror the tokens because Recharts needs literal values).

| Token          | Hex       | Use                                              |
| -------------- | --------- | ------------------------------------------------ |
| `board`        | `#ECEEE8` | App background, the file board                  |
| `bond`         | `#FBFAF6` | Documents, sheets, registers                     |
| `line`         | `#D6DBD3` | Rules, dividers                                  |
| `ink`          | `#171C19` | Main text, heavy rules under page titles         |
| `muted`        | `#585F59` | Supporting text                                  |
| `green`        | `#1C4635` | Bottle green: sidebar, primary actions, the seal |
| `brass`        | `#7D6224` | Section labels and form numbers on paper         |
| `brass-light`  | `#D9BE7A` | Brass on green                                   |
| `approved`     | `#1B6B40` | Approved stamp ink                               |
| `rejected`     | `#B02A22` | Rejected and restricted stamp ink, errors        |
| `pending`      | `#8A5A00` | Pending stamp ink                                |

### Contrast (WCAG 2.1)

| Pair                    | Ratio | Level |
| ----------------------- | ----- | ----- |
| ink on bond             | 16.5  | AAA   |
| muted on bond           | 6.29  | AA    |
| muted on board          | 5.62  | AA    |
| white on green          | 10.6  | AAA   |
| brass on bond           | 5.52  | AA    |
| brass-light on green    | 5.87  | AA    |
| approved on bond        | 6.24  | AA    |
| rejected on bond        | 6.28  | AA    |
| pending on bond         | 5.67  | AA    |

## Type

- **Source Serif 4** for titles, subjects and signatures, a document serif with authority.
- **Public Sans** for everything else. It comes from a government design system, so it's built for forms and records.
- **Courier Prime** for reference numbers, serials and dates, so they read as typed onto the file.
- Minimum text size is 12px.

## Signature elements

- **Seal:** a ringed shield, lettered "Warden · Registry of decisions", used as the logo and on every document.
- **Stamps:** double-bordered marks with a rough ink edge (an SVG turbulence filter). A new decision thumps down onto the page.
- **Reference numbers:** `WRD/<year>/<id>` on every request.
- **Index:** the sidebar numbers each section (§1 Overview, §2 Requests…), and locked sections show a padlock.
- **Ledger:** the audit log is a bound ledger with numbered entries grouped by day and before → after changes.
- **Officer titles:** Admin, Manager and Staff appear as Registrar, Checking officer and Filing officer.

## Motion

Stamps thump (0.45s), sheets and menus rise 6px, pages fade. Everything respects `prefers-reduced-motion`.
