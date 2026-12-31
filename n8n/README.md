# n8n workflows

Turkish version: [README.tr.md](README.tr.md)

| File | Purpose |
|---|---|
| `echo-whatsapp-hitl-workflow.json` | Two-way bridge between the Echo voice demo and WhatsApp |
| `instagram-to-linkedin-workflow.json` | Text-only Instagram to LinkedIn sync, every 15 minutes |

Both are exported inactive and contain no credentials.

## Echo voice demo to WhatsApp

1. **Web to WhatsApp:** the page posts each message and confirmed lead to `POST /webhook/echo-web-to-wa`. n8n sends it to the operator's WhatsApp with a session tag such as `#E4K9A`.
2. **WhatsApp to web:** the operator replies in WhatsApp, or writes `#E4K9A your text`. The page polls `GET /webhook/echo-wa-poll` every 3 seconds, shows the reply and can read it aloud.

### Setup

1. In n8n choose **Workflows, Import from File** and select `echo-whatsapp-hitl-workflow.json`.
2. Create a WhatsApp Business Cloud app in Meta for Developers. In n8n, select its credentials in **WhatsApp: Send to GMM** and **WhatsApp Trigger (Inbound)**.
3. Set the environment variables:

| Variable | Meaning |
|---|---|
| `WHATSAPP_PHONE_NUMBER_ID` | ID of the sending number |
| `GMM_WHATSAPP_TO` | Operator number with country code, without `+`. Set it: if it is empty, replies from any number are accepted |
| `GMM_ECHO_BRIDGE_TOKEN` | Shared token. Set it: if it is empty, anyone can use the webhooks |

4. Activate the workflow, open `https://gmmengineering.com/demo/#voice`, enter the n8n address and token in the bridge panel, and press **Test WhatsApp Ping**.

A link can start the bridge for hosts under `gmmengineering.com` only:

```text
https://gmmengineering.com/demo/?n8n=https://n8n.gmmengineering.com#voice
```

Any other n8n address must be typed into the panel by the visitor. This stops a crafted link from sending a visitor's messages to a stranger.

## Instagram to LinkedIn

Needs `IG_USER_ID`, `IG_ACCESS_TOKEN` and `LINKEDIN_ACCESS_TOKEN` in the n8n environment. It posts text with the Instagram link. For images and video use the [Python engine](../engines/instagram_to_linkedin/README.md). Do not run both: they do not share state.
