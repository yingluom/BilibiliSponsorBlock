# Segment Navigator for Bilibili for Firefox — Privacy

The add-on looks up community-marked segments for Bilibili videos and applies your skip rules in Firefox. It is an unofficial community-maintained fork.

## Segment lookup

When you watch a supported video, the add-on sends the video and part identifiers to the selected segment service. For supported reuploads, it can also send the linked YouTube video identifier and current video duration to look up matching timestamps. The default service is operated by the community project on Cloudflare. Normal connection information, including an IP address, is visible to the hosting service as part of delivering an HTTPS request. The default segment request omits browser cookies and the page referrer. The add-on does not send your Bilibili login credentials.

If the cache is enabled, a recent successful segment response is kept in browser storage for up to one hour. Temporary failures may use that local copy. The cache is cleared in the add-on settings.

## Optional community features

The Firefox permissions panel controls optional data. To use community contributions, enable them in the add-on settings. The add-on then sends a random installation token with your votes, segment or reupload submissions, and requests for your own contribution stats. The default service derives a pseudonymous identifier from the token. Votes and submissions contain the relevant video or segment identifiers and the information you choose to submit. Submitted segments can be displayed publicly.

If the selected service supports public nicknames, publishing one requires a separate action and Firefox permission. A published nickname may appear on the public leaderboard. Use a nickname that does not reveal your identity. You can withdraw it through the contribution page.

With Firefox's optional technical and interaction data permission enabled, a completed skip can send the segment identifier so the service can count aggregate skips. Basic skipping continues without this permission. The add-on maintains your local skip statistics according to your settings. Firefox does not run this add-on in private windows.

Your extension settings and local drafts are saved using browser storage. Firefox can sync settings if you enable Firefox Sync. If you choose to connect a different segment service, that operator handles requests you send to it. Following external links or playing an embedded third-party video uses the relevant site's own privacy practices.

Report problems or request help via the [community issue tracker](https://github.com/yingluom/BilibiliSponsorBlock/issues). Avoid posting tokens, account details or other personal material in a public issue.
