# Cartoon Content Studio — استوديو صناعة المحتوى الكرتوني

Arabic-first **2D narrated short-video editor** for TikTok, Reels and Shorts. Uses TanStack Start / React, Canvas, Web Audio and browser storage. The new home editor needs no account, camera, GLB model hosting or cloud database.

## Real features

1. Up to 20 editable scenes totaling 120 seconds.
2. Sami ships with an **original illustrated 15-layer upper-body character rig** using detailed face, hair, golden shirt, separate moving limbs, eye/brow overlays and mouth drawings. Other characters can import layered PNG/WebP artwork; their built-in fallback remains simplified until individually illustrated.
3. Microphone recording or uploaded audio. Choose whole-film narration or an independent clip for each scene with waveform and per-scene delay; IndexedDB keeps real audio files keyed to stable scene IDs.
4. Full vertical story preview and baked Arabic captions; static or approximate word-reveal animation. An interactive **rig editor** can set head, shoulder, elbow, wrist, eyebrow and eyelid values, configure rotation pivots, apply pose presets and interpolate per-scene keyframes.
5. Real-time **720×1280 or 1080×1920, 24 fps WebM** export. Web Audio muxes each clip at its scene start plus optional delay and trims audio exactly to scene boundaries. Supports silent output when no audio exists.
6. Download editable JSON scene backup or separate SRT subtitles.

## Accurate limitations

- Approximate volume-driven mouth movement is **not** phoneme-level lip sync. A single flattened picture cannot move the elbow or wrist independently; the editor shows an explicit readiness warning until proper layers exist.
- No hosted generative AI, automatic voice synthesis, voice cloning, transcription, MP4 or music library is implemented.
- Mic access requires HTTPS/localhost and browser permission. Some uploaded files may not decode despite their extension.
- The WebM export occurs in real time; the browser tab must stay visible and the device must support MediaRecorder. Current preview/export is capped at two minutes and offers 720×1280 or optional 1080×1920.
- Whole-video audio starts at zero; per-scene audio begins at the selected scene plus its user-defined delay. Clips longer than the available scene are truncated. There is no automatic voice-to-word alignment.
- The reveal of Arabic words is **estimated uniformly from scene duration**, not derived from speech timestamps. Mouth poses are driven by PCM amplitude, not viseme / phoneme inference.
- 1080p export demands more browser memory and can drop frames on slower devices. Validate it on intended phones.
- Local project metadata is saved in localStorage; audio in IndexedDB. Clearing browser storage destroys local work.
- **JSON backups omit audio and imported character artwork**. Keep your source media separately. Import validates the chosen file before asking for confirmation to replace the active autosaved scenes; cancel leaves current work untouched.
- The uploaded reference remains a small low-resolution fallback. Sami's NEW master art pack is a separate original vector illustration with its own 15 cut-out layers; artistic fidelity should still be inspected before production. The other built-in characters need their own layered illustrations.
- A user's imported illustration may be **static** if only a flattened base is provided. Only a complete, individually segmented art pack permits moving shoulder, elbow and wrist joints, and mouth/eye overlays require actual corresponding artwork.

## Relevant source files

- src/routes/index.tsx — responsive authoring workflow
- src/lib/socialStudio.ts — safe versioned schema, timeline and SRT
- src/lib/socialCanvas.ts — 2D scene compositor and captions
- src/lib/socialCharacterRig.ts — legacy vector fallback rigs
- src/lib/socialCharacterArt.ts — coherent raster artwork, local persistence and overlay renderer
- src/lib/socialReferenceArt.ts — owner-supplied low-resolution Sami sample
- docs/ILLUSTRATED_CHARACTER_PACKS.md — specification and constraints
- src/lib/socialAudioTimeline.ts — pure audio cue scheduling and waveform bins
- src/lib/socialVideo.ts — audio persistence, amplitude, WebM compositor
- tests/socialStudio.test.ts — contract tests
- scripts/browser_social_smoke.py — browser recording smoke test

