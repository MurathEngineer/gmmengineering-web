# Instagram to LinkedIn sync engine

Turkish version: [README.tr.md](README.tr.md)

Publishes new posts from Instagram `@gmm.engineering` to the LinkedIn profile `/in/gmmengineering/`. Python 3.12, standard library only. It runs by hand, in watch mode, from GitHub Actions or from Windows Task Scheduler.

## How it works

| File | Role |
|---|---|
| `run.py` | Command line entry point |
| `engine.py` | One sync cycle, watch loop, options |
| `config.py` | Reads `.env`, environment variables and optional `config.json` |
| `instagram_source.py` | Reads posts from the Graph API, a session cookie or a local queue |
| `linkedin_publisher.py` | Uploads media and creates the LinkedIn post |
| `state_store.py` | Remembers published posts, locally and optionally in the Worker's KV |

Sources (`SOCIAL_SOURCE_MODE`): `graph_api` is the official Meta API, `session` uses the `IG_SESSION_ID` cookie on a local PC, and `queue` reads `queue/*.json` with media files. `auto` chooses between them.

Supported posts: text, one image, several images, and video uploaded in parts. Captions are cut to LinkedIn's limit, and the Instagram link is added at the end.

## Quick start

```bash
cd engines/instagram_to_linkedin
cp .env.example .env            # then fill in the tokens

python3 run.py --status         # configuration check
python3 run.py --once --dry-run # preview, does not post
python3 run.py --once           # publishes to LinkedIn
python3 run.py --watch --interval 900
```

| Option | Meaning |
|---|---|
| `--once`, `--watch`, `--status`, `--queue-sample` | Mode; `--once` is the default |
| `--dry-run` | Do not publish |
| `--source auto\|graph_api\|session\|queue` | Override the source |
| `--max-posts N`, `--interval SECONDS` | Limits |
| `--json` | Machine-readable summary |

On Windows use `run_once.bat`, `run_watch.bat`, or:

```powershell
powershell -ExecutionPolicy Bypass -File install_windows_task.ps1
```

## Permissions

| Platform | Permissions |
|---|---|
| Instagram (Meta) | `instagram_basic`, with a business or creator account linked to a Facebook Page |
| LinkedIn | `openid`, `profile`, `w_member_social`; `w_organization_social` for a company page |

Leave `LINKEDIN_AUTHOR_URN` empty to use the signed-in member.

## Tests

```bash
# from the repository root
python3 -m unittest discover -s engines/instagram_to_linkedin/tests -v
```

The four tests cover carousel parsing, captions, the queue and duplicate protection, with no network calls.

## Limits

- Shared state is best effort: if the Worker cannot be reached, only the local state protects against duplicates.
- In GitHub Actions the engine prints its status and stops when the tokens are not set.
