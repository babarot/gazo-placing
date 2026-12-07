# ADR-002: claude.ai's callback is allowed only when the deployer adds it

## Status

Accepted

## Context

[ADR-001](001-ai-clients-upload-through-a-remote-mcp-server.md) allows authorization codes to be sent to loopback addresses and to claude.ai's callback by default.

Its Consequences already name the cost of the claude.ai default: with Client ID Metadata Documents every claude.ai user presents the same client and the same redirect URI, so the consent page cannot tell a connection the owner started from one someone else started through their own claude.ai account. The only defense left is the owner declining a connection they did not start.

Claude Code and Codex redirect to loopback addresses, which only a program on the owner's machine can receive. A deployer who uses only those clients carries the claude.ai risk for nothing, and with the default they could not remove it, since the setting can only add redirect URIs.

## Decision

This replaces, in ADR-001's Decision, the words "loopback addresses and the callback of claude.ai by default, and others the deployer adds in the settings".

- By default authorization codes are sent only to loopback addresses.
- Any other redirect URI, claude.ai's callback included, is allowed only when the deployer adds it to `MCP_REDIRECT_ALLOWLIST`, matched exactly.
- The rest of ADR-001 stands: the allowlist is still kept by the server, and the consent page is still shown on every authorization and never remembered, whether or not claude.ai is allowed.

The guard is the test of the allowlist in [test/mcp.test.ts](../../test/mcp.test.ts).

## Alternatives

- Keeping claude.ai in the default and adding a setting to remove it: the safer state would then depend on the deployer knowing about the risk. A deployer who wants claude.ai has to read the setup anyway and can add one line.
- Allowing claude.ai only for some signed-in users: the server cannot tell whose claude.ai account started the flow, so this would not narrow the risk.

## Consequences

- A deployer who wants claude.ai must add its callback to `MCP_REDIRECT_ALLOWLIST`, and the docs must say so where they describe connecting from claude.ai.
- Upgrading removes claude.ai access from a deployment that relied on the default until its callback is added.
- A new client that redirects to a fixed web callback is handled the same way: added by the deployer, never built into the default.
