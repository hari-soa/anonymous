# ghosary

The API behind **Ghosary**, a public journal where anyone can write and everyone can read.
The interface lives in [ghosary-ui](https://github.com/hari-soa/ghosary-ui).

## The idea

A quiet place to put down a story, a feeling or a thought, without a name and without an account.
There are no replies, no likes and no messages sent to someone: it is a journal, not an inbox.
Once a thought is published, it stays.

## What you will find

| Route | What it does |
| --- | --- |
| `GET /entries` | Reads the journal, newest first, 20 entries at a time |
| `POST /entries` | Publishes an entry made of a title and a content |
| `GET /push/key` | Gives the key needed to receive notifications |
| `POST /push/subscriptions` | Registers a device that wants to be notified |
| `GET /health` | Tells whether the journal is awake |
| `GET /docs` | Interactive documentation of the API |

Each entry keeps its title, its content, and the date and time it was published. Nothing about its author is saved in the journal.

## Notifications

Those who accept notifications are told when someone writes a new page. The message never shows the title or the content. Only the address the browser gives for delivery is kept, with no name and no account.

## Protection

To keep the journal calm, publishing is limited: a few entries per visitor, and a maximum for everyone, every ten minutes.

## Rights

Copyright (c) 2026 Harisoa. All rights reserved. See [LICENSE](LICENSE).
