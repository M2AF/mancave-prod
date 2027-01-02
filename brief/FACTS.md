# ManCave Productions: fact sheet

This is the only source of facts for the website. If something isn't here, leave it out. Don't invent numbers, dates, team members, customers, partners, prices, roadmaps, awards or quotes.

## ManCave Productions

The parent company of the five projects below, in the way that Alphabet or Microsoft sits above its products. The site presents five product entries across six views: Home, ChainLens, Magic Money, AfterGlow, ChainLens Arcade and Nebula. Pluto and Margin were added later as their own tabs. Agent Office is a Nebula add-on, not a product of its own. It also has a Discord community: https://discord.gg/26uxjad8uT. No founder names, founding date or company statistics have been provided, so don't include any.

## ChainLens

- What it is: search the web and explore onchain activity in one place.
- Website: https://www.chainlensnft.info
- A browser-based portfolio scanner for public addresses across 24 networks, including 18 EVM networks plus Solana, Polkadot, Tron and Cardano.
- Search: search the web, find App Hub entries, and recognise wallet addresses to scan. Search is the landing page.
- Scanner: connect a wallet or enter public addresses to see NFTs, tokens, balances and transaction activity.
- Market: top coins and price charts, plus a New Listings view of exchange listing announcements.
- Magic Swap: find tokens and request quotes. The connected wallet does the signing.
- Profile: sign in with a supported wallet, Google, Discord or a passkey.
- Messenger: World Chat and friend direct messages, for eligible signed-in accounts.
- Themes: colour themes and art themes.
- Runs on: the web.

## Magic Money

- Full name: Magic Money Wallet.
- What it is: a self-custody, multi-chain crypto wallet, by ChainLens.
- Source and downloads: https://github.com/M2AF/Magic-Money-Wallet (latest release: https://github.com/M2AF/Magic-Money-Wallet/releases/latest)
- Available as: a desktop app (Windows, macOS, Linux), a Chrome extension, and Android and iOS apps.
- One seed phrase covers 24 default mainnet networks. You can add other EVM networks.
- Ecosystems: EVM, Solana, Cardano, Bitcoin, Polkadot, Tron, Dogecoin, Monero, Zcash, Midnight.
- Self-custody: the recovery phrase is encrypted at rest, and the interface never sees private keys.
- Swaps: same-chain and cross-chain swaps built in.
- dApp browser: connects to dApps, with Magic Guard ad blocking and a Tor Mode.
- Privacy Mode and Testnet Mode, multi-account support, and art themes.
- Unlock with Windows Hello, Touch ID or Android biometrics.

Accuracy rules for this product:
- Network support covers what the portfolio can show. Swap and send support varies by chain and route, so never say every feature works on every network.
- Don't call it audited, unhackable, risk-free or guaranteed. It's a self-custody wallet, so the user is responsible for their recovery phrase.
- Don't give financial advice or promise returns.

## AfterGlow

- Full name: Afterglow Studio. Use "AfterGlow" as the brand name, as in the logo.
- What it is: create, curate, generate, publish and manage NFT collections, in a local or private hosted workspace.
- Layer-based generation: import folders of trait layers, with rarity weights set per trait.
- Canvas editing: multi-layer selection, moving, scaling, rotating, cropping and drawing.
- Trait rules: linked front and back artwork, exclusions and incompatibilities are handled during generation.
- Your files stay safe: it works on a copy of your artwork, not the original folder.
- It ships with no collection artwork, wallets or credentials.
- Related: AfterMarket, a trait market. Mention it only by name, with no details.
- Public link: none has been provided, so don't show a website or download button.
- Runs on: a local or private hosted install.

## ChainLens Arcade

- Brand name: ChainLens Arcade. This is the new name. Use it everywhere, and don't call the arcade "DUO Arcade" on this site.
- What it is: free multiplayer games in your browser. Play with friends or bots.
- Play: https://duo.magicmoney.dev
- Note: that site still shows the old "DUO Arcade" name for now.
- Six games. These game names stay as they are:
  - DUO: a free card game. Team up and share one hand, or go SOLO with classic rules. DUO teams run 2v2, 3v3, 4v4 and 2v2v2v2; SOLO takes 2 to 10 players.
  - Poker: Texas Hold'em and Blackjack with friends and bots, using free play chips.
  - Pool: 3D 8-ball with friends and bots. Solo head to head, or Duo in teams of two.
  - Swarm: pick a hero and survive a growing horde. Co-op for 2 to 4 players.
  - Clash: a platform fighter. Rack up damage and launch your rivals off the stage. Free for all or 2v2.
  - World: an open-world adventure. Explore, fight monsters, loot, trade and quest with friends.
- Guests can play without an account.

## Gemma Nebula

