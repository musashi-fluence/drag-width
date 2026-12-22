# Drag Width

An [Obsidian](https://obsidian.md) plugin that lets you drag the edges of your notes to set their width, as a percentage of the pane or in pixels.

[日本語](#日本語)

## Features

- **Drag to resize.** Move the bar on either side of the text. The other side follows, so the note stays centered.
- **Relative or fixed.** Use a percentage that adapts to the pane, or a fixed width in pixels.
- **Double-click to switch.** Double-click a bar to go to the default width. Double-click again for full width.
- **Your own default.** Save the current width as the default from the menu.
- **Works in editing and reading views**, with 10 interface languages.

## Usage

| Action | Result |
|---|---|
| Drag a bar | Change the width. It snaps to the default and full widths. |
| Press `Esc` while dragging | Cancel and go back to the previous width |
| Double-click a bar | Switch between the default and full widths |
| Click the width in the status bar, or the ↔ ribbon icon | Open the menu |

These commands can be given hotkeys in **Settings → Hotkeys**:

- Increase width
- Decrease width
- Toggle full width
- Reset to default width

The width applies to all notes and is kept after a restart. On mobile the bars are hidden, so use the menu or commands.

## Notes

- Changing the width turns on **Settings → Editor → Readable line length**, which Obsidian needs in order to limit the text width.
- Until you save your own default, the default width is the one set by Obsidian or your theme (700px in Obsidian).
- The plugin collects no data and makes no network requests. The support item in the menu opens a web page in your browser.

## Installation

In Obsidian, open **Settings → Community plugins → Browse** and search for "Drag Width".

To install manually, download `main.js`, `manifest.json` and `styles.css` from the [latest release](https://github.com/musashi-fluence/drag-width/releases/latest) into `<vault>/.obsidian/plugins/drag-width/`, then turn the plugin on.

Release files are built from this repository by GitHub Actions and carry [artifact attestations](https://docs.github.com/en/actions/concepts/security/artifact-attestations). To verify a file:

```sh
gh attestation verify main.js -R musashi-fluence/drag-width
```

## Development

```sh
npm ci
npm run build
```

The source is in `src/main.js`. The build writes `main.js` to the root of the repository.

## Support

If the plugin is useful to you, you can support its development on [Buy Me a Coffee](https://buymeacoffee.com/fluence_llc).

---

## 日本語

[Obsidian](https://obsidian.md)用のプラグインです。ノート本文の左右に出るバーをドラッグして、本文の幅を変えられます。

### 使い方

- **ドラッグ：** バーを左右に動かすと、本文の幅が変わります。本文は中央に揃ったままです。デフォルトの幅と全幅の近くでは、自動でぴったり合わせます。ドラッグ中に `Esc` を押すと、元の幅に戻ります。
- **ダブルクリック：** バーをダブルクリックすると、デフォルトの幅と全幅を切り替えます。
- **メニュー：** 右下の「幅 ○○」か、左端の ↔ アイコンを押すと開きます。幅の選択や、デフォルトの幅の設定ができます。
- **ホットキー：** 「幅を広げる」「幅を狭める」「全幅を切り替える」「デフォルトの幅に戻す」に、キーを割り当てられます。

### 幅の単位

- **割合（%）：** 画面の広さに合わせて幅が変わります。
- **固定（px）：** 画面が広くても、決めた幅を超えません。

メニューの一番上で切り替えられます。

### 補足

- 幅はすべてのノートで共通です。Obsidianを再起動しても残ります。
- スマホではバーが出ません。メニューかコマンドを使ってください。
- 幅を変えると、Obsidianの設定「読みやすい行の長さ」がオンになります。

## License

[MIT](LICENSE) © fluence LLC
