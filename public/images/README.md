# Images

Drop real assets here, then wire them up by passing a `src` to `<MediaFrame />`.

## Expected files

```
public/images/
├── profile.jpg                         # square profile photo (used on Home + About)
├── og-image.png                        # optional static OG fallback (dynamic one is auto-generated)
└── projects/
    ├── pixelforge/
    │   ├── hero.png                    # 16:9, ~1200×675
    │   ├── thumbnail.png
    │   └── desktop.png, mobile.png, ...
    ├── soralink/
    ├── daijoubu/
    └── ipfs-file-storage/
```

Each project's `screenshotsNeeded` list (in `src/lib/projects.ts`) names exactly
what to capture. Until you add files, the UI shows tasteful placeholders with no
layout shift.

## How to wire one up

In a component, change:

```tsx
<MediaFrame label="…" alt="…" />
```

to:

```tsx
<MediaFrame src="/images/projects/pixelforge/hero.png" alt="…" priority />
```

Keep each file under ~200KB. `next/image` handles WebP/AVIF conversion and sizing.
