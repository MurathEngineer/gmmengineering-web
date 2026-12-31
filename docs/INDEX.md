# Documentation index

| Question | Read |
|---|---|
| What does GMM Engineering build, and what is operational? | [README](../README.md) |
| How do the parts fit together? | [ARCHITECTURE](../ARCHITECTURE.md) |
| What does one system do, and where is its code? | [MODULES](MODULES.md) |
| How do I add a demo module, a lesson, a post or a page? | [GUIDES](GUIDES.md) |
| Which endpoints, data files and browser globals exist? | [API](API.md) |
| Is a published metric supported, and can I reproduce it? | [EVIDENCE](EVIDENCE.md) |
| How do I change or check the site? | [CONTRIBUTING](../CONTRIBUTING.md) |
| How are secrets handled, and how do I report a problem? | [SECURITY](../SECURITY.md) |
| How do I run the Instagram to LinkedIn engine? | [Engine README](../engines/instagram_to_linkedin/README.md) |
| How do I deploy the edge sync? | [Worker README](../cloudflare/social-sync-worker/README.md) |
| How do I connect the voice demo to WhatsApp? | [n8n README](../n8n/README.md) |

## Status words

- **Production**: served to real users on the live domain.
- **Research prototype**: real models or data behind it, but not validated for use.
- **Simulation**: computed or drawn from a model, not measured.
- **Demo**: sample data or heuristics that show an idea.
- **External**: the implementation is outside this repository.

## External repositories

- [MurathEngineer/rsna](https://github.com/MurathEngineer/rsna): MR4I models, training, evaluation and the FastAPI service. Public.
- [MurathEngineer/4Saving-](https://github.com/MurathEngineer/4Saving-): grocery price and route planner linked from the demos hub. Public.
- `MurathEngineer/hotdog`: UAV companion project. Private.