## Existing work and non-destructive migration

The previous project focused on 3D avatars, camera tracking and GLB files. **Existing user-created projects and assets are not deleted in this change.** The old /projects route is temporarily retained for legacy recovery/backup. Obsolete app modules and assets stay in Git for now, and can be removed after an explicit legacy-data migration and tests.

The still-open [3D audio PR #33](https://github.com/Ahmedmadni/cam-cartoons-studio/pull/33) is separate and is not assumed to be merged.

## Development / validation

- bun install --frozen-lockfile
- bun x tsc --noEmit
- bun test tests/
- bun run build
- python scripts/browser_social_smoke.py (Playwright Chromium, ffprobe and ffmpeg required; CI checks actual video/audio tracks and decodes the ink preview output)
- CI is triggered for main pushes as well as PRs; a green old PR does not validate a newer Lovable sync.
- Mobile-first browser editor, not a native Android APK or an offline-installable PWA. Verify microphone permission, WebM encoding and 1080p performance separately on intended physical phones.

## Priority roadmap

1. Replace the low-resolution sample and geometric fallbacks with four **artist-created HD layered illustrations** matching the supplied reference. Test faces, hand anatomy and facial patches visually.
2. Add forced-alignment phoneme/viseme timing and word-level narration synchronization; current audio envelopes and uniform caption reveal are deliberately approximate.
3. Word-level captions, audio transcription, optional API-backed Arabic voice generation with consent and clear cost.
4. H.264 MP4 and tested iOS/Android high-resolution performance improvements.
5. Multi-project media backups and compatibility matrix.
6. Once old data is migrated: remove GLB, camera, Ready Player Me and legacy UI/dependencies, with test-driven cleanup.

Lovable sync: keep main history intact. Review changes in a feature branch PR.


### First working illustrated character art pack (Sami)

- Sami now has an original **15-layer cut-out illustration**: naturally drawn face, dimensional hair and golden shirt, independent upper/lower arms and hands, open/closed mouth, eyes (open/half/blink) and eyebrow variants.
- The source resides in `src/lib/builtinSamiRig.ts` as compressed first-party SVG vector artwork; the browser rasterizes it at 976×1288. There are no online AI calls, database dependencies or ongoing generation charges.
- The **same character layers and joint settings** render in preview and WebM export. The default joint pivots line up with this pack.
- Existing user-uploaded PNG/WebP art always takes priority. If compressed-source decoding is unsupported, Sami falls back to the previous flattened portrait.
- Layla, Omar and Nour do not yet have equivalent illustration packs; their older vector renderers remain as fallbacks.
- This is an original hand-designed vector interpretation of the owner's style reference, not a claim of pixel-perfect likeness or professionally approved character quality.


## Phase 6 — illustrated cast and expressive mouth shapes
- The three remaining built-ins, **Layla**, **Omar**, and **Nour**, now ship as self-contained, distinct upper-body SVG illustration packs. Layla wears an amethyst headscarf, Omar has short hair and glasses with a teal jacket, and Nour is a blue articulated enamel robot. The head/torso and six arm/hand pieces align to the same rig layout as Sami, while distinctive face and clothing details are separately authored.
- Character art stays offline, with no account or external image-generation dependency. The three extra actors use **native-resolution bitmaps** for a smaller memory footprint. Their source is still vector.
- There are now up to **five illustrated mouth poses** (closed, small, round, open, wide) selected by audio amplitude. **This is not a phoneme classifier or accurate Arabic lip sync.** A user with only the legacy open/closed layers keeps the older fallback without rendering artifacts.
- Existing custom character art and old projects are preserved. The **استعادة الشخصية الافتراضية** control restores each built-in actor, not just Sami. The editor can import optional advanced mouth overlays.
- The older statement that Layla/Omar/Nour lack built-in layered art is superseded by this phase. Artistic quality and naturality of arm movement require manual review at motion extremes; green CI checks functionality, not a professional artist's approval.