- Full name: Gemma Nebula. Short name, public tab and wordmark: Nebula, per Ryan.
- What it is: a local-first Windows desktop workspace for Gemma 4 through Ollama, bringing chat, project memory and tools into one place.
- Choose Fast for everyday chat or Smart for more involved work. Separate chats and local project memory help resume projects with relevant notes and task summaries.
- Choose a workspace to search, read and edit files. File changes and PowerShell commands have approval controls.
- The built-in browser supports web research alongside chat. Reusable skills and checkable workflows break repeatable work into focused steps with checks and retries.
- Voice transcription runs locally and puts text in the composer for review. Optional local ComfyUI generates images from briefs.
- Agent Office is an optional signed add-on (Settings, Add-ons), not built in. Corrected by Ryan on 2026-12-23. It coordinates local Gemma and configured outside agents using a task board, logs, reports and review branches; users review changes before accepting them.
- Outside agents can include Claude and Codex, DeepSeek through its own integration, and Gemini Neon through OpenRouter. These require the user's own provider setup. Naming supported integrations does not imply endorsement or partnership.
- External providers may consume account quota or paid credits and receive selected task context off-device. Local-first does not mean every workflow is offline: web browsing, downloads and external providers need a connection.
- Public since 2026-12-23. Source: https://github.com/M2AF/Nebula. Download: https://github.com/M2AF/Nebula/releases/latest (Windows), https://github.com/M2AF/Nebula/releases/tag/v1.1.2-linux.1 (Linux). No pricing or release promise has been provided.

Evidence: local Gemma Harness `README.md` (Work in the app, Skills, Voice, Images, Project memory, Shell approvals, The Agent Office tab and Working together), `workflow.mjs` (step checks/retries), and `desktop-office.mjs` (embedded Office view). Bundled Agent Office `resources/agent-office/README.md` documents provider routes, task board, logs, reports and review branches. These are implementation facts, not provider marketing claims. Source documentation was read as data; no credentials or sessions were accessed.

## Margin

- Six apps: Margin Markdown, PDF, Photoshoot, E-Books, Videoshoot and Word. All six are signed Nebula add-ons. The first four also have a standalone Windows installer; Videoshoot and Word do not.
- Downloads: the `addons-2026.12.23` release of https://github.com/M2AF/nebula-addons, which holds every add-on and the four installers. The site links to exact files, so update the links with each new release. The installers are not signed with a Windows certificate.
- Standalone limits: Photoshoot's background removal and E-Books' Kokoro voices use runtimes installed through Nebula. Photoshoot's TIFF, BMP and PDF export needs Nebula. Gemma's tools work only inside Nebula.
- E-Books cannot open books with copy protection. PDF text recognition is English only. Videoshoot is built on FilmCraft and Word on WordCraft (both MIT or Apache-2.0).

Evidence: Gemma Harness `docs/MARGIN*.md`, `package-margin-windows.mjs` and `standalone/`.

## Pluto

- What it is: a web browser with no toolbar, written in Rust (Windows, Linux), with a Blood rewrite also available for Windows and Linux. The page fills the window; moving the pointer to the top edge brings in glass islands for tabs, navigation, address and the rest.
- Source: https://github.com/M2AF/Pluto (Rust) and https://github.com/M2AF/Pluto-Blood (Blood).
- Rust downloads: Windows (one file, no installer, not signed): https://github.com/M2AF/Pluto/releases/download/v0.2.0/Pluto.exe. Linux (RPM): https://github.com/M2AF/Pluto/releases/tag/v0.2.0-linux.1.
- Blood downloads: Windows (one file, no installer, not signed): https://github.com/M2AF/Pluto-Blood/releases/download/v0.2.0/Pluto-0.2.0-windows-x86_64-blood.exe. Linux (RPM/DEB/portable): https://github.com/M2AF/Pluto-Blood/releases/latest.
- Magic Guard blocks ads and trackers and warns about known phishing sites. It can be switched off everywhere or for one host.
- Saved passwords (CSV import; encrypted by Windows, or kept by the desktop keyring on Linux), sleeping tabs and a Downloads list. Windows (Rust) only: Chrome Web Store extensions (Manifest V3 only). RPM installs are updated by hand.
- Linux: the Rust version is an RPM for Fedora and Bazzite; on Ubuntu it is built from source.

Evidence: Rust Browser `README.md`, `M2AF/Pluto-Blood` `v0.2.0` release (Windows & Linux Blood), and `M2AF/Pluto` `v0.2.0-blood.1` release.

## BloodSnip

- What it is: a standalone native screen capture, markup, redaction, color picker, offline text recognition (OCR), scrolling capture and H.264 screen recording app written in Blood.
- Source: https://github.com/M2AF/bloodsnip (original project by M2AF; standalone macOS and Windows desktop implementations contributed by The Emonad Foundation).
- Release v1.0.4: https://github.com/M2AF/bloodsnip/releases/tag/v1.0.4
  - Windows (x64): https://github.com/M2AF/bloodsnip/releases/download/v1.0.4/BloodSnip-windows-x64.exe
  - macOS (Apple Silicon, macOS 15.2+, ad-hoc signed): https://github.com/M2AF/bloodsnip/releases/download/v1.0.4/BloodSnip-macos-arm64.zip
  - Linux (x86_64): https://github.com/M2AF/bloodsnip/releases/download/v1.0.4/bloodsnip-linux-x86_64.tar.gz
  - Linux (ARM64): https://github.com/M2AF/bloodsnip/releases/download/v1.0.4/bloodsnip-linux-arm64.tar.gz
- Ten capture tools: area, window, full screen, freeform lasso, offline OCR text extraction, color picker, markup, video recording, scrolling capture and auto-redaction.
- Includes markup annotations, opaque redaction before copying, floating pinned snips, recent snips history, countdown timer, window drop shadows, video trimming and GIF export.
- Optional Linux runtime tools: ffmpeg for MP4 recording, trimming and GIF export; tesseract-ocr for offline OCR and auto-redaction.

## Words to use carefully

- "Free" is confirmed for the Arcade games only. Don't call the other products free.
- Don't describe anything as "the best", "#1", "the first" or "the most secure".
