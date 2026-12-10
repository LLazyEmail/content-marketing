# Scheduled LinkedIn Posts

Posts that are queued to go live but do not have a live link yet.

Scheduled posts live under `<Month>/` (e.g. `November/`).

When a post is scheduled, add a row here and set `status: scheduled` in the matching post.md. Leave `live_url` empty.

When the post actually goes live, move the folder into `archive/<Month>/`, set `status: published`, and fill in the live link.

| # | Local folder | Notes |
|---|--------------|-------|
| 1 | November/25-river-ridge-short/ | River ridge (short) |
| 2 | November/27-patch-short/ | The patch (short) |
| 3 | November/05-vladislav-driver/ | Vladislav — the driver who doesn't panic |
| 4 | November/14-gas-humvee/ | Gas / Humvee axle |
| 5 | November/18-ivan-green-hair/ | Ivan / green hair / Danube |
| 6 | December/19-black-quads-ilyas/ | Black Kvas / Eyeless |
| 7 | November/07-care-package-patch/ | The care package patch |
| 8 | November/001/ | Post 001 |
| 9 | November/28-signed-flag/ | The signed flag |
| 10 | November/30-second-in-command/ | Visiting my second-in-command |
| 11 | November/32-victor-and-father/ | Victor and Father |
| 12 | November/26-house-short/ | The house (short version) |
| 13 | December/17-fantasy-map/ | Land of blessing / fantasy map |
| 14 | December/36-sergey/ | Sergey |
| 15 | December/47-d13/ | Matza and packages |
| 16 | December/45-d11/ | Custom mine / froggy |
| 17 | December/50-d16/ | The tent |
| 18 | December/59-e4/ | Sleeping in the trench |
| 19 | December/39-d5/ | Cluster rocket in Kharkiv |
| 20 | December/69-f4/ | The car we needed |
| 21 | December/63-e8/ | Another selfie, apparently |
| 22 | December/66-f1/ | Alex and the kayak |
| 23 | December/70-f5/ | Pets, puppies, and a ruined house |
| 24 | December/71-f6/ | Sunflowers and night shifts |

## How to mark a post as scheduled

1. Open the post folder.
2. Change the frontmatter:
   ```yaml
   status: scheduled
   live_url:
   ```
3. Move the folder into `<Month>/`.
4. Add a row in the table above.
5. Do not add it to `published.md` until the live link exists.
